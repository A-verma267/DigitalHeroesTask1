import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading.jsx';
import FlowLine from './FlowLine.jsx';
import { processSteps } from '../data/stats.js';

export default function ProcessFlow() {
  return (
    <section className="section-pad bg-ink-25 dark:bg-ink-900/30">
      <div className="container-nexora">
        <SectionHeading
          eyebrow="How it works"
          title="A process built for visibility, not surprises"
          description="The same four stages, whether we're building a website, deploying an AI agent, or running a campaign."
        />
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 relative">
          <div className="hidden lg:block absolute top-6 left-[12.5%] right-[12.5%] text-ink-200 dark:text-ink-700">
            <FlowLine className="h-0.5 w-full" />
          </div>
          {processSteps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="relative flex flex-col gap-3"
            >
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white dark:bg-ink-900 border-2 border-primary-500 font-mono text-sm font-semibold text-primary-600 dark:text-accent-400">
                0{i + 1}
              </div>
              <h3 className="text-lg font-display font-semibold">{step.title}</h3>
              <p className="text-sm text-ink-400 dark:text-ink-300">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
