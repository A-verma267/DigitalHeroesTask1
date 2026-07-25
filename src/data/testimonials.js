export const testimonials = [
  {
    id: 't1',
    name: 'Priya Nathan',
    role: 'Founder',
    company: 'Loomcraft Studio',
    industry: 'E-commerce',
    quote:
      'Our new site paid for itself in the first month. The booking system alone cut our admin time in half.',
    rating: 5,
    hasVideo: true,
    metric: { label: 'Conversion rate', value: '+64%' },
  },
  {
    id: 't2',
    name: 'Marcus Webb',
    role: 'VP of Sales',
    company: 'Bridgeline Logistics',
    industry: 'Logistics',
    quote:
      'The lead generation agent changed how our sales team spends its day. We stopped chasing bad leads entirely.',
    rating: 5,
    hasVideo: false,
    metric: { label: 'Qualified pipeline', value: '+31%' },
  },
  {
    id: 't3',
    name: 'Aisha Rahman',
    role: 'Operations Director',
    company: 'Fernwell Clinics',
    industry: 'Healthcare',
    quote:
      'Patients book appointments at 11pm now and nobody on our team has to touch a calendar. It just works.',
    rating: 5,
    hasVideo: true,
    metric: { label: 'No-shows', value: '-38%' },
  },
  {
    id: 't4',
    name: 'Daniel Osei',
    role: 'CEO',
    company: 'Northstar Realty Group',
    industry: 'Real Estate',
    quote:
      'The voice agent books more showings in a week than my last two assistants combined, and it never has an off day.',
    rating: 4.9,
    hasVideo: false,
    metric: { label: 'Booked calls', value: '+37%' },
  },
  {
    id: 't5',
    name: 'Elena Voss',
    role: 'Marketing Lead',
    company: 'Hearth & Co.',
    industry: 'Retail',
    quote:
      'Nexora\u2019s reporting is the first marketing dashboard I\u2019ve actually trusted. No vanity metrics, just numbers that matter.',
    rating: 5,
    hasVideo: false,
    metric: { label: 'Cost per lead', value: '-42%' },
  },
  {
    id: 't6',
    name: 'Tomás Rivera',
    role: 'Founder',
    company: 'Rivera & Partners',
    industry: 'Professional Services',
    quote:
      'We went from a static brochure site to a real growth engine in under six weeks.',
    rating: 4.8,
    hasVideo: false,
    metric: { label: 'Organic traffic', value: '+118%' },
  },
];

export const caseStudies = [
  {
    id: 'cs1',
    company: 'Loomcraft Studio',
    industry: 'E-commerce',
    challenge: 'Legacy site was slow, unindexed, and impossible to update without a developer.',
    solution: 'Growth website rebuild with CMS, SEO foundation, and integrated booking for custom orders.',
    result: '64% increase in conversion rate within 90 days of launch.',
    metrics: [
      { label: 'Conversion rate', value: '+64%' },
      { label: 'Page load time', value: '-71%' },
      { label: 'Organic traffic', value: '+92%' },
    ],
  },
  {
    id: 'cs2',
    company: 'Fernwell Clinics',
    industry: 'Healthcare',
    challenge: 'Front desk was overwhelmed with scheduling calls and after-hours voicemail.',
    solution: 'Appointment Booking Agent + AI Customer Support Agent deployed across chat and phone.',
    result: '38% fewer no-shows and 24/7 booking coverage with zero added headcount.',
    metrics: [
      { label: 'No-shows', value: '-38%' },
      { label: 'After-hours bookings', value: '+210%' },
      { label: 'Front-desk call volume', value: '-54%' },
    ],
  },
  {
    id: 'cs3',
    company: 'Bridgeline Logistics',
    industry: 'Logistics',
    challenge: 'Sales reps spent most of their week prospecting instead of closing.',
    solution: 'Lead Generation AI + CRM Automation Agent integrated with existing Salesforce instance.',
    result: '31% increase in qualified pipeline within the first quarter.',
    metrics: [
      { label: 'Qualified pipeline', value: '+31%' },
      { label: 'Rep admin time', value: '-6 hrs/wk' },
      { label: 'Response time', value: '-89%' },
    ],
  },
];
