import { motion } from 'framer-motion';
import { Zap, ShieldCheck, BarChart3, Users } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { features } from '../data/stats.js';

const iconMap = { Zap, ShieldCheck, BarChart3, Users };

export default function WhyChooseUs() {
  return (
    <section className="section-pad bg-white dark:bg-ink-950">
      <div className="container-nexora">
        <SectionHeading eyebrow="Why Nexora" title="Built for businesses who want proof, not promises" align="center" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => {
            const Icon = iconMap[f.icon];
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="flex flex-col items-center text-center gap-3 rounded-2xl p-6 hover:bg-ink-25 dark:hover:bg-ink-900 transition-colors"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-500/10 text-primary-600 dark:text-accent-400">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="font-display font-semibold text-base">{f.title}</h3>
                <p className="text-sm text-ink-400 dark:text-ink-300">{f.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
