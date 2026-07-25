import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from './SectionHeading.jsx';
import { businessProblems } from '../data/stats.js';

export default function BusinessProblems() {
  return (
    <section className="section-pad bg-ink-25 dark:bg-ink-900/30">
      <div className="container-nexora">
        <SectionHeading
          eyebrow="Sound familiar?"
          title="The problems that actually slow businesses down"
          description="Not abstract challenges — the specific, everyday friction we hear from clients before they call us."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {businessProblems.map((item, i) => (
            <motion.div
              key={item.problem}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="card-surface p-6 flex flex-col gap-4"
            >
              <p className="text-base font-medium text-ink-800 dark:text-white leading-snug">
                "{item.problem}"
              </p>
              <div className="flex items-start gap-2 text-sm text-ink-400 dark:text-ink-300">
                <ArrowRight size={16} className="mt-0.5 shrink-0 text-primary-500" aria-hidden="true" />
                <span>{item.solution}</span>
              </div>
              <Link
                to={`/services/${item.pillar}`}
                className="mt-1 text-sm font-semibold text-primary-600 dark:text-accent-400 hover:underline underline-offset-2 w-fit"
              >
                See how we fix it
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
