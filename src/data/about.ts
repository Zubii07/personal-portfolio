import type { IconName } from '../components/shared/Icon';

/** Text between ** marks is shown in bold. */
export const about = [
  "I'm an **AI/ML Engineer** passionate about building intelligent solutions that solve real world problems.",
  "With hands on industry experience as a former **AI/ML Trainee at NETSOL Technologies**, alongside academic and personal projects, I've developed practical skills in Python, Machine Learning, Deep Learning, Generative AI, RAG, Agentic AI, and full stack application development.",
  'I enjoy turning complex challenges into practical, scalable AI powered applications, combining technical knowledge with problem solving and a focus on real world impact.',
  "I'm always open to exciting opportunities, freelance projects, and collaborations. **Let's connect and build something meaningful together.**",
];

export const interests: { icon: IconName; label: string }[] = [
  { icon: 'loop', label: 'Agentic AI' },
  { icon: 'brain', label: 'Machine Learning' },
  { icon: 'workflow', label: 'Intelligent Automation' },
  { icon: 'spark', label: 'AI Powered Applications' },
];

/** Each capability names the projects that show it. */
export const capabilities: { icon: IconName; title: string; text: string; projects: string }[] = [
  {
    icon: 'chart',
    title: 'AI & Machine Learning Systems',
    text: 'Predictive models, demand forecasting, volatility forecasting, and risk analysis.',
    projects: 'MedSupply, Risk Forecasting',
  },
  {
    icon: 'spark',
    title: 'Intelligent AI Applications',
    text: 'AI assisted skin analysis, intelligent interview systems, and practical AI applications.',
    projects: 'MediDerma AI, AI Interview Agent',
  },
  {
    icon: 'voice',
    title: 'Agentic AI & Voice Automation',
    text: 'Conversational agents, voice based interviews, and intelligent workflows.',
    projects: 'AI Interview Agent',
  },
  {
    icon: 'server',
    title: 'Backend & API Development',
    text: 'Python backends, REST APIs, database integration, and application services.',
    projects: 'MedSupply, MediDerma AI',
  },
];
