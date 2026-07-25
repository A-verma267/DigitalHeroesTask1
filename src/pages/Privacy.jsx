import SEO from '../components/SEO.jsx';

const sections = [
  {
    title: '1. Information We Collect',
    body: 'We collect information you provide directly (name, email, company, phone, project details) through contact forms, as well as usage data collected automatically through analytics tools (pages visited, referral source, device type).',
  },
  {
    title: '2. How We Use Information',
    body: 'We use collected information to respond to inquiries, deliver contracted services, improve our website and products, and send marketing communications you can opt out of at any time.',
  },
  {
    title: '3. Information Sharing',
    body: 'We do not sell personal information. We share data only with service providers who help us operate our business (hosting, analytics, email delivery) under confidentiality obligations.',
  },
  {
    title: '4. Data Security',
    body: 'We use industry-standard security measures including SSL encryption, access controls, and regular security reviews to protect information from unauthorized access.',
  },
  {
    title: '5. Your Rights',
    body: 'You may request access to, correction of, or deletion of your personal information at any time by contacting privacy@nexorabusiness.com.',
  },
  {
    title: '6. Cookies',
    body: 'We use cookies for analytics and to remember your theme preference. You can control cookie behavior through your browser settings or our cookie banner.',
  },
  {
    title: '7. Changes to This Policy',
    body: 'We may update this policy periodically. Material changes will be communicated via a notice on this page.',
  },
];

export default function Privacy() {
  return (
    <>
      <SEO title="Privacy Policy" description="Nexora Business Solutions privacy policy — how we collect, use, and protect your information." path="/privacy" />
      <section className="section-pad">
        <div className="container-nexora max-w-3xl">
          <span className="eyebrow">Legal</span>
          <h1 className="mt-3 text-4xl">Privacy Policy</h1>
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
