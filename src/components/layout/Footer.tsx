import React from 'react';
import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';
import { catalogService } from '../../services/catalogService';
import { enquiryService } from '../../services/enquiryService';
import { contactLinks } from '../../config/contact';
import { useCatalogVersion } from '../../hooks/useCatalogVersion';

const COLUMNS = [
  {
    title: 'Catalog Navigation',
    links: [
      { name: 'Store Catalog', path: '/store' },
      { name: 'Browse Categories', path: '/categories' },
      { name: 'Catalog Highlights', path: '/highlights' },
      { name: 'Support & FAQ', path: '/support' },
      { name: 'Admin Gateway', path: '/admin/login' },
    ],
  },
  {
    title: 'Policies & Information',
    links: [
      { name: 'Terms of Service', path: '/terms' },
      { name: 'Privacy Policy', path: '/privacy' },
      { name: 'How Booking Works', path: '/#how-it-works' },
    ],
  },
];

export const Footer: React.FC = () => {
  useCatalogVersion();
  const isOpen = enquiryService.isOpen();

  return (
    <footer className="border-t border-white/[0.08] bg-[#06080d] text-slate-400 pt-16 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          {/* Col 1 & 2: Brand & Contact */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-3 w-fit">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-500/40">
                <Shield className="w-5 h-5 text-cyan-400" />
              </div>
              <span className="text-xl font-extrabold tracking-tight font-display text-white">
                GAME<span className="text-cyan-400">VAULT</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              A catalog of PC games across the major launchers. Keep a wishlist, check whether your PC can run a game
              and enquire about the titles you like.
            </p>
            {contactLinks.length > 0 && (
              <ul className="space-y-1.5 text-sm">
                {contactLinks.map((link) => (
                  <li key={link.label}>
                    {link.label}:{' '}
                    <a href={link.href} className="text-cyan-400 hover:underline">
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Col 3 & 4: Links */}
          {COLUMNS.map((column) => (
            <div key={column.title}>
              <h4 className="text-xs font-bold tracking-wider text-slate-200 uppercase mb-4 font-mono">{column.title}</h4>
              <ul className="space-y-2.5 text-sm">
                {column.links.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="hover:text-cyan-400 transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Col 5: Catalog Status */}
          <div>
            <h4 className="text-xs font-bold tracking-wider text-slate-200 uppercase mb-4 font-mono">Catalog Status</h4>
            <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 text-xs space-y-1.5">
              <p className="font-semibold text-slate-200">{catalogService.getAllGames().length} PC titles listed</p>
              <p className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${isOpen ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                <span>Online enquiries: {isOpen ? 'open' : 'not open yet'}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Platform Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-xs text-slate-400/80 leading-relaxed text-center md:text-left">
              <strong className="text-slate-300 font-medium">Platform Disclaimer:</strong> GameVault is an independent digital PC game catalog and manual booking showcase. It is not affiliated with, endorsed by, or sponsored by Valve Corporation (Steam), Epic Games, Rockstar Games, Electronic Arts, Ubisoft, Blizzard Entertainment, or any publisher. All game titles, trademarks, and logos are properties of their respective owners. Compatibility labels indicate launcher support only.
            </p>
          </div>
          <div className="text-xs text-slate-400 whitespace-nowrap font-mono">
            &copy; {new Date().getFullYear()} GameVault. Digital PC Game Catalog.
          </div>
        </div>
      </div>
    </footer>
  );
};
