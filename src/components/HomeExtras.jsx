import { motion } from 'framer-motion';
import { PlayCircle } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import TestimonialCard from './TestimonialCard.jsx';
import FAQAccordion from './FAQAccordion.jsx';
import PricingCard from './PricingCard.jsx';
import Button from './Button.jsx';
import { testimonials } from '../data/testimonials.js';
import { faqs } from '../data/faq.js';
import { services } from '../data/services.js';

export function TestimonialsPreview() {
  return (
    <section className="section-pad bg-ink-25 dark:bg-ink-900/30">
      <div className="container-nexora">
        <SectionHeading eyebrow="Customer stories" title="Businesses that stopped guessing" align="center" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.slice(0, 3).map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
            >
              <TestimonialCard testimonial={t} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function VideoTestimonial() {
  const featured = testimonials.find((t) => t.hasVideo);
  return (
    <section className="section-pad bg-white dark:bg-ink-950">
      <div className="container-nexora">
        <div className="grid gap-10 lg:grid-cols-2 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="relative aspect-video rounded-2xl bg-ink-950 flex items-center justify-center overflow-hidden shadow-lift"
          >
            <div className="absolute inset-0 bg-brand-gradient opacity-30" aria-hidden="true" />
            <div className="absolute inset-0 bg-dot-grid opacity-10" aria-hidden="true" />
            <button
              type="button"
              aria-label={`Play video testimonial from ${featured.name}`}
              className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-primary-600 hover:scale-105 transition-transform"
            >
              <PlayCircle size={30} aria-hidden="true" />
            </button>
          </motion.div>
          <div>
            <span className="eyebrow">Video story</span>
            <h2 className="mt-4 text-3xl sm:text-4xl leading-[1.1]">
              "{featured.quote}"
            </h2>
            <p className="mt-4 text-sm font-medium text-ink-500 dark:text-ink-300">
              {featured.name}, {featured.role} at {featured.company}
            </p>
            {featured.metric && (
              <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary-500/10 px-4 py-2">
                <span className="font-display font-bold text-primary-600 dark:text-accent-400">{featured.metric.value}</span>
                <span className="text-xs text-ink-500 dark:text-ink-300">{featured.metric.label}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function PricingPreview() {
  return (
    <section className="section-pad bg-ink-25 dark:bg-ink-900/30">
      <div className="container-nexora">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Pricing" title="Plans that scale with what you actually need" />
          <Button to="/pricing" variant="secondary" icon>
            View full pricing
          </Button>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {services[0].packages.map((plan) => (
            <PricingCard key={plan.id} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQPreview() {
  const popular = faqs.filter((f) => f.popular);
  return (
    <section className="section-pad bg-white dark:bg-ink-950">
      <div className="container-nexora max-w-3xl">
        <SectionHeading eyebrow="Questions" title="Frequently asked questions" align="center" />
        <div className="mt-10">
          <FAQAccordion items={popular} />
        </div>
        <div className="mt-8 text-center">
          <Button to="/faq" variant="secondary">
            See all FAQs
          </Button>
        </div>
      </div>
    </section>
  );
}
