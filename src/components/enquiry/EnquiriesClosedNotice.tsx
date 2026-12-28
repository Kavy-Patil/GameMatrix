import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { contactLinks } from '../../config/contact';

/** Shown instead of pretending a message was received, while no database is connected. */
export const EnquiriesClosedNotice: React.FC = () => (
  <div
    role="status"
    className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs flex items-start gap-2.5 leading-relaxed"
  >
    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
    <div>
      <span className="font-bold text-amber-300 block">Online enquiries are not open yet</span>
      {contactLinks.length > 0 ? (
        <span>
          Please contact us directly:{' '}
          {contactLinks.map((link, index) => (
            <React.Fragment key={link.label}>
              {index > 0 && ', '}
              <a href={link.href} className="font-semibold text-cyan-300 hover:underline">
                {link.label} {link.text}
              </a>
            </React.Fragment>
          ))}
          .
        </span>
      ) : (
        <span>This form cannot be sent at the moment. Please check back soon.</span>
      )}
    </div>
  </div>
);
