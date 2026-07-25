import { SearchX } from 'lucide-react';
import Button from './Button.jsx';

export default function EmptyState({ title, description, actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-ink-200 dark:border-ink-700 py-16 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink-100 dark:bg-ink-800 text-ink-400">
        <SearchX size={22} aria-hidden="true" />
      </span>
      <div>
        <p className="font-display font-semibold text-ink-800 dark:text-white">{title}</p>
        {description && <p className="mt-1 text-sm text-ink-400 dark:text-ink-300">{description}</p>}
      </div>
      {actionLabel && (
        <Button variant="secondary" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
