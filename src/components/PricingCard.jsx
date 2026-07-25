import { Check } from 'lucide-react';
import Button from './Button.jsx';

export default function PricingCard({ plan, ctaTo = '/contact' }) {
  return (
    <div
      className={`relative flex flex-col rounded-2xl p-7 h-full ${
        plan.popular
          ? 'border-2 border-primary-500 bg-white dark:bg-ink-900 shadow-glow'
          : 'border border-ink-100 dark:border-ink-700 bg-white dark:bg-ink-900 shadow-soft'
      }`}
    >
      {plan.popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary-500 px-3 py-1 text-2xs font-mono uppercase tracking-widest text-white">
          Most Popular
        </span>
      )}
      <h3 className="font-display text-xl font-semibold">{plan.name}</h3>
      <p className="mt-2 text-sm text-ink-400 dark:text-ink-300 min-h-[40px]">{plan.forWhom}</p>

      <div className="mt-5 flex items-baseline gap-1">
        {plan.price ? (
          <>
            <span className="text-3xl font-display font-bold text-ink-900 dark:text-white">${plan.price.toLocaleString()}</span>
            <span className="text-sm text-ink-400">{plan.priceUnit}</span>
          </>
        ) : (
          <span className="text-2xl font-display font-bold text-ink-900 dark:text-white">Custom quote</span>
        )}
      </div>
      <p className="mt-1 text-xs font-mono uppercase tracking-widest text-ink-400">Timeline: {plan.timeline}</p>

      <ul className="mt-6 flex flex-col gap-3 flex-1">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm text-ink-600 dark:text-ink-200">
            <Check size={16} className="mt-0.5 shrink-0 text-primary-500" aria-hidden="true" />
            {f}
          </li>
        ))}
      </ul>

      <Button to={ctaTo} variant={plan.popular ? 'primary' : 'secondary'} className="mt-7 w-full">
        {plan.price ? 'Get started' : 'Contact sales'}
      </Button>
    </div>
  );
}
