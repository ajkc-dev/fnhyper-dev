import type { LucideIcon } from 'lucide-react';
import { BrainCircuit, Cloud, Bot } from 'lucide-react';

export type Product = {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  price: string;
  priceDetail: string;
};

export const products: Product[] = [
  {
    icon: BrainCircuit,
    title: 'AI-Powered Analytics',
    description: 'Transform raw data into actionable intelligence with our advanced AI analytics platform.',
    features: ['Real-time data processing', 'Predictive modeling', 'Customizable dashboards', 'Natural Language Queries'],
    price: '$5,000',
    priceDetail: '/month per team',
  },
  {
    icon: Cloud,
    title: 'Scalable Cloud GPU',
    description: 'Access high-performance GPUs on demand for your most intensive machine learning workloads.',
    features: ['Pay-as-you-go pricing', 'Latest NVIDIA GPUs', 'Managed Kubernetes', 'Auto-scaling infrastructure'],
    price: '$0.99',
    priceDetail: '/GPU hour',
  },
  {
    icon: Bot,
    title: 'Enterprise Automation',
    description: 'Automate complex business processes and workflows with our intelligent automation bots.',
    features: ['No-code workflow builder', 'Integration with 500+ apps', 'AI-driven decision making', '24/7 process execution'],
    price: '$10,000',
    priceDetail: '/month, includes 5 bots',
  },
];
