import { useMemo, useState } from 'react';
import { Search, LayoutGrid, List, SlidersHorizontal } from 'lucide-react';
import SEO from '../components/SEO.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import ProductCard from '../components/ProductCard.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { CTA } from '../components/CTA.jsx';
import { products, productCategories } from '../data/products.js';

const sortOptions = [
  { id: 'rating', label: 'Highest rated' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'name', label: 'Name A–Z' },
];

export default function Products() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('rating');
  const [view, setView] = useState('grid');

  const filtered = useMemo(() => {
    let result = products.filter((p) => {
      const matchesQuery =
        !query ||
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.problem.toLowerCase().includes(query.toLowerCase());
      const matchesCategory = category === 'All' || p.category === category;
      return matchesQuery && matchesCategory;
    });

    switch (sort) {
      case 'price-asc':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result = [...result].sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        result = [...result].sort((a, b) => b.rating - a.rating);
    }
    return result;
  }, [query, category, sort]);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: products.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.name,
      url: `https://www.nexorabusiness.com/products/${p.slug}`,
    })),
  };

  return (
    <>
      <SEO
        title="AI Products — Six Agents Built for Support, Sales & Ops"
        description="Explore Nexora's six AI automation products: customer support, voice calling, lead generation, email automation, appointment booking, and CRM automation agents."
        path="/products"
        jsonLd={jsonLd}
      />

      <section className="pt-16 pb-8">
        <div className="container-nexora">
          <SectionHeading
            eyebrow="AI Products"
            title="Six agents. Every business bottleneck covered."
            description="Search, filter, and compare — then book a demo or get started in minutes."
          />
        </div>
      </section>

      <section className="sticky top-18 z-30 border-y border-ink-100 dark:border-ink-800 bg-white/90 dark:bg-ink-950/90 backdrop-blur">
        <div className="container-nexora flex flex-wrap items-center gap-3 py-4">
          <div className="relative flex-1 min-w-[220px]">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" aria-hidden="true" />
            <label htmlFor="product-search" className="sr-only">Search products</label>
            <input
              id="product-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products or problems (e.g. 'no-shows')"
              className="w-full rounded-full border border-ink-200 dark:border-ink-700 bg-ink-25 dark:bg-ink-900 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-primary-400"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto">
            <SlidersHorizontal size={14} className="text-ink-400 shrink-0" aria-hidden="true" />
            {productCategories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  category === c
                    ? 'bg-primary-500 text-white'
                    : 'bg-ink-100 dark:bg-ink-800 text-ink-500 dark:text-ink-300 hover:bg-ink-200 dark:hover:bg-ink-700'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <label htmlFor="sort" className="sr-only">Sort products</label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-full border border-ink-200 dark:border-ink-700 bg-ink-25 dark:bg-ink-900 px-3.5 py-2 text-xs font-medium outline-none focus:border-primary-400"
          >
            {sortOptions.map((o) => (
              <option key={o.id} value={o.id}>{o.label}</option>
            ))}
          </select>

          <div className="flex items-center gap-1 rounded-full border border-ink-200 dark:border-ink-700 p-1">
            <button
              type="button"
              onClick={() => setView('grid')}
              aria-pressed={view === 'grid'}
              aria-label="Grid view"
              className={`rounded-full p-1.5 ${view === 'grid' ? 'bg-primary-500 text-white' : 'text-ink-400'}`}
            >
              <LayoutGrid size={14} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setView('list')}
              aria-pressed={view === 'list'}
              aria-label="List view"
              className={`rounded-full p-1.5 ${view === 'list' ? 'bg-primary-500 text-white' : 'text-ink-400'}`}
            >
              <List size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section className="section-pad bg-ink-25 dark:bg-ink-900/30">
        <div className="container-nexora">
          <p className="mb-6 text-sm text-ink-400" aria-live="polite">
            {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
          </p>
          {filtered.length === 0 ? (
            <EmptyState
              title="No products match your search"
              description="Try a different keyword or clear your filters."
              actionLabel="Clear filters"
              onAction={() => { setQuery(''); setCategory('All'); }}
            />
          ) : view === 'grid' ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {filtered.map((p) => (
                <ProductCard key={p.slug} product={p} view="list" />
              ))}
            </div>
          )}
        </div>
      </section>

      <CTA
        eyebrow="Not sure which agent you need?"
        title="Book a 20-minute fit call"
        description="We'll walk through your workflow and recommend the right agent — no pressure, no sales script."
      />
    </>
  );
}
