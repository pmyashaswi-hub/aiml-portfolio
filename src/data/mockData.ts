import { IconType } from 'react-icons';
import { ProjectData } from '@/components/ProjectCard';
import {
  FaPython, FaJava, FaJs, FaReact, FaNodeJs, FaGitAlt, FaGithub,
  FaDatabase, FaBrain, FaChartBar, FaGraduationCap, FaAward, FaBookOpen,
  FaCode, FaTerminal
} from 'react-icons/fa';
import {
  SiTensorflow, SiPytorch, SiPandas, SiNumpy, SiScikitlearn, SiMongodb
} from 'react-icons/si';

export interface SkillItem {
  name: string;
  category: 'programming' | 'ai-ml' | 'data-science' | 'web-dev' | 'database' | 'tools';
  icon: IconType;
}

export const SKILLS: SkillItem[] = [
  // Programming
  { name: 'Python', category: 'programming', icon: FaPython },
  { name: 'Java', category: 'programming', icon: FaJava },
  { name: 'C Language', category: 'programming', icon: FaCode },
  { name: 'JavaScript', category: 'programming', icon: FaJs },

  // AI & ML
  { name: 'Pandas', category: 'ai-ml', icon: SiPandas },
  { name: 'NumPy', category: 'ai-ml', icon: SiNumpy },
  { name: 'Data Analysis', category: 'ai-ml', icon: FaChartBar },
  { name: 'Deep Learning', category: 'ai-ml', icon: FaBrain },

  // Web Dev
  { name: 'React.js', category: 'web-dev', icon: FaReact },
  { name: 'Node.js', category: 'web-dev', icon: FaNodeJs },
  { name: 'HTML5 / CSS3', category: 'web-dev', icon: FaReact },

  // Databases
  { name: 'MySQL', category: 'database', icon: FaDatabase },
  { name: 'MongoDB', category: 'database', icon: SiMongodb },

  // Tools
  { name: 'Git', category: 'tools', icon: FaGitAlt },
  { name: 'GitHub', category: 'tools', icon: FaGithub },
  { name: 'VS Code', category: 'tools', icon: FaTerminal },
];

export const PROJECTS: ProjectData[] = [
  {
    id: 'proj-1',
    title: 'Email Spam Detection Using Machine Learning',
    category: 'ml',
    summary: 'Built a machine learning model to classify emails as Spam or Ham (Not Spam) with 95.95% accuracy.',
    problem: 'Manual email filtering is difficult and spam emails can contain harmful content. This project automates spam detection.',
    technologies: ['Python', 'Pandas', 'Scikit-Learn', 'NumPy', 'Matplotlib'],
    features: [
      'Preprocessed email dataset',
      'Trained a Logistic Regression model',
      'Optimized using GridSearchCV',
      'Achieved 95.95% accuracy'
    ],
    learnings: 'Learned data preprocessing, model training, hyperparameter tuning, cross-validation, and evaluation metrics in machine learning.',
  },
  {
    id: 'proj-2',
    title: 'Early Detection of Neonatal Disease Risk via 16S rRNA Profiling',
    category: 'ml',
    summary:
      'Developed an explainable Machine Learning framework that predicts neonatal sepsis risk by integrating clinical biomarkers with high-dimensional 16S rRNA microbiome data, enabling early and accurate disease assessment.',

    problem:
      'Traditional neonatal sepsis diagnosis relies on blood cultures that can take up to 48 hours, delaying treatment and leading to excessive antibiotic usage. The project aims to provide an early, non-invasive, and interpretable risk prediction system for timely clinical intervention.',

    technologies: [
      'Python',
      'Scikit-Learn',
      'Pandas',
      'NumPy',
      'Random Forest',
      'SHAP',
      'Flask',
      'Joblib',
      'HTML',
      'JavaScript',
      'Tailwind CSS'
    ],

    features: [
      'Built a multimodal data fusion pipeline combining clinical biomarkers (CRP, gestational age, birth weight) with 16S rRNA microbiome profiles.',
      'Implemented preprocessing using StandardScaler and QuantileTransformer to normalize heterogeneous biological data.',
      'Trained a Random Forest classifier with balanced class weights to address class imbalance in medical datasets.',
      'Integrated SHAP (SHapley Additive Explanations) to provide transparent and biologically interpretable predictions.',
      'Developed a Flask-based web application for real-time risk prediction with inference latency below one second.',
      'Designed an interactive dashboard with color-coded risk alerts and feature importance visualizations for clinical decision support.'
    ],

    githubUrl: 'https://github.com/pmyashaswi-hub/neonatal-sepsis-prediction',

    learnings:
      'Gained hands-on experience in multimodal data fusion, feature engineering, handling imbalanced medical datasets, explainable AI using SHAP, and deploying machine learning models through Flask-based web applications. Learned how to bridge bioinformatics and machine learning to create clinically interpretable AI solutions.'
  },
  {
    id: 'proj-3',
    title: 'Attention-Based Time Series Forecasting System using Transformer and LSTM',
    category: 'dl',
    summary: 'An end-to-end deep learning application that forecasts future trends from time-series data using LSTM and Transformer models with interactive visualizations and confidence intervals.',

    problem: 'Traditional statistical forecasting methods struggle to capture complex non-linear patterns and long-term dependencies in sequential data. Businesses require accurate forecasting systems to predict future trends and support decision-making.',

    technologies: [
      'Python',
      'PyTorch',
      'Transformer',
      'LSTM',
      'Pandas',
      'NumPy',
      'Scikit-Learn',
      'Matplotlib',
      'Plotly',
      'Streamlit'
    ],

    features: [
      'Built an end-to-end forecasting pipeline supporting dynamic CSV time-series datasets.',
      'Implemented both LSTM and Transformer architectures for learning short-term and long-range temporal dependencies.',
      'Applied preprocessing techniques including missing value handling, smoothing, sequence generation, and MinMax normalization.',
      'Generated multi-step forecasts with confidence intervals and trend analysis.',
      'Designed an interactive Streamlit dashboard for model selection and visualization of historical and predicted values.'
    ],

    githubUrl: 'https://github.com/pmyashaswi-hub/time-series-forecasting',

    learnings: 'Gained hands-on experience with PyTorch, sequence generation using sliding windows, Transformer attention mechanisms, LSTM networks, time-series forecasting, model comparison, and building interactive dashboards with Streamlit.'
  },
  {
    id: 'proj-4',
    title: 'Local GPU-Accelerated AI Voice Assistant',
    category: 'mini-ai',
    summary: 'A fully offline, privacy-focused voice assistant that processes speech-to-text, runs local LLMs using hardware acceleration, and reads back responses via text-to-speech.',
    problem: 'Cloud-based AI assistants require a constant internet connection, incur API costs, and pose privacy concerns by sending sensitive voice data to external servers.',
    technologies: ['Python', 'Ollama', 'CUDA', 'PyTorch', 'Gemma', 'Llama 3.2'],
    features: [
      'Engineered an offline voice pipeline integrating audio stream capturing, automated speech recognition, and text-to-speech synthesis.',
      'Configured Ollama API integrations to swap and run lightweight, open-weights models locally on a laptop GPU.',
      'Optimized VRAM allocation and CUDA workflows in Python to ensure fast inference speeds without spilling into slower system memory.'
    ],
    githubUrl: 'https://github.com/pmyashaswi-hub/local-ai-voice-assistant',
    learnings: 'Gained hands-on experience with hardware-accelerated AI inference, managing GPU memory constraints (VRAM), processing audio streams, and deploying local open-weights LLMs.'
  }
];

