import { motion } from 'framer-motion';
import { Globe2, Target, Eye, Sparkles } from 'lucide-react';
import SEO from '../components/SEO.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { CTA } from '../components/CTA.jsx';
import { team, timeline, values } from '../data/team.js';
import Stats from '../components/Stats.jsx';

export default function About() {
  return (
    <>
      <SEO
        title="About Nexora Business Solutions"
        description="Nexora Business Solutions is a team of engineers, designers, and marketers helping businesses grow through websites, AI automation, and marketing."
        path="/about"
      />

      <section className="pt-16 pb-4">
        <div className="container-nexora">
          <SectionHeading
            eyebrow="About Nexora"
            title="We build the systems businesses actually run on"
            description="Founded by engineers and marketers who got tired of watching good businesses lose to bad websites and slow follow-up."
            align="center"
          />
        </div>
      </section>

      <section className="section-pad">
        <div className="container-nexora grid gap-6 sm:grid-cols-3">
          {[
            { icon: Target, title: 'Mission', text: 'Give growing businesses the same technology advantages as companies ten times their size.' },
            { icon: Eye, title: 'Vision', text: 'A world where no good business loses customers to a bad website or a missed call.' },
            { icon: Sparkles, title: 'Story', text: 'Started in 2019 building websites for local businesses; expanded into automation as clients asked for more.' },
          ].map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45 }}
              className="card-surface p-7"
            >
              <item.icon size={22} className="text-primary-500" aria-hidden="true" />
              <h3 className="mt-4 font-display font-semibold text-lg">{item.title}</h3>
              <p className="mt-2 text-sm text-ink-400 dark:text-ink-300 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-ink-25 dark:bg-ink-900/30">
        <div className="container-nexora">
          <SectionHeading eyebrow="What we believe" title="Values that shape how we work" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {values.map((v) => (
              <div key={v.title} className="card-surface p-6">
                <h3 className="font-display font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm text-ink-400 dark:text-ink-300">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-nexora">
          <SectionHeading eyebrow="Timeline" title="How we got here" />
          <div className="mt-12 flex flex-col gap-8 sm:gap-0 sm:relative">
            <div className="hidden sm:block absolute left-[52px] top-2 bottom-2 w-px bg-ink-200 dark:bg-ink-700" aria-hidden="true" />
            {timeline.map((t) => (
              <motion.div
                key={t.year}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4 }}
                className="flex gap-6 sm:py-5"
              >
                <span className="relative z-10 shrink-0 w-24 font-mono text-sm font-semibold text-primary-600 dark:text-accent-400">{t.year}</span>
                <div>
                  <h3 className="font-display font-semibold">{t.title}</h3>
                  <p className="mt-1 text-sm text-ink-400 dark:text-ink-300">{t.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Stats />

      <section className="section-pad bg-ink-25 dark:bg-ink-900/30">
        <div className="container-nexora">
          <SectionHeading eyebrow="Leadership" title="The team behind Nexora" align="center" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <div key={member.name} className="card-surface p-6 flex flex-col items-center text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-500/10 text-lg font-display font-bold text-primary-600 dark:text-accent-400">
                  {member.initials}
                </span>
                <h3 className="mt-4 font-display font-semibold">{member.name}</h3>
                <p className="text-sm text-primary-600 dark:text-accent-400">{member.role}</p>
                <p className="mt-2 text-sm text-ink-400 dark:text-ink-300">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-nexora flex flex-col items-center text-center gap-3">
          <Globe2 size={24} className="text-primary-500" aria-hidden="true" />
          <h2 className="text-2xl font-display font-semibold">Global reach, local attention</h2>
          <p className="max-w-lg text-sm text-ink-400 dark:text-ink-300">
            We work with businesses across North America, Europe, and Asia-Pacific — every client gets a direct line to the people building their project.
          </p>
        </div>
      </section>

      <CTA />
    </>
  );
}
