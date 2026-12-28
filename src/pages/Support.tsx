import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, ChevronDown, ChevronUp, Send, CheckCircle2, Search } from 'lucide-react';
import { Button } from '../components/common/Button';
import { SEO } from '../components/common/SEO';
import { EnquiriesClosedNotice } from '../components/enquiry/EnquiriesClosedNotice';
import { enquiryService } from '../services/enquiryService';
import { catalogService } from '../services/catalogService';
import { contactConfig, contactLinks } from '../config/contact';
import { useCatalogVersion } from '../hooks/useCatalogVersion';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const FAQS: FAQItem[] = [
  {
    category: 'Booking & Enquiry',
    question: 'How do I enquire about a game?',
    answer:
      'To enquire about a game, browse our catalog or open any game details page and click the "BOOK / ENQUIRE" button. Fill in your name, preferred contact method (WhatsApp, Email, or Phone), contact information, and optional message, then click "SEND ENQUIRY".',
  },
  {
    category: 'Booking & Enquiry',
    question: 'How does booking work?',
    answer:
      'Booking on GameVault is a manual reservation request. When you submit an enquiry, our team receives your request and checks product details. We then contact you directly to confirm availability and discuss the next steps. No automated checkout or payment takes place on the website.',
  },
  {
    category: 'Contact & Verification',
    question: 'How will you contact me?',
    answer:
      'We will contact you directly using your selected preferred contact method: WhatsApp, Email, or Phone. Please ensure your contact information is entered accurately so our team can reach you.',
  },
  {
    category: 'Payment Process',
    question: 'How is payment handled?',
    answer:
      'Payment is handled manually outside the website. We do not collect credit cards, UPI PINs, banking info, or automated payments online. Payment options and instructions are arranged directly between you and our support desk once your enquiry is confirmed.',
  },
  {
    category: 'Key Delivery',
    question: 'How is delivery handled?',
    answer:
      'Product delivery is handled manually after confirmation and manual payment arrangement. We provide digital license keys and direct redemption instructions directly through your verified contact channel.',
  },
  {
    category: 'Booking & Enquiry',
    question: 'What happens after I submit an enquiry?',
    answer:
      'After submitting an enquiry, you will receive a unique reference code (e.g. GV-XXXXXX) for your records. Our support desk reviews your request and will contact you directly to verify title edition, launcher compatibility, and guide you through the manual confirmation process.',
  },
  {
    category: 'Compatibility',
    question: 'Are games officially affiliated with Steam, Epic, or EA?',
    answer:
      'No. GameVault is an independent digital game catalog and manual enquiry platform. Platform names such as Steam, Epic Games, Rockstar, EA, and Ubisoft are compatibility identifiers only. GameVault is not officially affiliated with or endorsed by these platform holders.',
  },
  {
    category: 'System Requirements',
    question: 'How do I check if my PC can run a game?',
    answer:
      'Open the game and choose "CAN I RUN THIS?". It compares your PC with the published minimum and recommended requirements. A browser cannot see everything, so you may be asked to type in your processor, graphics card or RAM. The result is an estimate. Some games have no published requirements, and the page says so.',
  },
  {
    category: 'Game Information',
    question: 'Where do the review scores and game details come from?',
    answer:
      'Developers, publishers, release dates, review scores, screenshots and most system requirements come from public Steam data. Games that are not on Steam show less detail. We do not make up missing information.',
  },
];

const EMPTY_MESSAGE = { name: '', email: '', subject: '', message: '' };

/** Storage can be blocked, for example in some private windows. */
function isStorageAvailable(): boolean {
  try {
    localStorage.setItem('gamevault_storage_test', '1');
    localStorage.removeItem('gamevault_storage_test');
    return true;
  } catch {
    return false;
  }
}

