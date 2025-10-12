export type BlogPost = {
  slug: string;
  title: string;
  publishDate: string;
  author: string;
  authorTitle: string;
  excerpt: string;
  imageId: string;
  content: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'the-future-of-enterprise-ai',
    title: 'The Future of Enterprise AI: Trends to Watch in 2025',
    publishDate: '2024-07-22',
    author: 'Dr. Evelyn Reed',
    authorTitle: 'Chief AI Strategist',
    excerpt: 'Explore the upcoming trends in enterprise AI, from generative models to explainable AI, and how they will shape the future of business operations.',
    imageId: 'blog-post-1',
    content: `
<p>The year 2025 is poised to be a watershed moment for artificial intelligence in the enterprise. As businesses continue to navigate the complexities of digital transformation, AI is no longer a futuristic concept but a critical component of a modern business strategy. Here are some of the most significant trends we expect to see.</p>
<h2>1. Hyper-Personalization at Scale</h2>
<p>AI algorithms are becoming increasingly sophisticated, allowing companies to deliver hyper-personalized experiences to their customers. This goes beyond simple product recommendations. We're talking about dynamically adjusting user interfaces, marketing copy, and even product features based on individual user behavior and preferences.</p>
<h2>2. The Rise of Generative AI in Business Processes</h2>
<p>Generative AI, popularized by models like GPT-4, is moving beyond content creation. In 2025, we'll see deeper integration into core business processes. From generating complex legal documents to writing code for internal applications, generative AI will become an indispensable tool for knowledge workers across various domains.</p>
<h2>3. Explainable AI (XAI) Becomes a Necessity</h2>
<p>As AI models make more critical decisions, the demand for transparency is growing. Explainable AI (XAI) provides insights into how these "black box" models arrive at their conclusions. This is not just a matter of compliance; it's about building trust with customers, employees, and regulators.</p>
    `
  },
  {
    slug: 'scaling-ml-with-cloud-gpu',
    title: 'Unlocking Performance: How to Scale Your ML Models with Cloud GPUs',
    publishDate: '2024-07-15',
    author: 'David Chen',
    authorTitle: 'Lead ML Engineer',
    excerpt: 'Training large-scale machine learning models requires immense computational power. Learn how to leverage cloud-based GPUs to accelerate your R&D cycles.',
    imageId: 'blog-post-2',
    content: `
<p>In the competitive landscape of machine learning, speed is everything. The ability to iterate on models quickly can be the difference between a breakthrough and a missed opportunity. This is where cloud GPUs come in.</p>
<h2>The Challenge of On-Premise Infrastructure</h2>
<p>Maintaining an on-premise GPU cluster is a costly and complex endeavor. It requires significant upfront investment, dedicated IT staff, and constant maintenance. Furthermore, it's difficult to scale resources up or down based on project needs.</p>
<h2>The Cloud Advantage</h2>
<p>Cloud providers like FnHyper AI offer a flexible, pay-as-you-go model for accessing the latest GPU hardware. This allows teams to provision the exact amount of computational power they need, when they need it. With managed services for Kubernetes and auto-scaling, engineers can focus on building models instead of managing infrastructure.</p>
    `
  },
  {
    slug: 'automating-workflows-with-intelligent-bots',
    title: 'Beyond Task Automation: Building Intelligent Workflows with AI Bots',
    publishDate: '2024-07-08',
    author: 'Sophia Martinez',
    authorTitle: 'Director of Automation',
    excerpt: 'Intelligent automation is more than just RPA. Discover how to build dynamic, AI-driven workflows that can adapt to changing business needs and make intelligent decisions.',
    imageId: 'blog-post-3',
    content: `
<p>Robotic Process Automation (RPA) has been a game-changer for automating repetitive, rule-based tasks. However, the next frontier is Intelligent Automation (IA), which combines RPA with AI technologies like machine learning and natural language processing.</p>
<h2>What Makes Automation "Intelligent"?</h2>
<p>Intelligent automation bots can handle more complex, dynamic processes that require cognitive capabilities. For example:</p>
<ul>
  <li><strong>Processing unstructured data:</strong> Extracting information from emails, PDFs, and images.</li>
  <li><strong>Making predictions:</strong> Anticipating customer needs or identifying potential risks.</li>
  <li><strong>Natural language interaction:</strong> Understanding and responding to customer queries in a conversational manner.</li>
</ul>
<p>At FnHyper AI, our no-code workflow builder allows business users to create sophisticated automation pipelines that leverage the power of AI without writing a single line of code.</p>
    `
  }
];
