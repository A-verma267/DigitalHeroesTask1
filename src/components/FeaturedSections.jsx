import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import ProductCard from './ProductCard.jsx';
import { products } from '../data/products.js';
import { caseStudies } from '../data/testimonials.js';
import Button from './Button.jsx';

export function FeaturedProducts() {
  const featured = products.slice(0, 3);
  return (
    <section className="section-pad bg-ink-25 dark:bg-ink-900/30">
      <div className="container-nexora">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="AI Products" title="Six agents. Every one built to remove a bottleneck." />
          <Button to="/products" variant="secondary" icon>
            View all products
          </Button>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product, i) => (
            <motion.div
              key={product.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CaseStudiesPreview() {
  return (
    <section className="section-pad bg-white dark:bg-ink-950">
      <div className="container-nexora">
        <SectionHeading eyebrow="Case studies" title="Results, with the numbers behind them" />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {caseStudies.map((cs, i) => (
            <motion.div
              key={cs.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="flex flex-col rounded-2xl border border-ink-100 dark:border-ink-700 bg-white dark:bg-ink-900 p-6 shadow-soft"
            >
              <span className="eyebrow">{cs.industry}</span>
              <h3 className="mt-3 font-display text-lg font-semibold">{cs.company}</h3>
              <p className="mt-2 text-sm text-ink-400 dark:text-ink-300">{cs.result}</p>
              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-ink-100 dark:border-ink-700 pt-5">
                {cs.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-display font-bold text-primary-600 dark:text-accent-400">{m.value}</p>
                    <p className="text-2xs text-ink-400 leading-tight mt-0.5">{m.label}</p>
                  </div>
                ))}
              </div>
              <Link to="/testimonials" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 dark:text-accent-400">
                Read the story <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
