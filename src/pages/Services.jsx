import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { LayoutTemplate, Bot, TrendingUp, ArrowUpRight } from 'lucide-react';
import SEO from '../components/SEO.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { CTA } from '../components/CTA.jsx';
import { services } from '../data/services.js';

const icons = { LayoutTemplate, Bot, TrendingUp };

export default function Services() {
  return (
    <>
      <SEO
        title="Services — Website Development, AI Automation & Marketing"
        description="Explore Nexora's three core services: website development, AI automation & AI agents, and digital marketing — each with Starter, Growth, and Enterprise plans."
        path="/services"
      />

      <section className="section-pad bg-white dark:bg-ink-950">
        <div className="container-nexora">
          <SectionHeading
            eyebrow="Services"
            title="Three services, each built to stand alone or work together"
            description="Every service ships with a clear scope, timeline, and set of deliverables — no vague retainers."
            align="center"
          />
        </div>
      </section>

      {services.map((service, i) => {
        const Icon = icons[service.icon];
        const reversed = i % 2 === 1;
        return (
          <section
            key={service.slug}
            className={`section-pad ${i % 2 === 0 ? 'bg-ink-25 dark:bg-ink-900/30' : 'bg-white dark:bg-ink-950'}`}
          >
            <div className="container-nexora">
              <div className={`grid gap-10 lg:grid-cols-2 items-center ${reversed ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500/10 text-primary-600 dark:text-accent-400">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 text-3xl">{service.name}</h2>
                  <p className="mt-3 text-lg text-ink-400 dark:text-ink-300">{service.tagline}</p>
                  <p className="mt-4 text-sm text-ink-500 dark:text-ink-300 leading-relaxed">{service.description}</p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    {service.packages.map((p) => (
                      <span key={p.id} className="rounded-full border border-ink-200 dark:border-ink-700 px-3 py-1.5 text-xs font-medium">
                        {p.name}: {p.price ? `$${p.price.toLocaleString()}${p.priceUnit}` : 'custom quote'}
                      </span>
                    ))}
                  </div>

                  <Link
                    to={`/services/${service.slug}`}
                    className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 dark:text-accent-400 hover:gap-2.5 transition-all"
                  >
                    See full breakdown & FAQs <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="card-surface p-6"
                >
                  <p className="text-2xs font-mono uppercase tracking-widest text-ink-400 mb-4">
                    {service.packages[1].name} plan includes
                  </p>
                  <ul className="flex flex-col gap-3">
                    {service.packages[1].features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-ink-600 dark:text-ink-200">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-500" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </div>
          </section>
        );
      })}

      <CTA />
    </>
  );
}
