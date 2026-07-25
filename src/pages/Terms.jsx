import SEO from '../components/SEO.jsx';

const sections = [
  { title: '1. Acceptance of Terms', body: 'By accessing or using Nexora Business Solutions\u2019 website or services, you agree to be bound by these Terms of Service.' },
  { title: '2. Services', body: 'Nexora provides website development, AI automation, and marketing services as scoped in individual service agreements or proposals.' },
  { title: '3. Payment Terms', body: 'One-time services are invoiced per project milestones. Ongoing services bill monthly in advance. Late payments may result in service suspension.' },
  { title: '4. Intellectual Property', body: 'Upon full payment, clients own the final deliverables (website code, content, campaign assets) created specifically for their project. Nexora retains rights to its underlying tools and methodologies.' },
  { title: '5. Service Level & Support', body: 'Support windows and response times vary by plan, as described in your service agreement.' },
  { title: '6. Limitation of Liability', body: 'Nexora\u2019s liability for any claim related to services is limited to the amount paid for the specific engagement in question.' },
  { title: '7. Termination', body: 'Either party may terminate ongoing service agreements with 30 days\u2019 written notice, subject to any minimum term specified in the agreement.' },
  { title: '8. Governing Law', body: 'These terms are governed by the laws of the State of California, without regard to conflict of law principles.' },
];

export default function Terms() {
  return (
    <>
      <SEO title="Terms of Service" description="Nexora Business Solutions terms of service governing use of our website and services." path="/terms" />
      <section className="section-pad">
        <div className="container-nexora max-w-3xl">
          <span className="eyebrow">Legal</span>
          <h1 className="mt-3 text-4xl">Terms of Service</h1>
          <p className="mt-3 text-sm text-ink-400">Last updated: January 15, 2026</p>
          <div className="mt-10 flex flex-col gap-8">
            {sections.map((s) => (
              <div key={s.title}>
                <h2 className="text-xl font-display font-semibold">{s.title}</h2>
                <p className="mt-2 text-sm text-ink-500 dark:text-ink-300 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
