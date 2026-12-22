import type { Project, ProjectFilter, ProjectImage } from '../types';

/*
 * Everything here was checked against the project repositories or their saved
 * result files. Planned work belongs in `planned`, never in `features`.
 */

const image = (src: string, width: number, height: number, alt: string, caption: string): ProjectImage => ({
  src: `/projects/${src}.webp`,
  width,
  height,
  alt,
  caption,
});

const medScreen = (file: string, alt: string, caption: string) => image(`medsupply/${file}`, 1600, 898, alt, caption);
const phoneScreen = (file: string, alt: string, caption: string) => image(`mediderma/${file}`, 720, 1600, alt, caption);

const medDashboard = medScreen(
  'dashboard',
  'MedSupply dashboard with stockout alerts, items needing action and open purchase orders',
  'Dashboard: the most urgent stockout alerts first, then items that need action.',
);
const volatilityChart = image(
  'risk-forecasting/volatility-forecasts',
  1800,
  1034,
  'LSTM and Transformer volatility forecasts against realised volatility for SPY, AAPL, TLT and NVDA',
  'LSTM and Transformer volatility forecasts on the test period for four of the twelve assets.',
);
const strategyMetrics = image(
  'risk-forecasting/strategy-metrics',
  1600,
  1052,
  'Bar charts of Sharpe ratio, Sortino ratio, maximum drawdown and CVaR for six portfolio strategies',
  'Risk and return metrics for six portfolio strategies.',
);
const dermaHome = phoneScreen('home', 'MediDerma home screen with the latest scan panel', 'Home screen');
const dermaAnalysis = phoneScreen(
  'analysis',
  'MediDerma analysis screen showing a predicted condition with its confidence, description and symptoms',
  'Scan analysis with confidence score',
);
const dermaActions = phoneScreen(
  'actions',
  'MediDerma quick actions and recommended actions',
  'Quick actions and recommendations',
);
const dermaCare = phoneScreen('care', 'Treatment, care and precautions for a condition', 'Care and precautions');
const interviewRound = image(
  'interview-agent/round-one',
  1600,
  1023,
  'Voice interview screen with the question audio player and a recording button',
  'Round 1: the question plays as audio and the candidate records an answer.',
);

