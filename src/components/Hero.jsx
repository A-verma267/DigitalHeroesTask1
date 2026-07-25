import { motion } from 'framer-motion';
import { LayoutTemplate, Bot, TrendingUp, ArrowRight } from 'lucide-react';
import Button from './Button.jsx';

const pillars = [
  { icon: LayoutTemplate, label: 'Websites', color: 'text-primary-500', to: '/services/website-development' },
  { icon: Bot, label: 'AI Automation', color: 'text-indigo-500', to: '/services/ai-automation' },
  { icon: TrendingUp, label: 'Marketing', color: 'text-accent-500', to: '/services/marketing' },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white dark:bg-ink-950">
      <div className="absolute inset-0 bg-dot-grid opacity-40 dark:opacity-20 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
      <div className="absolute -top-32 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-brand-gradient opacity-[0.14] blur-3xl" aria-hidden="true" />

      <div className="container-nexora relative section-pad">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center gap-6">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow"
          >
            Websites · AI Automation · Marketing
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-4xl sm:text-5xl lg:text-6xl leading-[1.05]"
          >
            One connected system to help your business{' '}
            <span className="bg-brand-gradient bg-clip-text text-transparent">grow, not just look good.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-xl text-lg text-ink-400 dark:text-ink-300"
          >
            Nexora builds the website, deploys the AI agents, and runs the marketing — as one pipeline, not three
            disconnected vendors.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col sm:flex-row items-center gap-3 pt-2"
          >
            <Button to="/contact" size="lg" icon>
              Get a free proposal
            </Button>
            <Button to="/products" size="lg" variant="secondary">
              Explore AI products
            </Button>
          </motion.div>
        </div>

        {/* Signature flow diagram: business input -> Nexora pillars -> growth output */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="relative mx-auto mt-20 max-w-4xl"
        >
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
            <FlowEndpoint label="Your business" sublabel="Input" />

            <div className="flex flex-1 items-center gap-3 sm:gap-6 px-2">
              {pillars.map((p, i) => (
                <div key={p.label} className="flex flex-1 items-center gap-3 sm:gap-6">
                  {i > 0 && (
                    <svg viewBox="0 0 60 2" className="hidden sm:block flex-1 text-ink-200 dark:text-ink-700" preserveAspectRatio="none" aria-hidden="true">
                      <line x1="0" y1="1" x2="60" y2="1" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" />
                    </svg>
                  )}
                  <a
                    href={p.to}
                    className="group flex flex-col items-center gap-2 rounded-2xl border border-ink-100 dark:border-ink-700 bg-white dark:bg-ink-900 px-5 py-4 shadow-soft hover:shadow-lift hover:-translate-y-1 transition-all animate-float"
                    style={{ animationDelay: `${i * 0.6}s` }}
                  >
                    <p.icon size={20} className={`${p.color}`} aria-hidden="true" />
                    <span className="text-xs font-semibold whitespace-nowrap text-ink-700 dark:text-ink-100">{p.label}</span>
                  </a>
                </div>
              ))}
            </div>

            <svg viewBox="0 0 60 2" className="hidden sm:block w-10 text-ink-200 dark:text-ink-700" preserveAspectRatio="none" aria-hidden="true">
              <line x1="0" y1="1" x2="60" y2="1" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" />
            </svg>

            <FlowEndpoint label="Measurable growth" sublabel="Output" accent />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FlowEndpoint({ label, sublabel, accent = false }) {
  return (
    <div className="flex flex-col items-center gap-2 shrink-0">
      <div
        className={`flex h-16 w-16 items-center justify-center rounded-full border text-xs font-bold ${
          accent
            ? 'border-primary-400 bg-primary-500/10 text-primary-600 dark:text-accent-400'
            : 'border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-800 text-ink-500 dark:text-ink-300'
        }`}
      >
        {accent ? <ArrowRight size={20} aria-hidden="true" /> : sublabel}
      </div>
      <span className="text-xs font-medium text-ink-500 dark:text-ink-300 whitespace-nowrap">{label}</span>
    </div>
  );
}
