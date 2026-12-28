import React from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';

interface LegalPageProps {
  title: string;
  description: string;
  path: string;
  children: React.ReactNode;
}

const LAST_UPDATED = '28 December 2026';

const LegalPage: React.FC<LegalPageProps> = ({ title, description, path, children }) => (
  <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
    <SEO title={title} description={description} canonicalUrl={path} />
    <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-display mb-2">{title}</h1>
    <p className="text-xs text-slate-400 font-mono mb-10">Last updated: {LAST_UPDATED}</p>
    <div className="space-y-8">{children}</div>
  </article>
);

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section>
    <h2 className="text-lg sm:text-xl font-bold text-white font-display mb-2">{title}</h2>
    <div className="space-y-3 text-sm text-slate-300 leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_a]:text-cyan-400 [&_a:hover]:underline">
      {children}
    </div>
  </section>
);

export const PrivacyPolicy: React.FC = () => (
  <LegalPage
    title="Privacy Policy"
    description="What GameVault stores when you send an enquiry, what stays in your browser, and how to have your details removed."
    path="/privacy"
  >
    <Section title="What we store">
      <p>We store your details only when you send an enquiry or a support message:</p>
      <ul>
        <li>your name</li>
        <li>the contact method you choose, and your phone number or email address</li>
        <li>the game and launcher you asked about, and your message</li>
        <li>the date, a reference code, the status of your enquiry and our own follow-up notes</li>
      </ul>
      <p>We never ask for passwords, one-time codes, recovery codes or card details. Please do not include them in a message.</p>
    </Section>

    <Section title="How we use it">
      <p>
        We use these details to answer you and to arrange what you asked for. Only GameVault administrators can read
        them. We do not sell them or use them for advertising.
      </p>
    </Section>

    <Section title="What stays in your browser">
      <ul>
        <li>Your wishlist is saved in your own browser. It is not sent to us.</li>
        <li>
          The &ldquo;Can I run this?&rdquo; check runs in your browser. The details of your PC are not sent to us or
          saved.
        </li>
        <li>This site does not use advertising or tracking cookies.</li>
      </ul>
    </Section>

    <Section title="Other services">
      <ul>
        <li>Enquiries are stored in a database hosted by Supabase.</li>
        <li>
          This site is hosted on Firebase, a Google service. Game pictures load from Steam, background photos from
          Unsplash and fonts from Google. As with any website, these services can see your IP address when your browser
          loads them.
        </li>
      </ul>
    </Section>

    <Section title="Seeing, correcting or deleting your details">
      <p>
        Send us a message on the <Link to="/support">support page</Link> with your reference code. We will show you
        what we hold, correct it, or delete it.
      </p>
    </Section>
  </LegalPage>
);

export const TermsOfService: React.FC = () => (
  <LegalPage
    title="Terms of Service"
    description="How GameVault works: a PC game catalog with manual enquiries, no online payment and no affiliation with game publishers."
    path="/terms"
  >
    <Section title="What GameVault is">
      <p>
        GameVault is a catalog of PC games with a form for enquiries. Nothing is sold on this site itself: there are no
        prices, no checkout and no online payment.
      </p>
    </Section>

    <Section title="Enquiries">
      <ul>
        <li>An enquiry is a question or a request. It is not an order, and it does not commit you to buy anything.</li>
        <li>A game being listed does not mean it is available. We confirm that when we reply.</li>
        <li>Price, payment and delivery are agreed with you directly, before you pay anything.</li>
        <li>Please give correct contact details and send only genuine enquiries.</li>
      </ul>
    </Section>

    <Section title="Game information">
      <p>
        Developers, publishers, release dates, review scores, pictures and most system requirements come from public
        Steam data and can change. The &ldquo;Can I run this?&rdquo; result is an estimate, not a promise that a game
        will run well on your PC.
      </p>
    </Section>

    <Section title="Trademarks">
      <p>
        GameVault is independent. It is not affiliated with, endorsed by or sponsored by Valve, Epic Games, Rockstar
        Games, Electronic Arts, Ubisoft, Blizzard Entertainment or any other publisher. Game titles, pictures and logos
        belong to their owners.
      </p>
    </Section>

    <Section title="Questions">
      <p>
        Ask us anything on the <Link to="/support">support page</Link>. See also our{' '}
        <Link to="/privacy">privacy policy</Link>.
      </p>
    </Section>
  </LegalPage>
);
