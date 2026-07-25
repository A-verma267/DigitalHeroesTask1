import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import SEO from '../components/SEO.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import FAQAccordion from '../components/FAQAccordion.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { CTA } from '../components/CTA.jsx';
import { faqs, faqCategories } from '../data/faq.js';

export default function FAQ() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    return faqs.filter((f) => {
      const matchesCategory = category === 'All' || f.category === category;
      const matchesQuery =
        !query || f.q.toLowerCase().includes(query.toLowerCase()) || f.a.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  const popular = faqs.filter((f) => f.popular);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <SEO
        title="Frequently Asked Questions"
        description="Answers to common questions about Nexora's website development, AI automation, and marketing services."
        path="/faq"
        jsonLd={jsonLd}
      />

      <section className="pt-16 pb-10">
        <div className="container-nexora">
          <SectionHeading eyebrow="FAQ" title="Frequently asked questions" align="center" />
          <div className="mt-8 max-w-lg mx-auto relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" aria-hidden="true" />
            <label htmlFor="faq-search" className="sr-only">Search FAQs</label>
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions..."
              className="w-full rounded-full border border-ink-200 dark:border-ink-700 bg-ink-25 dark:bg-ink-900 py-3 pl-11 pr-4 text-sm outline-none focus:border-primary-400"
            />
          </div>
        </div>
      </section>

      {!query && category === 'All' && (
        <section className="pb-14">
          <div className="container-nexora max-w-3xl">
            <p className="text-2xs font-mono uppercase tracking-widest text-ink-400 mb-4">Popular questions</p>
            <FAQAccordion items={popular} />
          </div>
        </section>
      )}

      <section className="section-pad bg-ink-25 dark:bg-ink-900/30">
        <div className="container-nexora max-w-3xl">
          <div className="flex flex-wrap gap-2 mb-8">
            {['All', ...faqCategories].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  category === c ? 'bg-primary-500 text-white' : 'bg-white dark:bg-ink-800 text-ink-500 dark:text-ink-300 border border-ink-200 dark:border-ink-700'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              title="No matching questions"
              description="Try a different search term, or reach out directly."
              actionLabel="Clear search"
              onAction={() => { setQuery(''); setCategory('All'); }}
            />
          ) : (
            <div className="rounded-2xl border border-ink-100 dark:border-ink-700 bg-white dark:bg-ink-900 px-6">
              <FAQAccordion items={filtered} allowMultiple />
            </div>
          )}
        </div>
      </section>

      <CTA
        eyebrow="Still have questions?"
        title="Talk to a real person"
        description="No chatbot loop — a member of our team responds to every message within one business day."
      />
    </>
  );
}
