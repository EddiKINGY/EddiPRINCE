import React from 'react';
import { PageRoute } from '../types';
import { ArrowUp, Mail, Github, Linkedin } from 'lucide-react';
import { XIcon, WhatsAppIcon } from './SocialIcons';
import { AUTHORITATIVE_CONTACT } from '../config/contact';
import { analytics } from '../services';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onOpenContact?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const productLinks: { label: string; page: PageRoute }[] = [
    { label: 'Tatashi Market', page: 'tatashi' },
    { label: 'Pricing', page: 'pricing' },
    { label: 'Early Access', page: 'early-access' },
    { label: 'Contact', page: 'contact' },
  ];

  const founderLinks: { label: string; page: PageRoute }[] = [
    { label: 'About', page: 'about' },
    { label: 'Builds', page: 'builds' },
    { label: 'Field Notes', page: 'notes' },
    { label: 'Journey', page: 'journey' },
  ];

  return (
    <footer className="w-full border-t border-neutral-200/90 dark:border-neutral-800/90 bg-[#F9F9F8] dark:bg-[#0B0C0E] text-neutral-600 dark:text-neutral-400 mt-20 sm:mt-28 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand & Direct Channels */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo variant="text" />
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-sm">
              Founder headquarters of David Abbah Innocent and pre-launch commercial home of Tatashi Market.
            </p>

            <div className="flex items-center gap-1 pt-1" role="group" aria-label="Direct contact and channels">
              <a
                href={AUTHORITATIVE_CONTACT.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile of David Innocent (opens in new tab)"
                onClick={() => analytics.trackOutboundSocialClick('linkedin', AUTHORITATIVE_CONTACT.linkedin.url)}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg hover:bg-neutral-200/60 dark:hover:bg-neutral-800 text-neutral-500 hover:text-[#111214] dark:hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={AUTHORITATIVE_CONTACT.x.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X profile @3dd1pr1nc3 (opens in new tab)"
                onClick={() => analytics.trackOutboundSocialClick('x', AUTHORITATIVE_CONTACT.x.url)}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg hover:bg-neutral-200/60 dark:hover:bg-neutral-800 text-neutral-500 hover:text-[#111214] dark:hover:text-white transition-colors"
              >
                <XIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href={AUTHORITATIVE_CONTACT.github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile @eddiprince (opens in new tab)"
                onClick={() => analytics.trackOutboundSocialClick('github', AUTHORITATIVE_CONTACT.github.url)}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg hover:bg-neutral-200/60 dark:hover:bg-neutral-800 text-neutral-500 hover:text-[#111214] dark:hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={AUTHORITATIVE_CONTACT.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp direct chat with David Innocent (opens in new tab)"
                onClick={() => analytics.trackOutboundSocialClick('whatsapp', AUTHORITATIVE_CONTACT.whatsapp.url)}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg hover:bg-neutral-200/60 dark:hover:bg-neutral-800 text-neutral-500 hover:text-[#0F766E] dark:hover:text-[#34D399] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${AUTHORITATIVE_CONTACT.email}`}
                aria-label={`Email ${AUTHORITATIVE_CONTACT.email}`}
                onClick={() => analytics.trackOutboundSocialClick('email', `mailto:${AUTHORITATIVE_CONTACT.email}`)}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg hover:bg-neutral-200/60 dark:hover:bg-neutral-800 text-neutral-500 hover:text-[#111214] dark:hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-[#111214] dark:text-neutral-200">
                Product
              </h3>
              <ul className="space-y-1 text-sm list-none p-0 m-0">
                {productLinks.map((item) => (
                  <li key={item.page}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.page)}
                      className="text-left py-1 text-neutral-600 dark:text-neutral-400 hover:text-[#111214] dark:hover:text-white transition-colors"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-[#111214] dark:text-neutral-200">
                Founder Archive
              </h3>
              <ul className="space-y-1 text-sm list-none p-0 m-0">
                {founderLinks.map((item) => (
                  <li key={item.page}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.page)}
                      className="text-left py-1 text-neutral-600 dark:text-neutral-400 hover:text-[#111214] dark:hover:text-white transition-colors"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 col-span-2 sm:col-span-1">
              <h3 className="text-xs font-semibold text-[#111214] dark:text-neutral-200">
                Legal &amp; Governance
              </h3>
              <ul className="space-y-1 text-sm list-none p-0 m-0">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('privacy')}
                    className="text-left py-1 text-neutral-600 dark:text-neutral-400 hover:text-[#111214] dark:hover:text-white transition-colors"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('terms')}
                    className="text-left py-1 text-neutral-600 dark:text-neutral-400 hover:text-[#111214] dark:hover:text-white transition-colors"
                  >
                    Terms &amp; Refunds
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('admin')}
                    className="text-left py-1 text-neutral-600 dark:text-neutral-400 hover:text-[#111214] dark:hover:text-white transition-colors"
                  >
                    Analytics Admin
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-neutral-200/80 dark:border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1">
            <span>© {new Date().getFullYear()} EddiPRINCE</span>
            <span aria-hidden="true" className="text-neutral-300 dark:text-neutral-700">·</span>
            <a
              href={`mailto:${AUTHORITATIVE_CONTACT.email}`}
              onClick={() => analytics.trackOutboundSocialClick('email', `mailto:${AUTHORITATIVE_CONTACT.email}`)}
              className="hover:text-[#111214] dark:hover:text-white transition-colors"
            >
              {AUTHORITATIVE_CONTACT.email}
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            id="footer-back-to-top"
            className="min-h-[36px] px-2.5 py-1.5 flex items-center gap-1.5 hover:text-[#111214] dark:hover:text-white rounded transition-colors"
            aria-label="Back to top of page"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};
