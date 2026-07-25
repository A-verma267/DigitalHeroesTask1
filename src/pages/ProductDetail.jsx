import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Star, ChevronRight, CheckCircle2, TrendingUp, Building2, CalendarCheck,
  MessageCircle, Phone, Target, Mail, Workflow,
} from 'lucide-react';
import SEO from '../components/SEO.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import FAQAccordion from '../components/FAQAccordion.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Button from '../components/Button.jsx';
import FlowLine, { FlowNode } from '../components/FlowLine.jsx';
import { getProductBySlug, getRelatedProducts } from '../data/products.js';
import { testimonials } from '../data/testimonials.js';

const icons = { MessageCircle, Phone, Target, Mail, CalendarCheck, Workflow };

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  if (!product) return <Navigate to="/products" replace />;

  const Icon = icons[product.icon];
  const related = getRelatedProducts(product.related);
  const reviews = testimonials.slice(0, 2);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.problem,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
  };

  return (
    <>
      <SEO
        title={`${product.name} — AI Automation | Nexora`}
        description={product.solution}
        path={`/products/${product.slug}`}
        jsonLd={jsonLd}
      />

      <nav aria-label="Breadcrumb" className="container-nexora pt-8">
        <ol className="flex items-center gap-1.5 text-xs text-ink-400">
          <li><Link to="/" className="hover:text-primary-600">Home</Link></li>
          <ChevronRight size={12} aria-hidden="true" />
          <li><Link to="/products" className="hover:text-primary-600">Products</Link></li>
          <ChevronRight size={12} aria-hidden="true" />
          <li className="text-ink-600 dark:text-ink-200" aria-current="page">{product.name}</li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="pt-10 pb-14">
        <div className="container-nexora grid gap-10 lg:grid-cols-[1.1fr,0.9fr] items-start">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500/10 text-primary-600 dark:text-accent-400">
                <Icon size={22} aria-hidden="true" />
              </span>
              {product.badge && (
                <span className="rounded-full bg-accent-500/10 px-3 py-1 text-2xs font-semibold text-accent-600 dark:text-accent-400">
                  {product.badge}
                </span>
              )}
            </div>
            <h1 className="mt-5 text-4xl sm:text-5xl leading-[1.05]">{product.name}</h1>
            <p className="mt-4 text-lg text-ink-400 dark:text-ink-300">{product.solution}</p>

            <div className="mt-5 flex items-center gap-2">
              <div className="flex items-center gap-0.5" aria-label={`${product.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} className={i < Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-ink-200 dark:text-ink-700'} aria-hidden="true" />
                ))}
              </div>
              <span className="text-sm font-medium">{product.rating}</span>
              <span className="text-sm text-ink-400">({product.reviewCount} reviews)</span>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button to="/contact" size="lg" icon>Get started — ${product.price}{product.priceUnit}</Button>
              <Button href="#demo" size="lg" variant="secondary">Book a demo</Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="card-surface p-6"
          >
            <p className="text-2xs font-mono uppercase tracking-widest text-ink-400 mb-3">Product preview</p>
            <div className="aspect-video rounded-xl bg-ink-950 flex flex-col items-center justify-center gap-3 relative overflow-hidden">
              <div className="absolute inset-0 bg-dot-grid opacity-10" aria-hidden="true" />
              <Icon size={36} className="text-accent-400 relative" aria-hidden="true" />
              <span className="relative text-2xs font-mono uppercase tracking-widest text-ink-400">Dashboard preview — placeholder</span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {['Live', 'Auto-routing', 'Reporting', '24/7'].map((tag) => (
                <span key={tag} className="rounded-lg bg-ink-50 dark:bg-ink-800 px-3 py-2 text-center text-2xs font-mono uppercase tracking-wide text-ink-500 dark:text-ink-300">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem / Challenges */}
      <section className="section-pad bg-ink-25 dark:bg-ink-900/30">
        <div className="container-nexora grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="The problem" title={product.problem} />
          </div>
          <ul className="flex flex-col gap-3 self-center">
            {product.challenges.map((c) => (
              <li key={c} className="flex items-start gap-3 card-surface p-4 text-sm text-ink-600 dark:text-ink-200">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-500" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works / Workflow */}
      <section className="section-pad bg-white dark:bg-ink-950">
        <div className="container-nexora">
          <SectionHeading eyebrow="How it works" title="From trigger to resolution" />
          <div className="mt-12 flex flex-col sm:flex-row items-stretch gap-4 sm:gap-2 relative">
            {product.workflow.map((step, i) => (
              <div key={step} className="flex flex-1 items-center gap-2">
                <div className="flex flex-col items-center gap-3 text-center flex-1">
                  <FlowNode active={i === 0}>
                    <span className="font-mono text-xs font-semibold">{i + 1}</span>
                  </FlowNode>
                  <p className="text-sm text-ink-600 dark:text-ink-200 max-w-[140px]">{step}</p>
                </div>
                {i < product.workflow.length - 1 && (
                  <FlowLine className="hidden sm:block h-4 w-10 text-ink-200 dark:text-ink-700 shrink-0" animate={false} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits + Features + ROI */}
      <section className="section-pad bg-ink-25 dark:bg-ink-900/30">
        <div className="container-nexora grid gap-8 lg:grid-cols-3">
          <div className="card-surface p-6">
            <h3 className="font-display font-semibold text-lg mb-4">Benefits</h3>
            <ul className="flex flex-col gap-3">
              {product.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-ink-600 dark:text-ink-200">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-primary-500" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="card-surface p-6">
            <h3 className="font-display font-semibold text-lg mb-4">Features</h3>
            <ul className="flex flex-col gap-3">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-ink-600 dark:text-ink-200">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-ink-950 p-6 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-brand-gradient opacity-20" aria-hidden="true" />
            <TrendingUp size={20} className="relative text-accent-400" aria-hidden="true" />
            <h3 className="relative font-display font-semibold text-lg mt-3 mb-2">Expected ROI</h3>
            <p className="relative text-sm text-ink-200 leading-relaxed">{product.roi}</p>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section-pad bg-white dark:bg-ink-950">
        <div className="container-nexora">
          <SectionHeading eyebrow="Who it's for" title="Built for these industries" align="center" />
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {product.industries.map((ind) => (
              <span key={ind} className="inline-flex items-center gap-2 rounded-full border border-ink-200 dark:border-ink-700 px-4 py-2 text-sm font-medium text-ink-600 dark:text-ink-200">
                <Building2 size={14} className="text-primary-500" aria-hidden="true" />
                {ind}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="section-pad bg-ink-25 dark:bg-ink-900/30">
        <div className="container-nexora">
          <SectionHeading eyebrow="Reviews" title="What customers say" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {reviews.map((r) => (
              <div key={r.id} className="card-surface p-6">
                <div className="flex items-center gap-0.5 mb-3" aria-label={`${r.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className={i < Math.round(r.rating) ? 'fill-amber-400 text-amber-400' : 'text-ink-200'} aria-hidden="true" />
                  ))}
                </div>
                <p className="text-sm text-ink-700 dark:text-ink-100">"{r.quote}"</p>
                <p className="mt-4 text-xs font-medium text-ink-500">{r.name}, {r.company}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad bg-white dark:bg-ink-950">
        <div className="container-nexora max-w-3xl">
          <SectionHeading eyebrow="FAQ" title={`Questions about the ${product.name}`} />
          <div className="mt-8">
            <FAQAccordion items={product.faqs} />
          </div>
        </div>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="section-pad bg-ink-25 dark:bg-ink-900/30">
          <div className="container-nexora">
            <SectionHeading eyebrow="Pairs well with" title="Related products" />
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section id="demo" className="section-pad bg-white dark:bg-ink-950">
        <div className="container-nexora">
          <div className="rounded-3xl bg-ink-950 px-6 py-14 sm:px-14 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-brand-gradient opacity-20" aria-hidden="true" />
            <div className="relative flex flex-col items-center gap-5">
              <h2 className="text-3xl text-white max-w-xl">Ready to deploy the {product.name}?</h2>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button to="/contact" size="lg" icon>Purchase — ${product.price}{product.priceUnit}</Button>
                <Button to="/contact" size="lg" variant="secondary" className="!bg-transparent !text-white !border-white/20 hover:!border-white/50">
                  Request a demo
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
