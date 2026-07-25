import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { LayoutTemplate, Bot, TrendingUp, ArrowUpRight, Check } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { services } from '../data/services.js';

const icons = { LayoutTemplate, Bot, TrendingUp };

export default function ServicesOverview() {
  return (
    <section className="section-pad bg-white dark:bg-ink-950">
      <div className="container-nexora">
        <SectionHeading
          eyebrow="What we do"
          title="Three services. One growth pipeline."
          description="Each pillar stands on its own, but they're designed to compound when used together."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = icons[service.icon];
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative flex flex-col rounded-2xl border border-ink-100 dark:border-ink-700 bg-white dark:bg-ink-900 p-7 shadow-soft hover:shadow-lift hover:-translate-y-1 transition-all overflow-hidden"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-gradient opacity-0 group-hover:opacity-[0.12] blur-2xl transition-opacity" aria-hidden="true" />
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500/10 text-primary-600 dark:text-accent-400">
                  {Icon && <Icon size={22} aria-hidden="true" />}
                </span>
                <h3 className="mt-5 text-xl font-display font-semibold">{service.name}</h3>
                <p className="mt-2 text-sm text-ink-400 dark:text-ink-300">{service.description}</p>

                <ul className="mt-5 flex flex-col gap-2">
                  {service.packages[1].features.slice(0, 3).map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-ink-600 dark:text-ink-200">
                      <Check size={15} className="mt-0.5 shrink-0 text-primary-500" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/services/${service.slug}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 dark:text-accent-400 hover:gap-2.5 transition-all"
                >
                  Explore {service.shortName}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