export interface AchievementItem {
  id: string;
  title: string;
  type: 'hackathon' | 'contest' | 'leadership' | 'workshop' | 'cultural';
  description: string;
  date: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-1',
    title: 'Participant – 24 Hours Hackathon',
    type: 'hackathon',
    description: 'Participated in the 24-hour hackathon at Global Academy of Technology.',
    date: 'GAT'
  },
  {
    id: 'ach-2',
    title: 'Participant – Cybersecurity Hackathon',
    type: 'hackathon',
    description: 'Participated in the Cybersecurity Hackathon organized by Dr. B.R. Ambedkar Institute of Technology.',
    date: 'DBRAIT'
  },
  {
    id: 'ach-3',
    title: 'Volunteer – CBC Hackathon',
    type: 'leadership',
    description: 'Volunteered and assisted the AIML Department in conducting the CBC Hackathon.',
    date: '2025'
  },
  {
    id: 'ach-4',
    title: 'Sub-core Organizer – VTU Fest',
    type: 'leadership',
    description: 'Coordinated events and operations as a sub-core organizer for VTU Fest.',
    date: '2025'
  },
  {
    id: 'ach-5',
    title: 'Domain Convenor – Interact College Fest',
    type: 'leadership',
    description: 'Managed domain events, coordination, and schedules at Interact College Fest.',
    date: '2026'
  },
  {
    id: 'ach-6',
    title: 'Domain Convenor – AI Fiesta Technical Event',
    type: 'leadership',
    description: 'Served as domain convenor leading the technical events for AI Fiesta.',
    date: 'AI Fiesta'
  },
  {
    id: 'ach-7',
    title: 'LeetCode Milestone',
    type: 'contest',
    description: 'Solved 100+ coding problems on LeetCode to build DSA foundations.',
    date: 'Active'
  },
  {
    id: 'ach-8',
    title: '3rd Place – Group Dance & Treasure Hunt',
    type: 'cultural',
    description: 'Achieved 3rd place in both Group Dance and Treasure Hunt events.',
    date: 'Cultural'
  }
];

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  type: 'Internship' | 'Research' | 'Academic Project';
  period: string;
  description: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'AIML Project Intern',
    company: 'NextGen AI Solutions (Academic Partnership)',
    type: 'Internship',
    period: 'Nov 2025 - Jan 2026',
    description: [
      'Collaborated on building a sentiment analysis API pipeline for consumer product reviews.',
      'Cleaned, tokenized, and processed 50,000+ unstructured text reviews using NLTK and Pandas.',
      'Trained a classification model achieving an 88% precision score.'
    ]
  },
  {
    id: 'exp-2',
    role: 'Student Researcher (Computer Vision)',
    company: 'Undergrad Innovation Lab',
    type: 'Research',
    period: 'Aug 2025 - Present',
    description: [
      'Investigating light-weight object detection models suitable for edge devices (Raspberry Pi/Jetson Nano).',
      'Experimenting with YOLOv8-nano adjustments to identify crop pests and diseases.',
      'Drafting a conference paper based on initial detection recall rates of 91%.'
    ]
  }
];
