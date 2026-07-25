import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowUpRight, Clock } from 'lucide-react';
import SEO from '../components/SEO.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { Newsletter } from '../components/CTA.jsx';
import { blogPosts, blogCategories } from '../data/blogs.js';

export default function Blog() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    return blogPosts.filter((p) => {
      const matchesCategory = category === 'All' || p.category === category;
      const matchesQuery = !query || p.title.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  const featured = blogPosts.find((p) => p.featured);

  return (
    <>
      <SEO
        title="Blog — Insights on Websites, AI Automation & Marketing"
        description="Practical, no-fluff articles on website conversion, AI automation, and digital marketing from the Nexora team."
        path="/blog"
      />

      <section className="pt-16 pb-10">
        <div className="container-nexora">
          <SectionHeading eyebrow="Blog" title="Practical notes on growth, automation & the web" align="center" />
        </div>
      </section>

      {featured && (
        <section className="pb-14">
          <div className="container-nexora">
            <a href={`/blog/${featured.slug}`} className="group grid gap-6 lg:grid-cols-[1fr,1fr] items-center rounded-3xl border border-ink-100 dark:border-ink-700 bg-white dark:bg-ink-900 p-6 sm:p-10 shadow-soft hover:shadow-lift transition-shadow">
              <div className="aspect-video rounded-2xl bg-brand-gradient opacity-90" aria-hidden="true" />
              <div>
                <span className="eyebrow">{featured.category} · Featured</span>
                <h2 className="mt-3 text-2xl sm:text-3xl leading-tight group-hover:text-primary-600 dark:group-hover:text-accent-400 transition-colors">
                  {featured.title}
                </h2>
                <p className="mt-3 text-sm text-ink-400 dark:text-ink-300">{featured.excerpt}</p>
                <div className="mt-4 flex items-center gap-3 text-xs text-ink-400">
                  <span>{new Date(featured.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  <span className="flex items-center gap-1"><Clock size={12} aria-hidden="true" /> {featured.readTime}</span>
                </div>
              </div>
            </a>
          </div>
        </section>
      )}

      <section className="pb-8">
        <div className="container-nexora flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" aria-hidden="true" />
            <label htmlFor="blog-search" className="sr-only">Search articles</label>
            <input
              id="blog-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles"
              className="w-full rounded-full border border-ink-200 dark:border-ink-700 bg-ink-25 dark:bg-ink-900 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-primary-400"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {blogCategories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  category === c ? 'bg-primary-500 text-white' : 'bg-ink-100 dark:bg-ink-800 text-ink-500 dark:text-ink-300'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="container-nexora">
          {filtered.length === 0 ? (
            <EmptyState title="No articles found" description="Try a different search or category." />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((post, i) => (
                <motion.a
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: (i % 3) * 0.06 }}
                  className="group flex flex-col rounded-2xl border border-ink-100 dark:border-ink-700 bg-white dark:bg-ink-900 overflow-hidden shadow-soft hover:shadow-lift hover:-translate-y-1 transition-all"
                >
                  <div className="aspect-[16/9] bg-gradient-to-br from-primary-500/20 via-indigo-500/20 to-accent-500/20" aria-hidden="true" />
                  <div className="flex flex-1 flex-col p-5">
                    <span className="eyebrow">{post.category}</span>
                    <h3 className="mt-2 font-display font-semibold leading-snug group-hover:text-primary-600 dark:group-hover:text-accent-400 transition-colors">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-400 dark:text-ink-300 flex-1">{post.excerpt}</p>
                    <div className="mt-4 flex items-center justify-between text-xs text-ink-400">
                      <span>{post.readTime}</span>
                      <ArrowUpRight size={14} className="group-hover:text-primary-500 transition-colors" aria-hidden="true" />
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          )}
        </div>
      </section>

      <Newsletter />
    </>
  );
}
