import { useState } from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import PricingCard from '../components/PricingCard.jsx';
import FAQAccordion from '../components/FAQAccordion.jsx';
import { CTA } from '../components/CTA.jsx';
import { pricingGroups, pricingFaqs } from '../data/pricing.js';

export default function Pricing() {
  const [activeGroup, setActiveGroup] = useState(pricingGroups[0].slug);
  const group = pricingGroups.find((g) => g.slug === activeGroup);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: pricingFaqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <SEO
        title="Pricing — Website, AI Automation & Marketing Plans"
        description="Transparent pricing for Nexora's website development, AI automation, and marketing services — Starter, Growth, and Enterprise plans for every stage."
        path="/pricing"
        jsonLd={jsonLd}
      />

      <section className="pt-16 pb-4">
        <div className="container-nexora">
          <SectionHeading
            eyebrow="Pricing"
            title="Straightforward pricing, no hidden retainers"
            description="Pick a service to see plans. Most clients combine more than one — ask about bundle pricing."
            align="center"
          />
        </div>
      </section>

      <section className="pt-10">
        <div className="container-nexora flex justify-center">
          <div className="inline-flex flex-wrap justify-center gap-1 rounded-full border border-ink-200 dark:border-ink-700 p-1">
            {pricingGroups.map((g) => (
              <button
                key={g.slug}
                type="button"
                onClick={() => setActiveGroup(g.slug)}
                aria-pressed={activeGroup === g.slug}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  activeGroup === g.slug
                    ? 'bg-primary-500 text-white'
                    : 'text-ink-500 dark:text-ink-300 hover:text-primary-600'
                }`}
              >
                {g.shortName}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-nexora">
          <motion.p
            key={group.slug}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-ink-400 dark:text-ink-300 mb-10 max-w-lg mx-auto"
          >
            {group.tagline}
          </motion.p>
          <div className="grid gap-6 lg:grid-cols-3 items-stretch">
            {group.plans.map((plan) => (
              <PricingCard key={plan.id} plan={plan} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-ink-25 dark:bg-ink-900/30">
        <div className="container-nexora flex flex-col items-center gap-3 text-center">
          <h2 className="text-2xl font-display font-semibold">Our money-back promise</h2>
          <p className="max-w-lg text-sm text-ink-400 dark:text-ink-300">
            If we don't deliver what was scoped in your proposal, you get a full refund on that engagement. No fine print.
          </p>
        </div>
      </section>

      <section className="section-pad bg-white dark:bg-ink-950">
        <div className="container-nexora max-w-3xl">
          <SectionHeading eyebrow="Pricing FAQ" title="Common questions about pricing" />
          <div className="mt-8">
            <FAQAccordion items={pricingFaqs} />
          </div>
        </div>
      </section>

      <CTA
        eyebrow="Need something custom?"
        title="Let's talk about an Enterprise plan"
        description="Custom scope, dedicated support, and a proposal turned around within 48 hours."
      />
    </>
  );
}
