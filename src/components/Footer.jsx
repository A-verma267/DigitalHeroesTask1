import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Instagram, Mail } from 'lucide-react';
import { services } from '../data/services.js';

const footerLinks = {
  Company: [
    { label: 'About', to: '/about' },
    { label: 'Careers', to: '/careers' },
    { label: 'Blog', to: '/blog' },
    { label: 'Contact', to: '/contact' },
  ],
  Product: [
    { label: 'All Products', to: '/products' },
    { label: 'Pricing', to: '/pricing' },
    { label: 'Testimonials', to: '/testimonials' },
    { label: 'FAQ', to: '/faq' },
  ],
  Legal: [
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Terms of Service', to: '/terms' },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-ink-100 dark:border-ink-800 bg-ink-25 dark:bg-ink-950">
      <div className="container-nexora py-16">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-6">
          <div className="col-span-2 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold text-ink-900 dark:text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient text-white text-sm">
                N
              </span>
              Nexora
            </Link>
            <p className="mt-4 max-w-xs text-sm text-ink-400 dark:text-ink-300">
              Helping businesses grow through websites, AI automation & AI agents, and digital marketing.
            </p>
            <div className="mt-5 flex gap-3">
              {[Linkedin, Twitter, Instagram, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-200 dark:border-ink-700 text-ink-500 hover:text-primary-600 hover:border-primary-300 transition-colors"
                >
                  <Icon size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-2xs font-mono uppercase tracking-widest text-ink-400 mb-4">Services</p>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="text-sm text-ink-500 dark:text-ink-300 hover:text-primary-600 dark:hover:text-accent-400">
                    {s.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <p className="text-2xs font-mono uppercase tracking-widest text-ink-400 mb-4">{heading}</p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-sm text-ink-500 dark:text-ink-300 hover:text-primary-600 dark:hover:text-accent-400">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ink-100 dark:border-ink-800 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-400">© {new Date().getFullYear()} Nexora Business Solutions. All rights reserved.</p>
          <p className="text-xs text-ink-400">Built with React, Vite &amp; Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
