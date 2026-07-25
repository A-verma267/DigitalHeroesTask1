import SEO from '../components/SEO.jsx';
import Hero from '../components/Hero.jsx';
import TrustedLogos from '../components/TrustedLogos.jsx';
import Stats from '../components/Stats.jsx';
import BusinessProblems from '../components/BusinessProblems.jsx';
import ServicesOverview from '../components/ServicesOverview.jsx';
import WhyChooseUs from '../components/WhyChooseUs.jsx';
import ProcessFlow from '../components/ProcessFlow.jsx';
import { FeaturedProducts, CaseStudiesPreview } from '../components/FeaturedSections.jsx';
import { TestimonialsPreview, VideoTestimonial, PricingPreview, FAQPreview } from '../components/HomeExtras.jsx';
import { CTA, Newsletter } from '../components/CTA.jsx';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Nexora Business Solutions',
  url: 'https://www.nexorabusiness.com',
  description: 'Helping businesses grow through websites, AI automation & AI agents, and digital marketing.',
  sameAs: [
    'https://www.linkedin.com/company/nexora-business-solutions',
    'https://twitter.com/nexorabiz',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: 'hello@nexorabusiness.com',
  },
};

export default function Home() {
  return (
    <>
      <SEO
        title="Nexora Business Solutions — Websites, AI Automation & Marketing"
        description="Nexora Business Solutions helps businesses grow through professional website development, AI automation & AI agents, and full-funnel digital marketing."
        path="/"
        jsonLd={jsonLd}
      />
      <Hero />
      <TrustedLogos />
      <Stats />
      <BusinessProblems />
      <ServicesOverview />
      <WhyChooseUs />
      <ProcessFlow />
      <FeaturedProducts />
      <PricingPreview />
      <TestimonialsPreview />
      <VideoTestimonial />
      <CaseStudiesPreview />
      <FAQPreview />
      <Newsletter />
      <CTA />
    </>
  );
}
