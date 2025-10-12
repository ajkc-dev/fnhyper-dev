export type Testimonial = {
  quote: string;
  author: string;
  title: string;
  logoId: string;
};

export const testimonials: Testimonial[] = [
  {
    quote: "FnHyper AI's platform revolutionized our data strategy. The predictive analytics models are incredibly accurate and have given us a significant competitive edge.",
    author: 'Jane Doe',
    title: 'CTO, QuantumLeap Inc.',
    logoId: 'enterprise-logo-1',
  },
  {
    quote: "The scalability of their cloud GPU service is unmatched. We can train our complex ML models in a fraction of the time, dramatically accelerating our R&D cycles.",
    author: 'John Smith',
    title: 'Head of AI, Apex Solutions',
    logoId: 'enterprise-logo-2',
  },
  {
    quote: "We automated over 20 critical business processes using FnHyper's intelligent automation. The ROI was immediate and substantial.",
    author: 'Emily White',
    title: 'VP of Operations, Stellar Corp',
    logoId: 'enterprise-logo-3',
  },
  {
    quote: "Their enterprise-grade security and compliance features gave us the confidence to migrate our most sensitive workloads. A truly reliable partner.",
    author: 'Michael Brown',
    title: 'CISO, Meridian Financial',
    logoId: 'enterprise-logo-4',
  },
];
