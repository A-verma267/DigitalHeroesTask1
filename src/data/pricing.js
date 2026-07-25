import { services } from './services.js';

// Flattened pricing view for the Pricing page — reuses services.js as the source of truth.
export const pricingGroups = services.map((s) => ({
  slug: s.slug,
  name: s.name,
  shortName: s.shortName,
  tagline: s.tagline,
  color: s.color,
  plans: s.packages,
}));

export const pricingFaqs = [
  {
    q: 'Can I combine plans across services?',
    a: 'Yes — most clients bundle a Growth website with a Starter AI agent, or similar combinations. Bundled pricing is available on request.',
  },
  {
    q: 'Is there a setup fee?',
    a: 'One-time services (websites) are priced as one-time fees. Ongoing services (AI agents, marketing) bill monthly with no separate setup fee.',
  },
  {
    q: 'What is the money-back promise?',
    a: 'If we don\u2019t deliver what was scoped in your proposal, you get a full refund on that engagement — no fine print.',
  },
  {
    q: 'Do you offer custom / enterprise pricing?',
    a: 'Yes. Enterprise and Scale tiers are quoted based on scope — reach out and we\u2019ll turn around a proposal within 48 hours.',
  },
];