export const Support: React.FC = () => {
  useCatalogVersion();
  const [searchQuery, setSearchQuery] = useState('');
  const [openQuestion, setOpenQuestion] = useState<string | null>(FAQS[0].question);
  const [reference, setReference] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [ticketData, setTicketData] = useState(EMPTY_MESSAGE);

  const isOpen = enquiryService.isOpen();
  const storageAvailable = useMemo(isStorageAvailable, []);

  const search = searchQuery.trim().toLowerCase();
  const filteredFaqs = FAQS.filter(
    (faq) => faq.question.toLowerCase().includes(search) || faq.answer.toLowerCase().includes(search)
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError(null);
    const result = await enquiryService.submitSupportMessage(ticketData);
    setSending(false);

    if (result.success) {
      setReference(result.referenceNumber ?? null);
      setTicketData(EMPTY_MESSAGE);
    } else {
      setError(result.error ?? 'Your message could not be sent. Please try again.');
    }
  };

  const status = [
    { label: 'Games in catalog', value: String(catalogService.getAllGames().length), ok: true },
    { label: 'Online enquiries', value: isOpen ? 'Open' : 'Not open yet', ok: isOpen },
    { label: 'Wishlist in this browser', value: storageAvailable ? 'Available' : 'Blocked', ok: storageAvailable },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <SEO
        title="Help & Support Desk"
        description="Answers about manual booking, key delivery and launcher compatibility on GameVault, and a form to contact us."
        canonicalUrl="/support"
      />
      {/* Header */}
      <div className="mb-12 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold uppercase tracking-widest mb-4 font-mono">
          <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
          <span>Help & Knowledge Center</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-display mb-3">
          GameVault Support
        </h1>
        <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
          Need assistance with game enquiries, launcher redemption, or manual booking? Browse frequently asked questions or send us a message.
        </p>

        {/* Search */}
        <div className="relative max-w-md mx-auto mt-6">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="search"
            aria-label="Search help topics"
            placeholder="Search help topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 text-sm rounded-xl bg-slate-900 border border-slate-700 text-slate-200 placeholder-slate-400 focus:outline-none focus:border-cyan-500 shadow-inner"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* FAQ Accordion */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-bold text-white font-display mb-4">
            Frequently Asked Questions
          </h2>

          {filteredFaqs.length === 0 ? (
            <div className="p-8 rounded-xl bg-slate-900/40 border border-slate-800 text-center text-slate-400 text-sm">
              No matching help articles found for &ldquo;{searchQuery}&rdquo;.
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isExpanded = openQuestion === faq.question;
              return (
                <div
                  key={faq.question}
                  className="rounded-xl bg-slate-900/50 border border-slate-800/80 overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenQuestion(isExpanded ? null : faq.question)}
                    aria-expanded={isExpanded}
                    className="w-full flex items-center justify-between p-5 text-left text-sm sm:text-base font-semibold text-slate-200 hover:text-cyan-300 transition-colors"
                  >
                    <span>{faq.question}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-cyan-400 shrink-0 ml-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 ml-4" />
                    )}
                  </button>
                  {isExpanded && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-400 leading-relaxed border-t border-slate-800/40">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Contact Form */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80">
            <h3 className="text-lg font-bold text-white font-display mb-2">
              Send Us a Message
            </h3>
            <p className="text-xs text-slate-400 mb-5 leading-relaxed">
              Have questions about our catalog, title availability, or manual booking? Leave a message below.
            </p>

            {reference ? (
              <div role="status" className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/40 text-emerald-300 text-xs flex flex-col gap-2">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span>Message received</span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  Thank you. We will reply to the email address you gave us. Your reference is{' '}
                  <strong className="font-mono text-amber-300">{reference}</strong>.
                </p>
                <button
                  onClick={() => setReference(null)}
                  className="text-xs text-emerald-400 underline mt-2 text-left"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                {!isOpen && <EnquiriesClosedNotice />}
                {error && (
                  <div role="alert" className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300">
                    {error}
                  </div>
                )}

                <div>
                  <label htmlFor="support-name" className="block text-slate-400 mb-1 font-medium">Your Name</label>
                  <input
                    id="support-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={70}
                    autoComplete="name"
                    value={ticketData.name}
                    onChange={(e) => setTicketData({ ...ticketData, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-cyan-500"
                    placeholder="Gamer tag or full name"
                  />
                </div>

                <div>
                  <label htmlFor="support-email" className="block text-slate-400 mb-1 font-medium">Email Address</label>
                  <input
                    id="support-email"
                    type="email"
                    required
                    maxLength={120}
                    autoComplete="email"
                    value={ticketData.email}
                    onChange={(e) => setTicketData({ ...ticketData, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-cyan-500"
                    placeholder="player@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="support-subject" className="block text-slate-400 mb-1 font-medium">Subject</label>
                  <input
                    id="support-subject"
                    type="text"
                    required
                    maxLength={100}
                    value={ticketData.subject}
                    onChange={(e) => setTicketData({ ...ticketData, subject: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-cyan-500"
                    placeholder="Catalog request or feedback"
                  />
                </div>

                <div>
                  <label htmlFor="support-message" className="block text-slate-400 mb-1 font-medium">Message</label>
                  <textarea
                    id="support-message"
                    rows={4}
                    required
                    maxLength={2000}
                    value={ticketData.message}
                    onChange={(e) => setTicketData({ ...ticketData, message: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-cyan-500 resize-none"
                    placeholder="How can we help?"
                  />
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed">
                  We use these details only to answer you. See our{' '}
                  <Link to="/privacy" className="text-cyan-400 hover:underline">privacy policy</Link>.
                </p>

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  icon={<Send className="w-4 h-4" />}
                  className="w-full"
                  disabled={sending || !isOpen}
                >
                  {sending ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            )}
          </div>

          {/* Direct contact, when it is set up */}
          {contactLinks.length > 0 && (
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 text-xs space-y-2">
              <h4 className="font-mono uppercase tracking-wider text-slate-400 font-bold">Contact Us Directly</h4>
              {contactLinks.map((link) => (
                <div key={link.label} className="flex justify-between items-center gap-3">
                  <span className="text-slate-300">{link.label}</span>
                  <a href={link.href} className="text-cyan-400 hover:underline font-mono break-all text-right">
                    {link.text}
                  </a>
                </div>
              ))}
              {contactConfig.businessHours && <p className="text-slate-400">{contactConfig.businessHours}</p>}
            </div>
          )}

          {/* Site status: every line is measured, not fixed text */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 text-xs">
            <h4 className="font-mono uppercase tracking-wider text-slate-400 mb-2 font-bold">
              Site Status
            </h4>
            <div className="space-y-2 text-slate-300">
              {status.map((item) => (
                <div key={item.label} className="flex justify-between items-center">
                  <span>{item.label}</span>
                  <span className={`font-mono ${item.ok ? 'text-emerald-400' : 'text-amber-400'}`}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
