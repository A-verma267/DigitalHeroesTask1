import { useState } from 'react';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="relative bg-ink-950 text-white text-sm">
      <div className="container-nexora flex items-center justify-center gap-2 py-2.5 pr-8 text-center">
        <span className="font-mono text-2xs uppercase tracking-widest text-accent-400">New</span>
        <p>
          CRM Automation Agent is now live —{' '}
          <Link to="/products/crm-automation-agent" className="underline underline-offset-2 hover:text-accent-400">
            see how it works
          </Link>
        </p>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink-300 hover:text-white hover:bg-white/10"
      >
        <X size={14} aria-hidden="true" />
      </button>
    </div>
  );
}
