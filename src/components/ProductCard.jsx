import { Link } from 'react-router-dom';
import { Star, ArrowUpRight, MessageCircle, Phone, Target, Mail, CalendarCheck, Workflow } from 'lucide-react';

const icons = { MessageCircle, Phone, Target, Mail, CalendarCheck, Workflow };

export default function ProductCard({ product, view = 'grid' }) {
  const Icon = icons[product.icon];

  if (view === 'list') {
    return (
      <Link
        to={`/products/${product.slug}`}
        className="group flex items-center gap-5 rounded-2xl border border-ink-100 dark:border-ink-700 bg-white dark:bg-ink-900 p-5 shadow-soft hover:shadow-lift hover:-translate-y-0.5 transition-all"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-500/10 text-primary-600 dark:text-accent-400">
          {Icon && <Icon size={22} aria-hidden="true" />}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-display font-semibold text-base truncate">{product.name}</h3>
            {product.badge && (
              <span className="shrink-0 rounded-full bg-accent-500/10 px-2 py-0.5 text-2xs font-semibold text-accent-600 dark:text-accent-400">
                {product.badge}
              </span>
            )}
          </div>
          <p className="text-sm text-ink-400 dark:text-ink-300 truncate">{product.problem}</p>
        </div>
        <div className="hidden sm:flex items-center gap-1 text-sm text-ink-500 shrink-0">
          <Star size={14} className="fill-amber-400 text-amber-400" aria-hidden="true" />
          {product.rating}
        </div>
        <div className="text-right shrink-0">
          <p className="font-display font-semibold">${product.price}<span className="text-xs text-ink-400">{product.priceUnit}</span></p>
        </div>
        <ArrowUpRight size={18} className="shrink-0 text-ink-300 group-hover:text-primary-500 transition-colors" aria-hidden="true" />
      </Link>
    );
  }

  return (
    <Link
      to={`/products/${product.slug}`}
      className="group relative flex flex-col rounded-2xl border border-ink-100 dark:border-ink-700 bg-white dark:bg-ink-900 p-6 shadow-soft hover:shadow-lift hover:-translate-y-1 transition-all overflow-hidden"
    >
      {product.badge && (
        <span className="absolute right-4 top-4 rounded-full bg-accent-500/10 px-2.5 py-1 text-2xs font-semibold text-accent-600 dark:text-accent-400">
          {product.badge}
        </span>
      )}
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500/10 text-primary-600 dark:text-accent-400">
        {Icon && <Icon size={20} aria-hidden="true" />}
      </span>
      <h3 className="mt-4 font-display font-semibold text-lg">{product.name}</h3>
      <p className="mt-1.5 text-sm text-ink-400 dark:text-ink-300 line-clamp-2">{product.problem}</p>

      <div className="mt-4 flex items-center gap-1 text-sm text-ink-500 dark:text-ink-300">
        <Star size={14} className="fill-amber-400 text-amber-400" aria-hidden="true" />
        <span className="font-medium text-ink-700 dark:text-ink-100">{product.rating}</span>
        <span className="text-ink-400">({product.reviewCount})</span>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-ink-100 dark:border-ink-700 pt-4">
        <p className="font-display font-semibold">
          ${product.price}
          <span className="text-xs font-normal text-ink-400">{product.priceUnit}</span>
        </p>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 dark:text-accent-400 group-hover:gap-1.5 transition-all">
          Details <ArrowUpRight size={14} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
