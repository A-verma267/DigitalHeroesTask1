import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Clock, Phone, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import FAQAccordion from '../components/FAQAccordion.jsx';
import Button from '../components/Button.jsx';
import { services } from '../data/services.js';

const budgetOptions = ['Under $1,000', '$1,000–$5,000', '$5,000–$20,000', '$20,000+'];

const contactFaqs = [
  { q: 'How fast will I hear back?', a: 'Every inquiry gets a response within one business day, and a full proposal within 48 hours.' },
  { q: 'Do you offer free consultations?', a: 'Yes — the first call is always free, with no obligation to move forward.' },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: '', email: '', company: '', phone: '', budget: '', service: '', message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) next.email = 'Please enter your email.';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Please enter a valid email address.';
    if (!form.message.trim()) next.message = 'Please tell us a bit about your project.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    mainEntity: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: 'hello@nexorabusiness.com',
      areaServed: 'Global',
    },
  };

  return (
    <>
      <SEO
        title="Contact Nexora Business Solutions"
        description="Get in touch with Nexora Business Solutions for a free proposal on website development, AI automation, or marketing services."
        path="/contact"
        jsonLd={jsonLd}
      />

      <section className="pt-16 pb-4">
        <div className="container-nexora">
          <SectionHeading
            eyebrow="Contact"
            title="Tell us where you're stuck"
            description="A real person reads every message — no ticket queue, no chatbot loop."
            align="center"
          />
        </div>
      </section>

      <section className="section-pad">
        <div className="container-nexora grid gap-10 lg:grid-cols-[1.2fr,0.8fr]">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            {submitted ? (
              <div className="card-surface flex flex-col items-center gap-4 p-10 text-center">
                <CheckCircle2 size={40} className="text-primary-500" aria-hidden="true" />
                <h2 className="font-display text-xl font-semibold">Message sent</h2>
                <p className="text-sm text-ink-400 dark:text-ink-300 max-w-sm">
                  Thanks, {form.name.split(' ')[0]}. We'll reply to {form.email} within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="card-surface flex flex-col gap-5 p-7">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full name" htmlFor="name" error={errors.name} required>
                    <input id="name" type="text" value={form.name} onChange={update('name')} required
                      aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined}
                      className="input-field" />
                  </Field>
                  <Field label="Work email" htmlFor="email" error={errors.email} required>
                    <input id="email" type="email" value={form.email} onChange={update('email')} required
                      aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined}
                      className="input-field" />
                  </Field>
                  <Field label="Company" htmlFor="company">
                    <input id="company" type="text" value={form.company} onChange={update('company')} className="input-field" />
                  </Field>
                  <Field label="Phone" htmlFor="phone">
                    <input id="phone" type="tel" value={form.phone} onChange={update('phone')} className="input-field" />
                  </Field>
                  <Field label="Budget range" htmlFor="budget">
                    <select id="budget" value={form.budget} onChange={update('budget')} className="input-field">
                      <option value="">Select a range</option>
                      {budgetOptions.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </Field>
                  <Field label="Service interested in" htmlFor="service">
                    <select id="service" value={form.service} onChange={update('service')} className="input-field">
                      <option value="">Select a service</option>
                      {services.map((s) => <option key={s.slug} value={s.slug}>{s.shortName}</option>)}
                    </select>
                  </Field>
                </div>
                <Field label="Tell us about your project" htmlFor="message" error={errors.message} required>
                  <textarea id="message" rows={5} value={form.message} onChange={update('message')} required
                    aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined}
                    className="input-field resize-none" />
                </Field>
                <Button type="submit" size="lg" className="self-start" icon>Send message</Button>
              </form>
            )}
          </motion.div>

          <div className="flex flex-col gap-6">
            <div className="card-surface p-6">
              <h3 className="font-display font-semibold mb-4">Office details</h3>
              <ul className="flex flex-col gap-4 text-sm text-ink-500 dark:text-ink-300">
                <li className="flex items-start gap-3"><Mail size={16} className="mt-0.5 text-primary-500" aria-hidden="true" /> hello@nexorabusiness.com</li>
                <li className="flex items-start gap-3"><Phone size={16} className="mt-0.5 text-primary-500" aria-hidden="true" /> +1 (415) 555-0182</li>
                <li className="flex items-start gap-3"><MapPin size={16} className="mt-0.5 text-primary-500" aria-hidden="true" /> 500 Growth Ave, Suite 300, San Francisco, CA</li>
                <li className="flex items-start gap-3"><Clock size={16} className="mt-0.5 text-primary-500" aria-hidden="true" /> Mon–Fri, 9am–6pm PT</li>
              </ul>
            </div>
            <div className="aspect-video rounded-2xl bg-ink-100 dark:bg-ink-800 flex items-center justify-center text-sm text-ink-400" role="img" aria-label="Map placeholder showing Nexora office location">
              Map placeholder
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-ink-25 dark:bg-ink-900/30">
        <div className="container-nexora max-w-2xl">
          <SectionHeading eyebrow="FAQ" title="Before you reach out" />
          <div className="mt-8">
            <FAQAccordion items={contactFaqs} />
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, htmlFor, error, required, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium text-ink-700 dark:text-ink-200">
        {label} {required && <span className="text-primary-500">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} role="alert" className="text-xs text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
