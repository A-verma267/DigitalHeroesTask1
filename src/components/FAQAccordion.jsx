import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export function FAQItem({ q, a, isOpen, onToggle, id }) {
  return (
    <div className="border-b border-ink-100 dark:border-ink-700">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`faq-panel-${id}`}
          id={`faq-header-${id}`}
          className="flex w-full items-center justify-between gap-4 py-5 text-left"
        >
          <span className="text-base font-medium text-ink-800 dark:text-white">{q}</span>
          <ChevronDown
            size={18}
            className={`shrink-0 text-ink-400 transition-transform duration-200 ${isOpen ? 'rotate-180 text-primary-500' : ''}`}
            aria-hidden="true"
          />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-panel-${id}`}
            role="region"
            aria-labelledby={`faq-header-${id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-ink-400 dark:text-ink-300 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQAccordion({ items, allowMultiple = false }) {
  const [openIds, setOpenIds] = useState(() => new Set());

  const toggle = (id) => {
    setOpenIds((prev) => {
      const next = allowMultiple ? new Set(prev) : new Set();
      if (prev.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div>
      {items.map((item, i) => (
        <FAQItem key={item.q} id={i} q={item.q} a={item.a} isOpen={openIds.has(i)} onToggle={() => toggle(i)} />
      ))}
    </div>
  );
}
