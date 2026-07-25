import { Star, PlayCircle, Quote } from 'lucide-react';

export default function TestimonialCard({ testimonial }) {
  return (
    <div className="flex flex-col rounded-2xl border border-ink-100 dark:border-ink-700 bg-white dark:bg-ink-900 p-6 shadow-soft h-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-0.5" aria-label={`${testimonial.rating} out of 5 stars`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={14}
              className={i < Math.round(testimonial.rating) ? 'fill-amber-400 text-amber-400' : 'text-ink-200 dark:text-ink-700'}
              aria-hidden="true"
            />
          ))}
        </div>
        {testimonial.hasVideo && (
          <span className="inline-flex items-center gap-1 text-2xs font-mono uppercase tracking-widest text-primary-600 dark:text-accent-400">
            <PlayCircle size={14} aria-hidden="true" /> Video
          </span>
        )}
      </div>

      <Quote size={22} className="mt-4 text-primary-200 dark:text-primary-800" aria-hidden="true" />
      <p className="mt-2 flex-1 text-sm text-ink-700 dark:text-ink-100 leading-relaxed">{testimonial.quote}</p>

      <div className="mt-6 flex items-center justify-between border-t border-ink-100 dark:border-ink-700 pt-4">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-500/10 text-xs font-semibold text-primary-600 dark:text-accent-400">
            {testimonial.name.split(' ').map((n) => n[0]).join('')}
          </span>
          <div>
            <p className="text-sm font-semibold text-ink-800 dark:text-white">{testimonial.name}</p>
            <p className="text-xs text-ink-400">{testimonial.role}, {testimonial.company}</p>
          </div>
        </div>
        {testimonial.metric && (
          <div className="text-right">
            <p className="text-sm font-display font-bold text-primary-600 dark:text-accent-400">{testimonial.metric.value}</p>
            <p className="text-2xs text-ink-400">{testimonial.metric.label}</p>
          </div>
        )}
      </div>
    </div>
  );
}
