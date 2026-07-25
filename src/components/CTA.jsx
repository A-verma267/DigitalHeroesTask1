import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from './Button.jsx';

export function CTA({
  eyebrow = 'Ready when you are',
  title = 'Let\u2019s build the growth engine your business is missing.',
  description = 'Tell us where you\u2019re stuck — we\u2019ll come back with a concrete proposal within 48 hours.',
}) {
  return (
    <section className="section-pad bg-white dark:bg-ink-950">
      <div className="container-nexora">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl bg-ink-950 dark:bg-ink-900 px-6 py-16 sm:px-16 text-center"
        >
          <div className="absolute inset-0 bg-brand-gradient opacity-20" aria-hidden="true" />
          <div className="absolute inset-0 bg-dot-grid opacity-[0.07]" aria-hidden="true" />
          <div className="relative flex flex-col items-center gap-5">
            <span className="eyebrow text-accent-400">{eyebrow}</span>
            <h2 className="max-w-2xl text-3xl sm:text-4xl text-white">{title}</h2>
            <p className="max-w-xl text-ink-300">{description}</p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button to="/contact" size="lg" icon>
                Get a free proposal
              </Button>
              <Button to="/pricing" size="lg" variant="secondary" className="!bg-transparent !text-white !border-white/20 hover:!border-white/50">
                View pricing
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section className="border-t border-ink-100 dark:border-ink-800 bg-ink-25 dark:bg-ink-900/30 py-14">
      <div className="container-nexora flex flex-col items-center gap-5 text-center">
        <h2 className="text-2xl font-display font-semibold">Growth tactics, once a month. No fluff.</h2>
        <p className="max-w-md text-sm text-ink-400 dark:text-ink-300">
          Practical notes on websites, AI automation, and marketing — from the team actually running client campaigns.
        </p>
        {submitted ? (
          <div className="flex items-center gap-2 text-sm font-medium text-primary-600 dark:text-accent-400">
            <CheckCircle2 size={18} aria-hidden="true" />
            You&apos;re subscribed. Check your inbox to confirm.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col sm:flex-row gap-2">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="flex-1 rounded-full border border-ink-200 dark:border-ink-700 bg-white dark:bg-ink-900 px-5 py-3 text-sm outline-none focus:border-primary-400"
            />
            <Button type="submit">Subscribe</Button>
          </form>
        )}
      </div>
    </section>
  );
}
