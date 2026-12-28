import { Enquiry, EnquiryStatus, EnquirySubmissionInput, EnquirySubmissionResult } from '../types/enquiry';
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient';
import { auditService } from './auditService';
import { checkSubmissionRateLimit, sanitizeInput, validateEnquiryInput } from '../utils/security';

/** Messages from the Support page are stored with the enquiries, under this game ID. */
export const SUPPORT_GAME_ID = 'support';

export const ENQUIRIES_CLOSED_MESSAGE =
  'Online enquiries are not open yet, so your message was not sent. Please check back soon.';

const NOT_SENT_MESSAGE = 'Your enquiry could not be sent. Nothing was saved, so please try again in a moment.';

/**
 * Generates an unguessable, randomized enquiry reference code.
 * Format: GV-XXXXXX (alphanumeric characters, avoiding ambiguous 0/O, 1/I).
 * Contains no customer-identifying information.
 */
export function generateEnquiryReference(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  // 256 is a multiple of the 32 characters, so every character is equally likely
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return `GV-${Array.from(bytes, (byte) => chars[byte % chars.length]).join('')}`;
}

/**
 * Maps database row to Enquiry domain model.
 */
function mapRowToEnquiry(row: any): Enquiry {
  return {
    id: row.id,
    referenceNumber: row.reference_code,
    gameId: row.game_id,
    gameSlug: row.game_slug || '',
    gameTitle: row.game_title,
    platform: row.platform,
    customerName: row.customer_name,
    contactMethod: row.contact_method,
    contactValue: row.contact_value,
    message: row.message || '',
    status: row.status as EnquiryStatus,
    createdAt: row.created_at,
    adminNotes: row.admin_notes || '',
  };
}

/** Runs an administrator's change and reports whether a row was really changed. */
async function changed(
  request: PromiseLike<{ data: unknown[] | null; error: { message: string } | null }>
): Promise<boolean> {
  const { data, error } = await request;
  if (error) console.error('[EnquiryService] Database error:', error.message);
  return !error && Boolean(data?.length);
}

/**
 * Enquiry service. Enquiries are stored in PostgreSQL through Supabase.
 * A customer is only told "received" after the database has accepted the enquiry.
 *
 * STRICT CREDENTIAL PRIVACY:
 * Passwords, OTPs, recovery codes, and payment credentials are never accepted, stored, or logged.
 */
export const enquiryService = {
  /** Whether enquiries can be received at the moment. */
  isOpen(): boolean {
    return isSupabaseConfigured();
  },

  /**
   * Submit a customer booking/enquiry request with rate limiting and sanitization.
   */
  async submitEnquiry(input: EnquirySubmissionInput): Promise<EnquirySubmissionResult> {
    if (!isSupabaseConfigured()) {
      return { success: false, error: ENQUIRIES_CLOSED_MESSAGE };
    }

    const validation = validateEnquiryInput(input);
    if (!validation.valid) {
      return { success: false, error: validation.error || 'Invalid enquiry input.' };
    }

    const rateCheck = checkSubmissionRateLimit();
    if (!rateCheck.allowed) {
      return {
        success: false,
        error: `Submission rate limit reached. Please wait ${rateCheck.retryAfterSeconds} seconds before submitting again.`,
      };
    }

    const createdAt = new Date().toISOString();
    const enquiry: Enquiry = {
      id: `enq_${crypto.randomUUID()}`,
      referenceNumber: generateEnquiryReference(),
      gameId: input.gameId,
      gameSlug: input.gameSlug,
      gameTitle: sanitizeInput(input.gameTitle),
      platform: input.platform,
      customerName: sanitizeInput(input.customerName),
      contactMethod: input.contactMethod,
      contactValue: sanitizeInput(input.contactValue),
      message: sanitizeInput(input.message || ''),
      createdAt,
      status: 'NEW',
    };

    try {
      const { error } = await supabase.from('enquiries').insert({
        id: enquiry.id,
        reference_code: enquiry.referenceNumber,
        game_id: enquiry.gameId,
        game_slug: enquiry.gameSlug,
        game_title: enquiry.gameTitle,
        platform: enquiry.platform,
        customer_name: enquiry.customerName,
        contact_method: enquiry.contactMethod,
        contact_value: enquiry.contactValue,
        message: enquiry.message,
        status: 'NEW',
      });

      if (error) {
        console.error('[EnquiryService] Database submission failed:', error.message);
        // P0001 is raised by our own rate-limit and duplicate checks, with a message meant for customers
        return { success: false, error: error.code === 'P0001' ? error.message : NOT_SENT_MESSAGE };
      }
    } catch {
      return { success: false, error: NOT_SENT_MESSAGE };
    }

    return { success: true, referenceNumber: enquiry.referenceNumber, enquiry };
  },

  /**
   * Submit a message from the Support page. It appears with the other enquiries in the admin area.
   */
  submitSupportMessage(input: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }): Promise<EnquirySubmissionResult> {
    return this.submitEnquiry({
      gameId: SUPPORT_GAME_ID,
      gameSlug: SUPPORT_GAME_ID,
      gameTitle: `Support: ${input.subject}`,
      platform: SUPPORT_GAME_ID,
      customerName: input.name,
      contactMethod: 'email',
      contactValue: input.email,
      message: input.message,
    });
  },

  /**
   * Retrieves all submitted enquiries for authorized administrators.
   * Public or unauthenticated queries receive zero records.
   */
  async getAllEnquiries(): Promise<Enquiry[]> {
    if (!isSupabaseConfigured()) return [];

    const { data, error } = await supabase
      .from('enquiries')
      .select('*')
      .order('created_at', { ascending: false });

    // An empty list would look like "no enquiries", so a failure is reported instead
    if (error) throw new Error(error.message);
    // Strict isolation: unauthenticated users or non-admins receive zero enquiry records
    return (data ?? []).map(mapRowToEnquiry);
  },

  /**
   * Updates the workflow status of an enquiry (NEW, CONTACTED, COMPLETED, CANCELLED).
   */
  async updateEnquiryStatus(id: string, status: EnquiryStatus): Promise<boolean> {
    if (!isSupabaseConfigured()) return false;

    const saved = await changed(
      supabase
        .from('enquiries')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select('id')
    );
    if (saved) {
      await auditService.logAction({
        action: 'ENQUIRY_STATUS_CHANGE',
        entityType: 'enquiry',
        entityId: id,
        details: { newStatus: status },
      });
    }
    return saved;
  },

  /**
   * Updates internal administrator follow-up notes for an enquiry.
   */
  async updateEnquiryNotes(id: string, notes: string): Promise<boolean> {
    if (!isSupabaseConfigured()) return false;

    const saved = await changed(
      supabase
        .from('enquiries')
        .update({ admin_notes: notes, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select('id')
    );
    if (saved) {
      await auditService.logAction({
        action: 'ENQUIRY_NOTE_UPDATE',
        entityType: 'enquiry',
        entityId: id,
        details: { notesLength: notes.length },
      });
    }
    return saved;
  },

  /**
   * Permanently deletes an enquiry, for example when a customer asks for their details to be removed.
   */
  async deleteEnquiry(id: string): Promise<boolean> {
    if (!isSupabaseConfigured()) return false;

    const deleted = await changed(supabase.from('enquiries').delete().eq('id', id).select('id'));
    if (deleted) {
      await auditService.logAction({
        action: 'ENQUIRY_DELETE',
        entityType: 'enquiry',
        entityId: id,
      });
    }
    return deleted;
  },
};
