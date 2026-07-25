import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutTemplate, Bot, TrendingUp, ChevronRight } from 'lucide-react';
import SEO from '../components/SEO.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import PricingCard from '../components/PricingCard.jsx';
import FAQAccordion from '../components/FAQAccordion.jsx';
import { CTA } from '../components/CTA.jsx';
import { getServiceBySlug } from '../data/services.js';

const icons = { LayoutTemplate, Bot, TrendingUp };

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) return <Navigate to="/services" replace />;

  const Icon = icons[service.icon];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: service.name,
    provider: { '@type': 'Organization', name: 'Nexora Business Solutions' },
    description: service.description,
    offers: service.packages.map((p) => ({
      '@type': 'Offer',
      name: p.name,
      price: p.price ?? undefined,
      priceCurrency: 'USD',
    })),
  };

  return (
    <>
      <SEO
        title={`${service.name} — Nexora Business Solutions`}
        description={service.description}
        path={`/services/${service.slug}`}
        jsonLd={jsonLd}
      />

      <nav aria-label="Breadcrumb" className="container-nexora pt-8">
        <ol className="flex items-center gap-1.5 text-xs text-ink-400">
          <li><Link to="/" className="hover:text-primary-600">Home</Link></li>
          <ChevronRight size={12} aria-hidden="true" />
          <li><Link to="/services" className="hover:text-primary-600">Services</Link></li>
          <ChevronRight size={12} aria-hidden="true" />
          <li className="text-ink-600 dark:text-ink-200" aria-current="page">{service.shortName}</li>
        </ol>
      </nav>

      <section className="pt-10 pb-16">
        <div className="container-nexora">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-2xl">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500/10 text-primary-600 dark:text-accent-400">
              <Icon size={22} aria-hidden="true" />
            </span>
            <h1 className="mt-5 text-4xl sm:text-5xl">{service.name}</h1>
            <p className="mt-4 text-lg text-ink-400 dark:text-ink-300">{service.tagline}</p>
            <p className="mt-4 text-sm text-ink-500 dark:text-ink-300 leading-relaxed">{service.description}</p>
          </motion.div>
        </div>
      </section>

      <section className="section-pad bg-ink-25 dark:bg-ink-900/30">
        <div className="container-nexora">
          <SectionHeading eyebrow="Packages" title="Choose the plan that matches where you are" />
          <div className="mt-12 grid gap-6 lg:grid-cols-3 items-stretch">
            {service.packages.map((plan) => (
              <PricingCard key={plan.id} plan={plan} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white dark:bg-ink-950">
        <div className="container-nexora">
          <SectionHeading eyebrow="Compare plans" title="What's included at each tier" />
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <caption className="sr-only">Comparison of {service.name} packages</caption>
              <thead>
                <tr className="border-b border-ink-100 dark:border-ink-700">
                  <th scope="col" className="py-3 text-left font-medium text-ink-400">Deliverable</th>
                  {service.packages.map((p) => (
                    <th key={p.id} scope="col" className="py-3 text-left font-semibold text-ink-800 dark:text-white">
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {['Timeline', 'Starting price'].map((row) => (
                  <tr key={row} className="border-b border-ink-100 dark:border-ink-800">
                    <th scope="row" className="py-3 text-left font-normal text-ink-500 dark:text-ink-300">{row}</th>
                    {service.packages.map((p) => (
                      <td key={p.id} className="py-3 text-ink-700 dark:text-ink-200">
                        {row === 'Timeline' ? p.timeline : p.price ? `$${p.price.toLocaleString()}${p.priceUnit}` : 'Custom'}
                      </td>
                    ))}
                  </tr>
                ))}
                {service.packages[2].deliverables.map((d) => (
                  <tr key={d} className="border-b border-ink-100 dark:border-ink-800">
                    <th scope="row" className="py-3 text-left font-normal text-ink-500 dark:text-ink-300">{d}</th>
                    {service.packages.map((p) => (
                      <td key={p.id} className="py-3">
                        {p.deliverables.includes(d) ? (
                          <span className="text-primary-500">●</span>
                        ) : (
                          <span className="text-ink-200 dark:text-ink-700">—</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-pad bg-ink-25 dark:bg-ink-900/30">
        <div className="container-nexora max-w-3xl">
          <SectionHeading eyebrow="FAQ" title={`Questions about ${service.shortName}`} />
          <div className="mt-8">
            <FAQAccordion items={service.faqs} />
          </div>
        </div>
      </section>

      <CTA
        title={`Ready to get started with ${service.shortName}?`}
        description="We'll scope your project and send a proposal within 48 hours."
      />
    </>
  );
}
