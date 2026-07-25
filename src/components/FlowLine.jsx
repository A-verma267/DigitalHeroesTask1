/**
 * FlowLine — Nexora's signature visual motif.
 * A connected input -> process -> output line, echoing the "automation pipeline"
 * that sits at the center of the product. Reused across the hero, section dividers,
 * and process diagrams so the brand has one consistent visual fingerprint.
 */
export default function FlowLine({ className = '', animate = true, orientation = 'horizontal' }) {
  const isVertical = orientation === 'vertical';
  return (
    <svg
      viewBox={isVertical ? '0 0 2 200' : '0 0 200 2'}
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <line
        x1={isVertical ? 1 : 0}
        y1={isVertical ? 0 : 1}
        x2={isVertical ? 1 : 200}
        y2={isVertical ? 200 : 1}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className={animate ? 'flow-line animate-dash' : 'flow-line'}
        style={{ strokeDashoffset: animate ? 200 : 0 }}
      />
    </svg>
  );
}

export function FlowNode({ children, active = false, className = '' }) {
  return (
    <div
      className={`relative flex h-14 w-14 items-center justify-center rounded-2xl border transition-colors ${
        active
          ? 'border-primary-400 bg-primary-500/10 text-primary-600 dark:text-accent-400'
          : 'border-ink-200 dark:border-ink-700 bg-white dark:bg-ink-900 text-ink-400'
      } ${className}`}
    >
      {active && (
        <span className="absolute inset-0 rounded-2xl animate-pulseGlow bg-primary-500/10" aria-hidden="true" />
      )}
      <span className="relative">{children}</span>
    </div>
  );
}
