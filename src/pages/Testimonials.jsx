import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { PlayCircle } from 'lucide-react';
import SEO from '../components/SEO.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import TestimonialCard from '../components/TestimonialCard.jsx';
import Stats from '../components/Stats.jsx';
import { CTA } from '../components/CTA.jsx';
import { testimonials, caseStudies } from '../data/testimonials.js';

export default function Testimonials() {
  const industries = ['All', ...new Set(testimonials.map((t) => t.industry))];
  const [industry, setIndustry] = useState('All');

  const filtered = useMemo(
    () => (industry === 'All' ? testimonials : testimonials.filter((t) => t.industry === industry)),
    [industry]
  );

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: testimonials.map((t, i) => ({
      '@type': 'Review',
      position: i + 1,
      author: { '@type': 'Person', name: t.name },
      reviewRating: { '@type': 'Rating', ratingValue: t.rating },
      reviewBody: t.quote,
    })),
  };

  return (
    <>
      <SEO
        title="Customer Testimonials & Case Studies"
        description="Real results from Nexora clients across e-commerce, healthcare, logistics, real estate, and professional services."
        path="/testimonials"
        jsonLd={jsonLd}
      />

      <section className="pt-16 pb-4">
        <div className="container-nexora">
          <SectionHeading
            eyebrow="Testimonials"
            title="Businesses that stopped guessing what's working"
            align="center"
          />
        </div>
      </section>

      <Stats />

      <section className="pt-4 pb-10">
        <div className="container-nexora flex flex-wrap justify-center gap-2">
          {industries.map((i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndustry(i)}
              aria-pressed={industry === i}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                industry === i ? 'bg-primary-500 text-white' : 'bg-ink-100 dark:bg-ink-800 text-ink-500 dark:text-ink-300'
              }`}
            >
              {i}
            </button>
          ))}
        </div>
      </section>

      <section className="pb-20">
        <div className="container-nexora grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
            >
              <TestimonialCard testimonial={t} />
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-ink-25 dark:bg-ink-900/30">
        <div className="container-nexora">
          <SectionHeading eyebrow="Video stories" title="Hear it directly from clients" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.filter((t) => t.hasVideo).map((t) => (
              <div key={t.id} className="rounded-2xl overflow-hidden border border-ink-100 dark:border-ink-700 bg-white dark:bg-ink-900 shadow-soft">
                <div className="relative aspect-video bg-ink-950 flex items-center justify-center">
                  <div className="absolute inset-0 bg-brand-gradient opacity-25" aria-hidden="true" />
                  <button type="button" aria-label={`Play testimonial from ${t.name}`} className="relative flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-primary-600 hover:scale-105 transition-transform">
                    <PlayCircle size={22} aria-hidden="true" />
                  </button>
                </div>
                <div className="p-4">
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-ink-400">{t.role}, {t.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white dark:bg-ink-950">
        <div className="container-nexora">
          <SectionHeading eyebrow="Case studies" title="Full stories, with the numbers behind them" />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {caseStudies.map((cs) => (
              <div key={cs.id} className="card-surface p-6 flex flex-col gap-4">
                <span className="eyebrow">{cs.industry}</span>
                <h3 className="font-display text-lg font-semibold">{cs.company}</h3>
                <p className="text-sm text-ink-500 dark:text-ink-300"><strong className="text-ink-700 dark:text-white">Challenge:</strong> {cs.challenge}</p>
                <p className="text-sm text-ink-500 dark:text-ink-300"><strong className="text-ink-700 dark:text-white">Solution:</strong> {cs.solution}</p>
                <div className="mt-2 grid grid-cols-3 gap-2 border-t border-ink-100 dark:border-ink-700 pt-4">
                  {cs.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="font-display font-bold text-primary-600 dark:text-accent-400">{m.value}</p>
                      <p className="text-2xs text-ink-400 mt-0.5">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
