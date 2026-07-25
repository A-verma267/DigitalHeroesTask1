const logos = ['Loomcraft', 'Bridgeline', 'Fernwell', 'Northstar', 'Hearth & Co.', 'Rivera & Partners'];

export default function TrustedLogos() {
  return (
    <section className="border-y border-ink-100 dark:border-ink-800 bg-ink-25 dark:bg-ink-900/40 py-10">
      <div className="container-nexora">
        <p className="text-center text-2xs font-mono uppercase tracking-widest text-ink-400 mb-7">
          Trusted by growing businesses across 14 industries
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-5">
          {logos.map((name) => (
            <span
              key={name}
              className="font-display text-lg font-semibold text-ink-300 dark:text-ink-600 grayscale opacity-80 hover:opacity-100 hover:text-ink-500 transition-all"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
