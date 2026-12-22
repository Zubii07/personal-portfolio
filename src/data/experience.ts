import type { Experience } from '../types';

/** Shown in this order. The first entry gets the highlighted timeline marker. */
export const experiences: Experience[] = [
  {
    id: 'netsol',
    title: 'AI/ML Trainee',
    company: 'NETSOL Technologies',
    period: 'Sep 2026 to Nov 2026',
    //duration: '3 months',
    highlights: [
      'Developed MedSupply, a hospital procurement system that forecasts demand, predicts stockout risk and recommends what to reorder.',
      'Cut weighted demand error to 12.0% one week ahead, against 16.3% for a repeat of last year, on one tertiary care hospital\'s data.',
      'Prepared data, engineered features, and trained and evaluated predictive models with Python, XGBoost and Scikit-learn.',
      'Built a strong base in machine learning, deep learning and NLP, from mathematical foundations to Transformers.',
      'Applied LLMs, prompt engineering and generative AI to real world problems.',
    ],
    tags: ['Machine Learning', 'Deep Learning', 'NLP', 'Python', 'Model evaluation'],
  },
  {
    id: 'freelance',
    title: 'Freelance AI Developer',
    period: 'Feb 2025 to present',
    highlights: [
      'Deliver AI applications and data science solutions for clients, from first requirements to deployment.',
      'Build intelligent chatbots and agentic AI systems with LLMs, shaped around what each client needs.',
      'Create professional portfolios and landing pages that help businesses present themselves clearly online.',
      'Handle responsive design, deployment and performance, so clients receive a finished product.',
      'Keep clients informed throughout, with clear communication and documentation they can use after delivery.',
    ],
    tags: ['AI applications', 'Chatbots', 'Agentic systems'],
  },
  {
    id: 'sygnls',
    title: 'AI/ML Engineer Intern',
    company: 'Sygnls',
    period: 'May 2025 to Aug 2025',
    //duration: '4 months',
    highlights: [
      'Built machine learning pipelines covering data preprocessing, feature engineering and model training in Python, Scikit-learn and TensorFlow.',
      'Explored and cleaned structured datasets to improve data quality before training.',
      'Worked with senior engineers to integrate agentic AI features.',
      'Partnered with product and engineering teams to turn analysis into AI driven features.',
      'Contributed to research discussions, code reviews and sprint planning in a fast paced startup.',
    ],
    tags: ['Agentic AI', 'TensorFlow', 'PyTorch'],
  },
];
