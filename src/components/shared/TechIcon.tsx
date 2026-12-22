import type { IconType } from 'react-icons';
import {
  SiDocker,
  SiFastapi,
  SiFlask,
  SiGit,
  SiJavascript,
  SiJupyter,
  SiMicrosoftazure,
  SiNumpy,
  SiOpenai,
  SiPandas,
  SiPlotly,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiReact,
  SiScikitlearn,
  SiStreamlit,
  SiTensorflow,
} from 'react-icons/si';
import { Icon, type IconName } from './Icon';

/** Official logos where the icon set has one. */
const logos: Record<string, IconType> = {
  Python: SiPython,
  'Scikit-learn': SiScikitlearn,
  Pandas: SiPandas,
  NumPy: SiNumpy,
  TensorFlow: SiTensorflow,
  Flask: SiFlask,
  FastAPI: SiFastapi,
  JavaScript: SiJavascript,
  PostgreSQL: SiPostgresql,
  Git: SiGit,
  PyTorch: SiPytorch,
  Plotly: SiPlotly,
  Jupyter: SiJupyter,
  'OpenAI API': SiOpenai,
  Streamlit: SiStreamlit,
  React: SiReact,
  Docker: SiDocker,
  'Microsoft Azure': SiMicrosoftazure,
};

const symbols: Record<string, IconName> = {
  XGBoost: 'chart',
  'Hugging Face': 'brain',
  Matplotlib: 'chart',
  'RAG Pipelines': 'database',
  'Prompt Engineering': 'spark',
  'Multi Agent Systems': 'graph',
  LangChain: 'chain',
  LangGraph: 'graph',
  n8n: 'n8n',
  'Voice Agents': 'voice',
  'API Integration': 'plug',
  'Workflow Automation': 'workflow',
  'REST APIs': 'braces',
  SQL: 'database',
};

export const TechIcon = ({ name }: { name: string }) => {
  const Logo = logos[name];
  if (Logo) return <Logo aria-hidden="true" size={15} className="flex-none text-accent-ink" />;
  const symbol = symbols[name];
  return symbol ? <Icon name={symbol} size={16} className="text-accent-ink" /> : null;
};

export const hasTechIcon = (name: string) => name in logos || name in symbols;