export const projects: Project[] = [
  {
    slug: 'medsupply',
    name: 'MedSupply',
    shortName: 'MedSupply',
    tagline: 'Hospital Procurement Decision Support System',
    categoryLabel: 'Artificial Intelligence / Machine Learning',
    filters: ['AI/ML'],
    description: 'AI powered hospital procurement decision support system.',
    stack: ['XGBoost', 'Scikit-learn', 'FastAPI', 'PostgreSQL', 'React'],
    preview: [medDashboard],
    githubUrl: 'https://github.com/Zubii07/MedSupply',
    caseStudy: {
      overview:
        'MedSupply helps a hospital procurement officer see shortages coming and decide what to order, move or chase. It forecasts weekly demand for each store and item, estimates the chance of running out within 14 days, and turns both into recommendations the officer can accept, adjust or reject. The system is advisory and never places an order.',
      problem:
        'Hospital consumables are often bought reactively, so a shortage is only noticed at the shelf. Demand shifts by store, week and season, and suppliers take time to deliver, so stock counts and averages are a poor guide to what will run out next.',
      solution:
        'An XGBoost model forecasts four weeks of demand, and a calibrated gradient boosting model estimates stockout risk. Transparent formulas for safety stock, reorder point and order quantity turn those predictions into a recommendation. The rules keep each decision traceable, and a person makes the final call.',
      objectives: [
        'Forecast four weeks of demand for each store and item, with an upper band for safety stock',
        'Flag items likely to run out within 14 days',
        'Turn predictions into explainable purchase, transfer and expedite advice',
        'Keep a procurement officer in control of every decision',
      ],
      technologies: [
        { group: 'Modelling', items: ['XGBoost', 'Scikit-learn', 'Pandas', 'NumPy'] },
        { group: 'Backend', items: ['Python', 'FastAPI', 'SQLAlchemy', 'Alembic', 'pytest'] },
        { group: 'Interface', items: ['React', 'Vite', 'Tailwind CSS', 'shadcn/ui'] },
        { group: 'Data', items: ['PostgreSQL', 'CSV import'] },
      ],
      features: [
        { title: 'Demand forecasts', text: 'Median and upper band forecasts for one to four weeks ahead, by store and item.' },
        { title: 'Stockout Risk Centre', text: 'A calibrated risk for the next 14 days, for each store and item, with filters by level, store and product.' },
        { title: 'Recommendations', text: 'Purchase, transfer or expedite advice with a quantity, priority and reason.' },
        { title: 'Recorded decisions', text: 'Officers accept, adjust or reject. Each decision is stored and cannot be edited.' },
        { title: 'Validated data import', text: 'Uploaded CSV files are checked, and rejected rows are reported.' },
        { title: 'Two user roles', text: 'Administrators manage data and accounts. Only procurement officers decide on recommendations.' },
      ],
      architecture: {
        nodes: [
          { title: 'Hospital CSVs', text: 'Inventory, orders and transfers' },
          { title: 'PostgreSQL', text: 'Validated records and features' },
          { title: 'Saved models', text: 'Demand and stockout risk', highlight: true },
          { title: 'Rules', text: 'Stock levels and quantities' },
          { title: 'React app', text: 'Officer reviews and decides' },
        ],
        description:
          'Files are validated and stored in PostgreSQL. The backend builds features using only data available on the prediction date, runs the saved models without retraining, and applies the inventory rules. FastAPI serves the stored results to the React interface. An optional Gemini step rewrites those results as one paragraph in plain language and has no part in the decision.',
      },
      hero: [medDashboard],
      gallery: [
        { image: medScreen('stockout-risk', 'Stockout Risk Centre table sorted by probability', 'Stockout Risk Centre: every store and item, ranked by risk.') },
        { image: medScreen('forecasts', 'Weekly demand chart with actual and expected demand', 'Forecasts: recent weekly demand and the four weeks ahead.') },
        { image: medScreen('recommendations', 'Expanded recommendation with action, reason and supplier details', 'Recommendations: the action, the reason and the supporting facts.') },
        { image: medScreen('product-analysis', 'Product analysis page with a high risk warning and current inventory', 'Product analysis: the main warning and current stock for one item.') },
      ],
      results: {
        metrics: [
          { value: '12.0%', label: 'Weighted demand error one week ahead, against 16.3% for repeating last year' },
          { value: '93%', label: 'Actual demand at or below the upper forecast band, one week ahead (target 90%)' },
          { value: '0.887', label: 'ROC AUC for predicting a stockout within 14 days' },
        ],
        notes: [
          'Measured on a 2025 holdout period that the models did not train on. The dataset is synthetic, modelled on a large hospital in Lahore, so the results still need checking against real hospital records.',
          'The wider review list catches 77% of stockouts, but only 19% of the items it flags go on to run out. It works as a shortlist for a person to check.',
        ],
      },
    },
  },
  {
    slug: 'risk-forecasting',
    name: 'Risk Forecasting Dissertation',
    shortName: 'Risk Forecasting',
    tagline: 'Volatility and portfolio risk',
    categoryLabel: 'Machine Learning / Financial Forecasting',
    filters: ['AI/ML'],
    description: 'Compares LSTM and Transformer models with classical baselines for volatility forecasting and portfolio risk.',
    stack: ['PyTorch', 'LSTM', 'Transformer', 'Pandas', 'CVXPY'],
    preview: [volatilityChart],
    cardPreview: [strategyMetrics],
    githubUrl: 'https://github.com/Zubii07/Risk_Forcasting-Dissertation',
    caseStudy: {
      overview:
        'This study asks whether deep learning forecasts market risk better than classical models, and whether better forecasts lead to better portfolios. It compares LSTM and Transformer models with historical volatility, GARCH and GJR-GARCH on twelve assets from 2004 to 2024, then tests the resulting portfolios through three periods of market stress.',
      problem:
        'Classical volatility models react slowly when markets come under stress, which is when risk estimates matter most. A more accurate forecast is also only useful if it improves the decisions built on it, and the two are often measured separately.',
      solution:
        'One pipeline runs from price data to portfolio results. Each model predicts volatility for the next day, which becomes conditional value at risk (CVaR), the average loss on the worst days. Separate experiments optimise portfolios from historical scenarios or from forecasts alone, which isolates the value of the forecasts.',
      objectives: [
        'Compare deep learning and classical models on the same test period',
        'Check whether forecast gains are statistically significant',
        'Measure whether better forecasts produce lower portfolio risk',
        'Examine behaviour during the 2008, 2020 and 2022 stress periods',
      ],
      technologies: [
        { group: 'Modelling', items: ['PyTorch', 'LSTM', 'Transformer', 'GARCH', 'GJR-GARCH'] },
        { group: 'Optimisation', items: ['CVXPY'] },
        { group: 'Statistics', items: ['arch', 'statsmodels', 'SciPy'] },
        { group: 'Data and charts', items: ['Python', 'Pandas', 'NumPy', 'yfinance', 'Matplotlib'] },
      ],
      features: [
        { title: 'Five forecasting models', text: 'Historical volatility, GARCH, GJR-GARCH, LSTM and Transformer, compared on the same data.' },
        { title: 'Testing in time order', text: 'A 70/15/15 split by date, with no shuffling, so the test period stays unseen.' },
        { title: 'Portfolio experiments', text: 'Historical, constrained and forecast based versions of the same CVaR optimiser.' },
        { title: 'Significance tests', text: 'Diebold-Mariano tests check whether differences between forecasts are likely to be real.' },
        { title: 'Stress analysis', text: 'Separate analysis of the 2008 financial crisis, COVID-19 and 2022 inflation.' },
        { title: 'Turnover and costs', text: 'Trading costs are included, along with a pass that cuts unnecessary rebalancing.' },
      ],
      architecture: {
        nodes: [
          { title: 'Market data', text: '12 assets and the VIX index' },
          { title: 'Features', text: 'Returns, volatility, regimes' },
          { title: 'Forecasts', text: 'Classical and deep models', highlight: true },
          { title: 'Optimiser', text: 'CVaR portfolio weights' },
          { title: 'Evaluation', text: 'Backtests and stress periods' },
        ],
        description:
          'Price data becomes returns, rolling volatility and stress labels based on the VIX. The models forecast the next day’s volatility from a window of 30 days. Those forecasts become CVaR estimates, the optimiser sets portfolio weights, and the backtests report return, drawdown and tail risk.',
      },
      hero: [volatilityChart],
      gallery: [
        { image: image('risk-forecasting/model-comparison', 1800, 517, 'Bar charts of average MAE, RMSE and QLIKE for four models', 'Average forecast error across the twelve assets. Lower is better.'), layout: 'wide' },
        { image: image('risk-forecasting/crisis-periods', 1800, 1493, 'VIX levels during the 2008, 2020 and 2022 stress periods', 'The VIX index through the three stress periods.'), layout: 'tall' },
        { image: image('risk-forecasting/significance-tests', 1800, 619, 'Diebold-Mariano test statistics for each pair of models', 'Diebold-Mariano tests comparing pairs of forecasts.') },
        { image: image('risk-forecasting/portfolio-metrics', 1800, 621, 'Annual return, Sharpe ratio and maximum drawdown for each portfolio experiment', 'Portfolio metrics for every experiment.') },
        { image: image('risk-forecasting/weight-allocation', 1800, 537, 'Heatmaps of portfolio weights over time for three experiments', 'Portfolio weights over time in three experiments.'), layout: 'wide' },
      ],
      results: {
        metrics: [
          { value: '12%', label: 'Lower average error (MAE) for the Transformer than the best classical model' },
          { value: '12 of 12', label: 'Assets where the Transformer had lower absolute error than GARCH' },
          { value: 'p < 0.001', label: 'Combined Diebold-Mariano test, Transformer against GARCH' },
        ],
        notes: [
          'The Transformer averaged an MAE of 0.0078, against 0.0088 for the best classical baseline. On QLIKE, a measure that penalises underestimated risk, the classical models did better.',
          'Better forecasts did not produce better portfolios overall. The optimiser using historical scenarios returned 1.87% a year, against 1.00% for the best version driven by forecasts, and had a smaller maximum drawdown (15.75% against 18.63%).',
        ],
      },
    },
  },
  {
    slug: 'mediderma-ai',
    name: 'MediDerma AI',
    shortName: 'MediDerma AI',
    tagline: 'AI assisted skin scans',
    categoryLabel: 'AI / Mobile Application',
    filters: ['AI/ML', 'Software Development'],
    description: 'Mobile skincare application with AI assisted skin scans and scan history, backed by a Python inference API.',
    stack: ['PyTorch', 'Transformers', 'FastAPI', 'Firebase', 'Expo'],
    preview: [dermaHome, dermaAnalysis, dermaActions],
    phonePreview: true,
    githubUrl: 'https://github.com/Zubii07/MediDerma-AI',
    caseStudy: {
      overview:
        'MediDerma AI lets someone photograph a skin concern, see a likely match, and read clear guidance on what to do next. A Python service compares the photo with six skin conditions and returns a confidence score, and the app adds guidance and saves the scan to the user’s history. It is for information only and is not a diagnosis.',
      problem:
        'Many people are unsure whether a skin concern needs attention, and searching for symptoms gives mixed answers. They need a simple first step that explains a possible cause and says plainly when to see a professional.',
      solution:
        'An image classifier handles the visual match, and a language model writes the explanation for the predicted condition. Keeping the two apart means the prediction comes only from the image model. Results with low confidence are flagged, with other possible matches included.',
      objectives: [
        'Classify a skin photo against six conditions and show the confidence',
        'Explain the result in plain language, including when to see a doctor',
        'Keep a private scan history for each account',
        'Offer skincare guidance based on local weather',
      ],
      technologies: [
        { group: 'Modelling', items: ['PyTorch', 'Hugging Face Transformers', 'Vision Transformer'] },
        { group: 'Backend', items: ['Python', 'FastAPI', 'Gemini API', 'OpenWeatherMap API'] },
        { group: 'Mobile app', items: ['React Native', 'Expo', 'TypeScript', 'Zustand'] },
        { group: 'Data', items: ['Firebase Authentication', 'Firestore'] },
      ],
      features: [
        { title: 'Skin scan analysis', text: 'A Vision Transformer compares a photo with acne, eczema, psoriasis, melanoma, BCC and SCC.' },
        { title: 'Confidence checks', text: 'Results below 70%, or with a close second match, are marked as low confidence.' },
        { title: 'Condition guidance', text: 'Description, symptoms, care, precautions and advice on when to see a doctor.' },
        { title: 'Scan history', text: 'Past scans are saved to the user’s account.' },
        { title: 'Weather based tips', text: 'Skin health suggestions based on location and current conditions.' },
        { title: 'Family history records', text: 'Users can add and review family skin health information.' },
      ],
      planned: [{ title: 'UV and air quality insights', text: 'Shown in the app as coming in a later release.' }],
      architecture: {
        nodes: [
          { title: 'Expo app', text: 'Photo from camera or gallery' },
          { title: 'FastAPI', text: 'Validates and prepares the image' },
          { title: 'Vision model', text: 'Classifier for six conditions', highlight: true },
          { title: 'Gemini', text: 'Explains the predicted condition' },
          { title: 'Firestore', text: 'Saves the scan history' },
        ],
        description:
          'The app uploads a photo to the FastAPI service, where a Vision Transformer returns a probability for each condition. Gemini provides information about the predicted condition. The app shows the combined result and stores it in Firestore under the user’s account.',
      },
      hero: [dermaHome, dermaAnalysis, dermaActions, dermaCare],
      gallery: [
        { image: dermaHome },
        { image: dermaActions },
        { image: dermaAnalysis },
        { image: dermaCare },
        { image: phoneScreen('guidance', 'Advice on when to see a doctor and a notice that it is for information only', 'When to see a doctor') },
        { image: phoneScreen('appearance', 'Appearance settings with system, light and dark options', 'Light and dark appearance') },
      ],
    },
  },
  {
    slug: 'ai-interview-agent',
    name: 'AI Interview Agent',
    shortName: 'AI Interview Agent',
    tagline: 'Voice based mock interviews',
    categoryLabel: 'Agentic AI / Voice Automation',
    filters: ['Automation'],
    description:
      "Conducts voice based mock interviews tailored to a candidate's resume and job description, then evaluates responses and provides feedback.",
    stack: ['LangChain', 'OpenAI', 'Whisper', 'Flask', 'React'],
    preview: [interviewRound],
    githubUrl: 'https://github.com/Zubii07/Interview-Agent',
    caseStudy: {
      overview:
        'AI Interview Agent gives candidates a spoken practice interview built around their own resume and the job they want. It writes five questions, reads each one aloud, transcribes the spoken answers, and returns a score with feedback for every response.',
      problem:
        'Interview practice is hard to arrange alone. Lists of common questions ignore the candidate’s background and the role, and written practice does not prepare anyone to answer out loud.',
      solution:
        'LangChain prompts generate questions from the resume and job description, and text to speech reads them aloud. Whisper transcribes the replies, and a second prompt evaluates each answer in the same context.',
      objectives: [
        'Tailor questions to a specific resume and job description',
        'Run the interview by voice from start to finish',
        'Give a score and practical feedback on each answer',
        'Let candidates retry with a fresh set of questions',
      ],
      technologies: [
        { group: 'AI and voice', items: ['LangChain', 'OpenAI API', 'Whisper', 'gTTS'] },
        { group: 'Backend', items: ['Python', 'Flask', 'SQLAlchemy', 'JWT'] },
        { group: 'Interface', items: ['React', 'Vite', 'Tailwind CSS', 'Axios'] },
        { group: 'Data', items: ['SQLite'] },
      ],
      features: [
        { title: 'Tailored questions', text: 'Five questions mixing technical, behavioural, scenario and experience topics.' },
        { title: 'Spoken questions', text: 'Each question is converted to audio and played in the browser.' },
        { title: 'Spoken answers', text: 'Recorded answers are transcribed with Whisper.' },
        { title: 'Feedback per answer', text: 'A score, written feedback and suggested improvements for every response.' },
        { title: 'Round summary', text: 'An overall score with a pass or fail result, and an option to retry.' },
        { title: 'Secure accounts', text: 'Sign up and sign in with JWT, so each candidate sees only their own interviews.' },
      ],
      planned: [
        { title: 'Round 2 scheduling', text: 'A second round, scheduled automatically after Round 1 is passed.' },
        { title: 'Email reminders', text: 'Confirmation and reminder emails for the scheduled round.' },
      ],
      architecture: {
        nodes: [
          { title: 'React app', text: 'Resume, job description, audio' },
          { title: 'Flask API', text: 'Sessions and interview rounds' },
          { title: 'LangChain', text: 'Questions and evaluation', highlight: true },
          { title: 'Voice tools', text: 'Whisper and gTTS' },
          { title: 'SQLite', text: 'Answers and feedback' },
        ],
        description:
          'The React app sends the resume, job description and recorded answers to the Flask API. LangChain calls the language model to write questions and evaluate answers, while gTTS and Whisper convert between text and speech. Results are stored for each round and returned to the candidate.',
      },
      hero: [interviewRound],
      gallery: [
        { image: image('interview-agent/upload', 1600, 1608, 'Upload page for a resume and job description', 'Setup: add a resume and a job description.') },
        { image: image('interview-agent/landing', 1600, 1701, 'Public landing page of the interview app', 'Public landing page.') },
        { image: image('interview-agent/feedback', 1544, 3689, 'Feedback for five answers with scores, transcripts and improvements', 'Feedback: score, transcript and improvements for each answer. Scroll inside the frame to read all five.'), layout: 'scroll' },
      ],
    },
  },
];

export const projectFilters: ProjectFilter[] = ['All', 'AI/ML', 'Automation', 'Software Development'];

export const filterProjects = (filter: ProjectFilter): Project[] =>
  filter === 'All' ? [...projects] : projects.filter((project) => project.filters.includes(filter));

/** Old addresses that still have to open the right page. */
export const renamedProjects: Record<string, string> = { medneurals: 'medsupply' };

export const findProject = (slug?: string): Project | undefined => projects.find((project) => project.slug === slug);
