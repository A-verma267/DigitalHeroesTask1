import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, LayoutTemplate, Bot, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from './ThemeToggle.jsx';
import Button from './Button.jsx';
import { services } from '../data/services.js';

const serviceIcons = { LayoutTemplate, Bot, TrendingUp };

const navLinks = [
  { label: 'Products', to: '/products' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'glass-panel shadow-soft'
          : 'bg-white/0 dark:bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="container-nexora flex h-18 items-center justify-between" aria-label="Primary">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold text-ink-900 dark:text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient text-white text-sm">
            N
          </span>
          Nexora
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-ink-600 dark:text-ink-200 hover:text-primary-600 dark:hover:text-accent-400"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
            >
              Services
              <ChevronDown size={14} aria-hidden="true" />
            </button>
            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3"
                >
                  <div className="grid grid-cols-3 gap-1 rounded-2xl border border-ink-100 dark:border-ink-700 bg-white dark:bg-ink-900 p-3 shadow-lift">
                    {services.map((service) => {
                      const Icon = serviceIcons[service.icon];
                      return (
                        <Link
                          key={service.slug}
                          to={`/services/${service.slug}`}
                          className="group flex flex-col gap-2 rounded-xl p-4 hover:bg-ink-50 dark:hover:bg-ink-800"
                        >
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-500/10 text-primary-600 dark:text-accent-400">
                            {Icon && <Icon size={18} aria-hidden="true" />}
                          </span>
                          <span className="text-sm font-semibold text-ink-800 dark:text-white group-hover:text-primary-600 dark:group-hover:text-accent-400">
                            {service.shortName}
                          </span>
                          <span className="text-xs text-ink-400 dark:text-ink-300 leading-snug">{service.tagline}</span>
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-primary-600 dark:text-accent-400'
                    : 'text-ink-600 dark:text-ink-200 hover:text-primary-600 dark:hover:text-accent-400'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggle />
          <Button to="/contact" size="sm" icon>
            Get a proposal
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-200 dark:border-ink-700"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden border-t border-ink-100 dark:border-ink-700 bg-white dark:bg-ink-950"
          >
            <div className="container-nexora flex flex-col gap-1 py-4">
              <p className="px-2 pb-1 text-2xs font-mono uppercase tracking-widest text-ink-400">Services</p>
              {services.map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="rounded-lg px-2 py-2.5 text-sm font-medium text-ink-700 dark:text-ink-200 hover:bg-ink-50 dark:hover:bg-ink-800"
                >
                  {service.shortName}
                </Link>
              ))}
              <div className="my-2 border-t border-ink-100 dark:border-ink-700" />
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="rounded-lg px-2 py-2.5 text-sm font-medium text-ink-700 dark:text-ink-200 hover:bg-ink-50 dark:hover:bg-ink-800"
                >
                  {link.label}
                </Link>
              ))}
              <Button to="/contact" className="mt-3 w-full" icon>
                Get a proposal
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
