import { MapPin, Clock, Heart, Laptop, TrendingUp, Users } from 'lucide-react';
import SEO from '../components/SEO.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import Button from '../components/Button.jsx';
import { CTA } from '../components/CTA.jsx';

const positions = [
  { title: 'Senior Frontend Engineer', team: 'Engineering', location: 'Remote (US/EU)', type: 'Full-time' },
  { title: 'AI Automation Engineer', team: 'AI Products', location: 'Remote (Global)', type: 'Full-time' },
  { title: 'Performance Marketing Manager', team: 'Marketing', location: 'San Francisco, CA', type: 'Full-time' },
  { title: 'Product Designer', team: 'Design', location: 'Remote (US/EU)', type: 'Full-time' },
  { title: 'Client Success Manager', team: 'Client Success', location: 'Remote (Global)', type: 'Full-time' },
];

const benefits = [
  { icon: Heart, title: 'Health coverage', description: 'Full medical, dental, and vision for you and dependents.' },
  { icon: Laptop, title: 'Remote-first', description: 'Work from anywhere, with quarterly team offsites.' },
  { icon: TrendingUp, title: 'Growth budget', description: '$1,500/year for courses, conferences, or certifications.' },
  { icon: Users, title: 'Small teams', description: 'Direct ownership — no layers of approval between idea and ship.' },
];

const hiringSteps = [
  { title: 'Application review', description: 'We read every application — expect a response within a week either way.' },
  { title: 'Intro call', description: '30 minutes with the hiring manager to talk through your background and the role.' },
  { title: 'Skills exercise', description: 'A short, paid exercise reflecting real work — never unpaid speculative work.' },
  { title: 'Team interviews', description: 'Meet 2–3 future teammates across a half day, remote or in person.' },
];

export default function Careers() {
  return (
    <>
      <SEO
        title="Careers at Nexora Business Solutions"
        description="Open positions at Nexora Business Solutions across engineering, AI products, marketing, design, and client success."
        path="/careers"
      />

      <section className="pt-16 pb-4">
        <div className="container-nexora">
          <SectionHeading
            eyebrow="Careers"
            title="Build the systems businesses run on"
            description="Small teams, real ownership, and clients who actually use what you ship."
            align="center"
          />
        </div>
      </section>

      <section className="section-pad">
        <div className="container-nexora">
          <SectionHeading eyebrow="Benefits" title="What you get" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => (
              <div key={b.title} className="card-surface p-6 text-center flex flex-col items-center">
                <b.icon size={22} className="text-primary-500" aria-hidden="true" />
                <h3 className="mt-3 font-display font-semibold">{b.title}</h3>
                <p className="mt-1.5 text-sm text-ink-400 dark:text-ink-300">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-ink-25 dark:bg-ink-900/30">
        <div className="container-nexora">
          <SectionHeading eyebrow="Open positions" title="Roles we're hiring for" />
          <div className="mt-10 flex flex-col gap-3">
            {positions.map((p) => (
              <div key={p.title} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-ink-100 dark:border-ink-700 bg-white dark:bg-ink-900 p-5">
                <div>
                  <h3 className="font-display font-semibold">{p.title}</h3>
                  <p className="text-xs text-ink-400 mt-1">{p.team}</p>
                </div>
                <div className="flex items-center gap-4 text-xs text-ink-400">
                  <span className="flex items-center gap-1"><MapPin size={12} aria-hidden="true" /> {p.location}</span>
                  <span className="flex items-center gap-1"><Clock size={12} aria-hidden="true" /> {p.type}</span>
                </div>
                <Button to="/contact" size="sm" variant="secondary">Apply</Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-nexora">
          <SectionHeading eyebrow="Hiring process" title="What to expect" />
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {hiringSteps.map((s, i) => (
              <div key={s.title}>
                <span className="font-mono text-sm font-semibold text-primary-600 dark:text-accent-400">0{i + 1}</span>
                <h3 className="mt-2 font-display font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-sm text-ink-400 dark:text-ink-300">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA
        eyebrow="Don't see your role?"
        title="We're always open to meeting good people"
        description="Send us your background and what you'd want to work on — we'll reach out if there's a fit."
      />
    </>
  );
}
