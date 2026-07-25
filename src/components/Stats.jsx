import { useEffect, useRef, useState } from 'react';
import { useInView, motion } from 'framer-motion';
import { stats } from '../data/stats.js';

function Counter({ value, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame;
    const duration = 1200;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-display text-4xl sm:text-5xl font-bold text-ink-900 dark:text-white">
      {display}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="section-pad bg-white dark:bg-ink-950">
      <div className="container-nexora">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex flex-col items-center text-center gap-1 sm:items-start sm:text-left"
            >
              <Counter value={stat.value} suffix={stat.suffix} />
              <span className="text-sm text-ink-400 dark:text-ink-300">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
