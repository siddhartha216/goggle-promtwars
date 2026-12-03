import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Compass,
  LayoutDashboard,
  Map,
  BookOpen,
  Code2,
  Radar,
  Bot,
  User,
  Search,
  Bell,
  Flame,
  Sparkles,
  CheckCircle2,
  Circle,
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  Play,
  Award,
  Target,
  Zap,
  Layers,
  Clock,
  MapPin,
  GraduationCap,
  Send,
  Menu,
  X,
  Plus,
  Trash2,
  Info,
  Sliders,
  Lightbulb,
  FolderGit2,
  Rocket,
  ShieldCheck,
  Cpu,
  Palette,
  BarChart3,
  Terminal,
  RefreshCw,
  Check,
  AlertCircle,
  Globe
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar as RechartsRadar,
  Legend
} from 'recharts';

// ============================================================================
// INITIAL DEMO DATA & CONSTANTS (ARJUN KUMAR PERSONA)
// ============================================================================

const STORAGE_KEY = 'careeros_ai_v1';

const INITIAL_PROFILE = {
  name: 'Arjun Kumar',
  education: 'Class 10 Completed',
  location: 'Hyderabad, India',
  interests: ['Technology', 'Problem-solving', 'Creativity'],
  skills: ['Python Basics', 'Logical Thinking', 'HTML Foundations'],
  careerGoal: 'Unsure (Exploring Software & AI)',
  selectedCareerId: 'ai-engineer',
  learningStyle: 'Project-Based & Interactive',
  dailyGoalHours: 2,
  streak: 5,
  completedProjectsHistory: ['Basic Calculator CLI']
};

const INITIAL_ROADMAP = [
  {
    id: 'phase-1',
    phaseNumber: 1,
    title: 'Explore and build foundations',
    subtitle: 'Master computational logic & your first programming language',
    color: 'cyan',
    milestones: [
      {
        id: 'm-1-1',
        title: 'Understand programming fundamentals',
        description: 'Learn variables, loops, conditionals, functions, and how computers execute instructions.',
        status: 'completed',
        estimatedTime: '1 week',
        aiWhy: 'Every software and AI system rests on core control flow and logic. Since you already enjoy problem-solving, mastering these building blocks turns abstract ideas into working programs.'
      },
      {
        id: 'm-1-2',
        title: 'Learn Python basics',
        description: 'Write clean Python scripts using lists, dictionaries, file handling, and standard libraries.',
        status: 'in-progress',
        estimatedTime: '2 weeks',
        aiWhy: 'Python is the universal language of AI and beginner-friendly software engineering. Completing Python fundamentals unlocks data science, automation, and AI APIs.'
      },
      {
        id: 'm-1-3',
        title: 'Practice logical thinking',
        description: 'Solve 25 foundational algorithmic puzzles focusing on patterns, strings, and math logic.',
        status: 'completed',
        estimatedTime: 'Ongoing',
        aiWhy: 'Strong analytical reasoning separates coders who copy snippets from engineers who architect original solutions.'
      }
    ]
  },
  {
    id: 'phase-2',
    phaseNumber: 2,
    title: 'Build core skills',
    subtitle: 'Develop engineering fluency across web & data structures',
    color: 'blue',
    milestones: [
      {
        id: 'm-2-1',
        title: 'Data structures and algorithms',
        description: 'Understand arrays, hash maps, stacks, queues, recursion, and time complexity (Big-O).',
        status: 'up-next',
        estimatedTime: '4 weeks',
        aiWhy: 'Data structures help you write fast, scalable code and are essential for technical interviews and competitive programming.'
      },
      {
        id: 'm-2-2',
        title: 'Web development fundamentals',
        description: 'Combine semantic HTML, modern CSS, and interactive JavaScript to build responsive web interfaces.',
        status: 'in-progress',
        estimatedTime: '3 weeks',
        aiWhy: 'Even AI engineers need to ship user-facing apps. Knowing how the web works lets you turn your Python/AI models into real products anyone can use.'
      },
      {
        id: 'm-2-3',
        title: 'Git and GitHub',
        description: 'Master version control, branching, pull requests, and maintaining a clean public code portfolio.',
        status: 'up-next',
        estimatedTime: '1 week',
        aiWhy: 'GitHub is your living engineering resume. Every hackathon and internship team collaborates using Git.'
      }
    ]
  },
  {
    id: 'phase-3',
    phaseNumber: 3,
    title: 'Create projects',
    subtitle: 'Turn theory into proof-of-work portfolio artifacts',
    color: 'violet',
    milestones: [
      {
        id: 'm-3-1',
        title: 'Personal portfolio',
        description: 'Design, build, and deploy a responsive personal developer website showcasing your story and builds.',
        status: 'up-next',
        estimatedTime: '1 week',
        aiWhy: 'Having a live URL with your name on it immediately sets a Class 10 student apart when applying for summer programs or mentorships.'
      },
      {
        id: 'm-3-2',
        title: 'AI-powered student assistant',
        description: 'Build a smart study helper using LLM APIs that summarizes notes and generates practice quizzes.',
        status: 'up-next',
        estimatedTime: '2 weeks',
        aiWhy: 'This directly bridges your interest in creativity and AI—giving you hands-on experience with prompt design, APIs, and real user utility.'
      },
      {
        id: 'm-3-3',
        title: 'Practical real-world project',
        description: 'Identify a local school or community problem in Hyderabad and build a full-stack tool to solve it.',
        status: 'up-next',
        estimatedTime: '3 weeks',
        aiWhy: 'Real problem-solving shows initiative and product thinking—qualities top engineering colleges and startups prize most.'
      }
    ]
  },
  {
    id: 'phase-4',
    phaseNumber: 4,
    title: 'Gain experience',
    subtitle: 'Collaborate, compete, and ship in public',
    color: 'emerald',
    milestones: [
      {
        id: 'm-4-1',
        title: 'Participate in hackathons',
        description: 'Join beginner-friendly student hackathons (online or in Hyderabad) to build under 24–48 hour sprints.',
        status: 'up-next',
        estimatedTime: '1 weekend',
        aiWhy: 'Hackathons compress months of learning into one weekend and connect you with ambitious peers and mentors.'
      },
      {
        id: 'm-4-2',
        title: 'Contribute to open source',
        description: 'Make your first documentation or bug-fix pull requests to beginner-friendly open-source repositories.',
        status: 'up-next',
        estimatedTime: '2 weeks',
        aiWhy: 'Reading real-world codebases teaches you production standards faster than any textbook.'
      },
      {
        id: 'm-4-3',
        title: 'Apply for internships',
        description: 'Apply for high-school/early-undergrad research internships, startup apprenticeships, or mentorship cohorts.',
        status: 'up-next',
        estimatedTime: 'Ongoing',
        aiWhy: 'Early industry exposure clarifies which engineering specialization excites you most before college.'
      }
    ]
  },
  {
    id: 'phase-5',
    phaseNumber: 5,
    title: 'Become job-ready',
    subtitle: 'Polish your narrative and launch your career',
    color: 'amber',
    milestones: [
      {
        id: 'm-5-1',
        title: 'Resume and portfolio',
        description: 'Craft a crisp, impact-driven 1-page technical resume linked to live demos and GitHub repos.',
        status: 'up-next',
        estimatedTime: '1 week',
        aiWhy: 'Clear communication of your projects ensures recruiters and admissions panels recognize your depth quickly.'
      },
      {
        id: 'm-5-2',
        title: 'Interview preparation',
        description: 'Practice explaining your system architecture, solving live coding problems, and behavioral storytelling.',
        status: 'up-next',
        estimatedTime: '4 weeks',
        aiWhy: 'Structured practice builds calm confidence when walking engineers through your thought process.'
      },
      {
        id: 'm-5-3',
        title: 'Job applications',
        description: 'Target software engineering and AI internship/role pipelines with tailored applications and referrals.',
        status: 'up-next',
        estimatedTime: 'Ongoing',
        aiWhy: 'Consistent, targeted outreach backed by a strong portfolio compounds into breakthrough opportunities.'
      }
    ]
  }
];

const INITIAL_MODULES = [
  {
    id: 'mod-python',
    title: 'Python Fundamentals',
    category: 'Core Programming',
    description: 'Master Python syntax, data structures, functions, error handling, and clean scripting patterns.',
    duration: '12 hours',
    difficulty: 'Beginner',
    progress: 75,
    skillsGained: ['Python Syntax', 'Data Structures', 'File I/O'],
    resources: [
      { title: 'Official Python.org Tutorial', url: 'https://docs.python.org/3/tutorial/', type: 'Verified Docs' },
      { title: 'Interactive Python Lists & Dicts Lab', url: '#demo-lab-python', type: 'Demo Interactive Lab' }
    ]
  },
  {
    id: 'mod-html-css',
    title: 'HTML and CSS',
    category: 'Web Foundations',
    description: 'Build accessible, responsive layouts using semantic HTML5, Flexbox, CSS Grid, and modern styling.',
    duration: '8 hours',
    difficulty: 'Beginner',
    progress: 60,
    skillsGained: ['Semantic HTML', 'Flexbox & Grid', 'Responsive Design'],
    resources: [
      { title: 'MDN Web Docs — Learn Web Development', url: 'https://developer.mozilla.org/en-US/docs/Learn', type: 'Verified Docs' },
      { title: 'Portfolio Layout Sandbox', url: '#demo-lab-css', type: 'Demo Sandbox' }
    ]
  },
  {
    id: 'mod-js',
    title: 'JavaScript Basics',
    category: 'Frontend & Logic',
    description: 'Learn DOM manipulation, ES6+ syntax, asynchronous fetch calls, and interactive UI state.',
    duration: '14 hours',
    difficulty: 'Beginner',
    progress: 25,
    skillsGained: ['ES6+ JavaScript', 'DOM Events', 'Fetch API'],
    resources: [
      { title: 'MDN JavaScript Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide', type: 'Verified Docs' },
      { title: 'Interactive Quiz App Walkthrough', url: '#demo-lab-js', type: 'Demo Guide' }
    ]
  },
  {
    id: 'mod-git',
    title: 'Git and GitHub',
    category: 'Developer Tools',
    description: 'Track code history, collaborate with branches, resolve merge conflicts, and publish repositories.',
    duration: '4 hours',
    difficulty: 'Beginner',
    progress: 20,
    skillsGained: ['Git CLI', 'GitHub Workflows', 'Markdown Docs'],
    resources: [
      { title: 'GitHub Skills Interactive Courses', url: 'https://skills.github.com/', type: 'Verified Resource' },
      { title: 'First Pull Request Simulation', url: '#demo-lab-git', type: 'Demo Exercise' }
    ]
  },
  {
    id: 'mod-ps',
    title: 'Problem Solving',
    category: 'Computer Science',
    description: 'Break complex problems into step-by-step algorithms, trace edge cases, and optimize logic.',
    duration: '10 hours',
    difficulty: 'Intermediate',
    progress: 80,
    skillsGained: ['Algorithmic Thinking', 'Pattern Recognition', 'Debugging'],
    resources: [
      { title: 'freeCodeCamp Algorithms & Data Structures', url: 'https://www.freecodecamp.org/learn/', type: 'Verified Resource' },
      { title: 'Daily 5 Logic Drills Pack', url: '#demo-lab-logic', type: 'Demo Practice Set' }
    ]
  }
];

const INITIAL_DAILY_CHECKLIST = [
  { id: 'dc-1', text: 'Complete 2 Python dictionary exercises (30 mins)', done: true, moduleTag: 'Python Fundamentals' },
  { id: 'dc-2', text: 'Build responsive hero card in HTML & CSS (25 mins)', done: false, moduleTag: 'HTML and CSS' },
  { id: 'dc-3', text: 'Solve 2 logical pattern puzzles without hints (20 mins)', done: false, moduleTag: 'Problem Solving' },
  { id: 'dc-4', text: 'Push today’s practice code to GitHub repo (10 mins)', done: false, moduleTag: 'Git and GitHub' }
];

const INITIAL_PROJECTS = [
  {
    id: 'proj-portfolio',
    title: 'Personal Portfolio Website',
    tagline: 'Your digital home base on the internet',
    description: 'Design and code a sleek, dark-mode personal portfolio showcasing your Class 10 achievements, coding journey, and interactive projects.',
    skills: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
    difficulty: 'Beginner',
    duration: '4–6 hours',
    status: 'active',
    outcomes: [
      'Structuring semantic multi-section web pages',
      'Implementing responsive mobile-first layouts',
      'Deploying a live site via GitHub Pages or Vercel'
    ],
    techStack: ['HTML5', 'Tailwind CSS / Modern CSS', 'Vanilla JS', 'GitHub Pages'],
    milestones: [
      { id: 'pm-1', text: 'Create responsive navigation bar and hero introduction', done: true },
      { id: 'pm-2', text: 'Build Skills & Projects showcase grid', done: true },
      { id: 'pm-3', text: 'Add interactive contact form with validation', done: false },
      { id: 'pm-4', text: 'Publish live repository on GitHub', done: false }
    ]
  },
  {
    id: 'proj-ai-study',
    title: 'AI Study Assistant',
    tagline: 'Smart concept explainer & flashcard generator',
    description: 'Build an AI-powered web tool where students paste textbook notes and get simplified explanations, key takeaways, and self-test quizzes.',
    skills: ['Python', 'JavaScript', 'Prompt Engineering', 'REST APIs'],
    difficulty: 'Intermediate',
    duration: '8–10 hours',
    status: 'recommended',
    outcomes: [
      'Integrating generative AI APIs safely into a student app',
      'Designing structured prompts for educational outputs',
      'Handling loading states and clean markdown rendering'
    ],
    techStack: ['Python / JS', 'Gemini API', 'HTML/CSS', 'JSON Parsing'],
    milestones: [
      { id: 'pm-2-1', text: 'Design clean note-input and study-mode selector UI', done: false },
      { id: 'pm-2-2', text: 'Write structured system prompt for quiz generation', done: false },
      { id: 'pm-2-3', text: 'Connect API response parser and flashcard flip view', done: false },
      { id: 'pm-2-4', text: 'Test with Class 10 Science & Math notes', done: false }
    ]
  },
  {
    id: 'proj-expense',
    title: 'Student Expense Tracker',
    tagline: 'Visual pocket-money & study budget manager',
    description: 'Create an interactive personal finance tracker with category filtering, monthly savings goals, and clean visual spending breakdowns.',
    skills: ['JavaScript', 'LocalStorage', 'Data Visualization'],
    difficulty: 'Beginner',
    duration: '5–7 hours',
    status: 'recommended',
    outcomes: [
      'Managing CRUD operations and browser LocalStorage persistence',
      'Calculating dynamic summaries and category percentages',
      'Building clean form inputs and accessible tables'
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript ES6', 'LocalStorage API'],
    milestones: [
      { id: 'pm-3-1', text: 'Build transaction entry form (books, snacks, transit)', done: false },
      { id: 'pm-3-2', text: 'Persist transactions in LocalStorage', done: false },
      { id: 'pm-3-3', text: 'Add category filter and monthly budget progress bar', done: false }
    ]
  },
  {
    id: 'proj-career-rec',
    title: 'Career Recommendation System',
    tagline: 'Rule-based + AI career matching engine',
    description: 'Build a mini recommendation engine in Python that scores student interests against tech roles and explains its reasoning.',
    skills: ['Python', 'Logic & Scoring', 'Data Structures'],
    difficulty: 'Intermediate',
    duration: '6–8 hours',
    status: 'recommended',
    outcomes: [
      'Designing weighted scoring algorithms in Python',
      'Structuring clean JSON datasets for career profiles',
      'Explaining algorithmic recommendations transparently'
    ],
    techStack: ['Python 3', 'JSON', 'CLI / Flask Web UI'],
    milestones: [
      { id: 'pm-4-1', text: 'Model 6 career profiles with weighted skill tags', done: false },
      { id: 'pm-4-2', text: 'Write cosine/weighted similarity scoring function', done: false },
      { id: 'pm-4-3', text: 'Generate human-readable match explanations', done: false }
    ]
  }
];

const OPPORTUNITIES_DATA = [
  {
    id: 'opp-1',
    title: 'Hyderabad Youth AI & Innovation Buildathon',
    organization: 'T-Hub Student Innovation Circle (Demo)',
    category: 'Hackathons',
    eligibility: 'Class 10–12 & First-Year Undergrads',
    location: 'Hyderabad (Hybrid / T-Hub Campus)',
    timeline: 'Indicative: Next Month • Weekend Sprint',
    skills: ['Python', 'Problem Solving', 'Pitching'],
    isDemo: true,
    summary: 'A 36-hour beginner-friendly student buildathon focused on AI for education, sustainability, and civic solutions in Telangana.',
    prepTips: ['Form a 2–4 student team', 'Prepare a 3-minute working prototype demo', 'Review Python API basics before kickoff']
  },
  {
    id: 'opp-2',
    title: 'Junior Open-Source & Python Mentorship Cohort',
    organization: 'India Youth Code Foundation (Demo)',
    category: 'Internships',
    eligibility: 'High School Students (Ages 15–18)',
    location: 'Online (Pan-India)',
    timeline: 'Indicative: Rolling Cohort • 6 Weeks',
    skills: ['Python Basics', 'Git & GitHub', 'Documentation'],
    isDemo: true,
    summary: 'Guided remote apprenticeship pairing high-school builders with software engineers to ship real open-source utilities.',
    prepTips: ['Publish at least 2 Python scripts on GitHub', 'Write a clear README for each repo', 'Demonstrate consistent weekly coding activity']
  },
  {
    id: 'opp-3',
    title: 'National Young Technologist Merit Scholarship',
    organization: 'STEM Futures India Trust (Demo)',
    category: 'Scholarships',
    eligibility: 'Class 10 Completed • 80%+ STEM Aggregate',
    location: 'Pan-India (Online Application)',
    timeline: 'Indicative: Annual Cycle',
    skills: ['Mathematics', 'Logical Thinking', 'Project Portfolio'],
    isDemo: true,
    summary: 'Supports promising Class 11–12 STEM students with laptop grants, cloud credits, and mentorship for computer science pathways.',
    prepTips: ['Compile Class 10 marksheet and project links', 'Draft a 300-word statement on why you love building technology']
  },
  {
    id: 'opp-4',
    title: 'Hands-On Generative AI & Prompt Engineering Bootcamp',
    organization: 'IIIT-H Student Tech Club Outreach (Demo)',
    category: 'Workshops',
    eligibility: 'School & Junior College Students',
    location: 'Hyderabad / Live Stream',
    timeline: 'Indicative: Saturday Workshop (4 Hours)',
    skills: ['Python Basics', 'Curiosity'],
    isDemo: true,
    summary: 'Interactive weekend workshop covering how Large Language Models work, ethical AI usage, and building a study bot.',
    prepTips: ['Bring a laptop with Python 3 installed', 'Complete the Python Fundamentals module beforehand']
  },
  {
    id: 'opp-5',
    title: 'Indian National Computing & Logic Olympiad (INCLO)',
    organization: 'Computing Education Council (Demo)',
    category: 'Competitions',
    eligibility: 'Classes 9 to 12',
    location: 'Online Proctored + Regional Centers',
    timeline: 'Indicative: Quarterly Qualifier',
    skills: ['Logical Thinking', 'Algorithms', 'Python / C++'],
    isDemo: true,
    summary: 'Algorithmic problem-solving competition testing computational thinking without requiring advanced library memorization.',
    prepTips: ['Practice array and string logic puzzles', 'Time yourself solving 5 problems in 60 minutes']
  },
  {
    id: 'opp-6',
    title: 'Frontend Web Craft Student Challenge',
    organization: 'DevCommunity Hyderabad (Demo)',
    category: 'Competitions',
    eligibility: 'All Student Builders',
    location: 'Online',
    timeline: 'Indicative: Bi-weekly Theme',
    skills: ['HTML', 'CSS', 'JavaScript'],
    isDemo: true,
    summary: 'Build and deploy a responsive single-page web experience around a social impact prompt within 7 days.',
    prepTips: ['Focus on clean typography and mobile responsiveness', 'Host your live build on GitHub Pages']
  }
];

const INITIAL_WEEKLY_PLAN = [
  { id: 'wp-mon', day: 'MONDAY', task: 'Python fundamentals — loops, functions & practice drills', done: true },
  { id: 'wp-tue', day: 'TUESDAY', task: 'Practice 5 coding problems on arrays & logic', done: true },
  { id: 'wp-wed', day: 'WEDNESDAY', task: 'Learn HTML and CSS — responsive card layouts', done: false },
  { id: 'wp-thu', day: 'THURSDAY', task: 'Build a portfolio section showcasing your calculator CLI', done: false },
  { id: 'wp-fri', day: 'FRIDAY', task: 'GitHub practice — commit, branch & write a clean README', done: false },
  { id: 'wp-sat', day: 'SATURDAY', task: 'Work on an AI mini project (AI Study Assistant)', done: false },
  { id: 'wp-sun', day: 'SUNDAY', task: 'Review progress and plan next week with CareerOS Agent', done: false }
];

const WEEKLY_ACTIVITY_CHART_DATA = [
  { day: 'Mon', hours: 1.8, tasks: 3 },
  { day: 'Tue', hours: 2.2, tasks: 4 },
  { day: 'Wed', hours: 1.5, tasks: 2 },
  { day: 'Thu', hours: 2.5, tasks: 4 },
  { day: 'Fri', hours: 2.0, tasks: 3 },
  { day: 'Sat', hours: 3.1, tasks: 5 },
  { day: 'Sun', hours: 1.6, tasks: 2 }
];

const ASSESSMENT_QUESTIONS = [
  {
    id: 'q1',
    stepTitle: 'Subjects & Curiosity',
    question: 'What subjects do you naturally enjoy exploring?',
    options: [
      { id: 'math', label: 'Mathematics & Logic', desc: 'Patterns, puzzles, proofs, and structured reasoning', weights: { swe: 2, ai: 3, design: 0, data: 3 } },
      { id: 'cs', label: 'Computer Science & Coding', desc: 'How software, apps, and algorithms work under the hood', weights: { swe: 3, ai: 3, design: 1, data: 2 } },
      { id: 'art', label: 'Art, Media & Visual Design', desc: 'Typography, color, storytelling, and human aesthetics', weights: { swe: 0, ai: 0, design: 4, data: 1 } },
      { id: 'econ', label: 'Economics & Real-World Systems', desc: 'Understanding trends, decisions, and measurable impact', weights: { swe: 1, ai: 1, design: 1, data: 4 } }
    ]
  },
  {
    id: 'q2',
    stepTitle: 'Energizing Activities',
    question: 'What kind of activities excite you the most?',
    options: [
      { id: 'build', label: 'Building apps & digital tools', desc: 'Turning an idea on paper into working software', weights: { swe: 4, ai: 2, design: 2, data: 1 } },
      { id: 'ai-exp', label: 'Experimenting with smart AI tools', desc: 'Teaching machines to recognize patterns and assist people', weights: { swe: 2, ai: 4, design: 1, data: 2 } },
      { id: 'ui-craft', label: 'Designing clean, intuitive interfaces', desc: 'Making apps effortless, beautiful, and enjoyable to use', weights: { swe: 1, ai: 0, design: 4, data: 0 } },
      { id: 'patterns', label: 'Finding hidden patterns in numbers', desc: 'Turning messy tables and charts into clear insights', weights: { swe: 1, ai: 2, design: 0, data: 4 } }
    ]
  },
  {
    id: 'q3',
    stepTitle: 'Working Mode',
    question: 'Do you prefer creating, analysing, designing, or helping?',
    options: [
      { id: 'creating', label: 'Creating & Engineering Systems', desc: 'Architecting reliable code and scalable products', weights: { swe: 4, ai: 3, design: 1, data: 1 } },
      { id: 'analysing', label: 'Analysing Data & Deep Logic', desc: 'Investigating why things happen and optimizing models', weights: { swe: 2, ai: 3, design: 0, data: 4 } },
      { id: 'designing', label: 'Designing Human Experiences', desc: 'Crafting wireframes, interactions, and visual polish', weights: { swe: 1, ai: 0, design: 4, data: 0 } },
      { id: 'helping', label: 'Helping & Empowering Users', desc: 'Building practical tools that solve everyday student problems', weights: { swe: 3, ai: 2, design: 3, data: 2 } }
    ]
  },
  {
    id: 'q4',
    stepTitle: 'Preferred Environment',
    question: 'Which working environment sounds most inspiring to you?',
    options: [
      { id: 'startup', label: 'Fast-paced tech startups', desc: 'Shipping new product features rapidly in small teams', weights: { swe: 4, ai: 2, design: 3, data: 1 } },
      { id: 'ailab', label: 'Research & AI innovation labs', desc: 'Pushing boundaries with intelligent models and experiments', weights: { swe: 2, ai: 4, design: 0, data: 2 } },
      { id: 'studio', label: 'Creative product & design studios', desc: 'Collaborating closely on brand, UX, and interactive prototypes', weights: { swe: 1, ai: 0, design: 4, data: 1 } },
      { id: 'strategy', label: 'Data-driven product & strategy teams', desc: 'Guiding big product decisions with clear evidence', weights: { swe: 1, ai: 2, design: 1, data: 4 } }
    ]
  },
  {
    id: 'q5',
    stepTitle: 'Long-Term Vision',
    question: 'What are your long-term interests over the next 3–5 years?',
    options: [
      { id: 'lt-ai', label: 'Artificial Intelligence & Intelligent Assistants', desc: 'Building smart agents, ML models, and next-gen AI tools', weights: { swe: 2, ai: 4, design: 0, data: 2 } },
      { id: 'lt-swe', label: 'Full-Stack Software Engineering', desc: 'Creating world-class web and mobile applications', weights: { swe: 4, ai: 2, design: 2, data: 1 } },
      { id: 'lt-ux', label: 'Human-Centered Digital Product Design', desc: 'Shaping how millions interact with technology', weights: { swe: 1, ai: 0, design: 4, data: 1 } },
      { id: 'lt-data', label: 'Data Science & Quantitative Analytics', desc: 'Solving complex societal and business puzzles with data', weights: { swe: 1, ai: 2, design: 0, data: 4 } }
    ]
  }
];

const CAREER_PROFILES = [
  {
    id: 'ai-engineer',
    key: 'ai',
    title: 'AI / Machine Learning Engineer',
    badge: 'Top Fit for Tech + Problem Solving',
    icon: Cpu,
    accent: 'violet',
    description: 'Design, train, and integrate intelligent models—from LLM-powered student assistants to computer vision and predictive systems.',
    whyTemplate: 'Matches your curiosity in technology, logical problem-solving, and building smart tools that adapt to users.',
    skillsRequired: ['Python', 'Linear Algebra & Probability', 'Data Structures', 'LLM APIs & PyTorch', 'Git'],
    educationPathways: [
      'Class 11–12: MPC (Maths, Physics, Chemistry) + Computer Science',
      'Undergraduate: B.Tech in Computer Science / AI & Data Science (IIITs, IITs, NITs, top state colleges)',
      'Parallel Track: Open-source AI projects, Kaggle beginner challenges & hackathons'
    ],
    prepLevel: 'Moderate–High (Strong Python & Math foundation)',
    firstStep: 'Finish Python Fundamentals and build the AI Study Assistant in Project Studio.',
    alternatives: ['Applied AI Product Developer', 'Data Scientist', 'Robotics Software Engineer']
  },
  {
    id: 'software-engineer',
    key: 'swe',
    title: 'Software Engineer',
    badge: 'Versatile Core Engineering Path',
    icon: Terminal,
    accent: 'blue',
    description: 'Architect, build, and scale web applications, backend APIs, developer tools, and reliable software systems used every day.',
    whyTemplate: 'Aligns strongly with your desire to create practical solutions, write clean code, and turn creative ideas into working apps.',
    skillsRequired: ['Python / JavaScript', 'HTML & CSS', 'Data Structures & Algorithms', 'Git & GitHub', 'System Basics'],
    educationPathways: [
      'Class 11–12: MPC with Computer Science / Informatics Practices',
      'Undergraduate: B.Tech / B.E. in Computer Science or B.Sc. Computer Science',
      'Parallel Track: Personal portfolio, full-stack web apps, and student hackathons'
    ],
    prepLevel: 'Moderate (Consistent coding & project building)',
    firstStep: 'Complete your Personal Portfolio Website and push it to GitHub.',
    alternatives: ['Full-Stack Web Developer', 'Mobile App Developer', 'Cloud / DevOps Engineer']
  },
  {
    id: 'ui-ux-designer',
    key: 'design',
    title: 'UI/UX Product Designer',
    badge: 'Creative + Technical Bridge',
    icon: Palette,
    accent: 'cyan',
    description: 'Research user needs, design intuitive interfaces, and craft interactive prototypes that make complex technology feel simple.',
    whyTemplate: 'Connects with your creative instincts and interest in shaping clean, human-friendly digital experiences.',
    skillsRequired: ['Figma & Wireframing', 'Visual Hierarchy & Typography', 'User Research', 'HTML/CSS Basics', 'Prototyping'],
    educationPathways: [
      'Class 11–12: Any stream (MPC or Humanities with Design/CS electives)',
      'Undergraduate: B.Des (NID, IIT Bombay IDC, IIITDM) or B.Tech with HCI specialization',
      'Parallel Track: Redesigning student apps and building interactive frontend prototypes'
    ],
    prepLevel: 'Accessible (Portfolio & design thinking driven)',
    firstStep: 'Redesign the interface of your Personal Portfolio with clear visual hierarchy.',
    alternatives: ['Frontend Design Engineer', 'Product Manager', 'Interactive Media Designer']
  },
  {
    id: 'data-analyst',
    key: 'data',
    title: 'Data Analyst',
    badge: 'Analytical & Evidence Driven',
    icon: BarChart3,
    accent: 'emerald',
    description: 'Collect, clean, and visualize datasets to uncover actionable patterns that help organizations make smarter decisions.',
    whyTemplate: 'Leverages your logical reasoning and curiosity for turning raw information into structured clarity.',
    skillsRequired: ['Python (Pandas)', 'SQL', 'Statistics & Excel', 'Data Visualization', 'Critical Thinking'],
    educationPathways: [
      'Class 11–12: MPC or Commerce with Mathematics & Computer Science',
      'Undergraduate: B.Tech, B.Sc. Data Science / Statistics, or Economics + Computing',
      'Parallel Track: Analyzing public Indian datasets (education, sports, climate) in Python'
    ],
    prepLevel: 'Accessible–Moderate (Strong quantitative & SQL/Python skills)',
    firstStep: 'Build the Student Expense Tracker and visualize spending categories.',
    alternatives: ['Business Intelligence Engineer', 'Data Scientist', 'Quantitative Researcher']
  }
];

const INITIAL_CHAT_HISTORY = [
  {
    id: 'msg-welcome',
    sender: 'ai',
    mode: 'CareerOS Context Engine',
    timestamp: 'Just now',
    text: "Hi Arjun! I'm your personal career companion. I've reviewed your goals and progress. Let's plan your next move.",
    highlights: [
      'Profile synced: Class 10 Completed • Hyderabad, India',
      'Current Readiness: 32/100 with a 5-day learning streak 🔥',
      'Next high-leverage move: Finish Python Fundamentals (75% done) & start your AI Study Assistant'
    ]
  }
];

const SUGGESTED_PROMPTS = [
  'What should I do next?',
  'What should I learn this week?',
  'Which career suits my interests?',
  'Suggest a project for my current skills.',
  'How can I prepare for my first internship?',
  'Am I on track with my roadmap?'
];

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

function computeReadinessScore(roadmap, modules, projects, weeklyPlan, assessmentDone) {
  const allMilestones = roadmap.flatMap((p) => p.milestones);
  const completedMilestones = allMilestones.filter((m) => m.status === 'completed').length;
  const milestonePoints = Math.round((completedMilestones / Math.max(allMilestones.length, 1)) * 35);

  const avgModuleProgress =
    modules.reduce((acc, m) => acc + m.progress, 0) / Math.max(modules.length, 1);
  const modulePoints = Math.round((avgModuleProgress / 100) * 30);

  const completedProjects = projects.filter((p) => p.status === 'completed').length + 1; // +1 for Basic Calculator CLI
  const activeProjects = projects.filter((p) => p.status === 'active').length;
  const projectPoints = Math.min(20, completedProjects * 7 + activeProjects * 3);

  const completedWeekly = weeklyPlan.filter((w) => w.done).length;
  const weeklyPoints = Math.round((completedWeekly / Math.max(weeklyPlan.length, 1)) * 10);

  const assessmentPoints = assessmentDone ? 5 : 0;

  // Starts right around 32 on initial Arjun state!
  return Math.min(100, Math.max(12, milestonePoints + modulePoints + projectPoints + weeklyPoints + assessmentPoints));
}

function generateContextualAIResponse(promptText, state) {
  const { profile, roadmap, learningModules, projects, weeklyPlan, assessmentCompleted } = state;
  const q = promptText.toLowerCase();

  const allMilestones = roadmap.flatMap((p) => p.milestones);
  const completedMilestones = allMilestones.filter((m) => m.status === 'completed');
  const nextMilestone = allMilestones.find((m) => m.status !== 'completed');
  const lowestModule = [...learningModules].sort((a, b) => a.progress - b.progress)[0];
  const inProgressModule =
    learningModules.find((m) => m.progress > 0 && m.progress < 100) || lowestModule;
  const activeProj = projects.find((p) => p.status === 'active');
  const recommendedProj = projects.find((p) => p.status === 'recommended') || projects[0];
  const pendingWeekly = weeklyPlan.filter((w) => !w.done);
  const readiness = computeReadinessScore(
    roadmap,
    learningModules,
    projects,
    weeklyPlan,
    assessmentCompleted
  );

  if (q.includes('learn this week') || q.includes('study')) {
    return {
      text: `Here is your focused learning priority for this week, ${profile.name.split(' ')[0]}:`,
      highlights: [
        `1. Push "${inProgressModule.title}" from ${inProgressModule.progress}% to 100% — you're already close and it unlocks AI API scripting.`,
        `2. Build foundational fluency in "${lowestModule.title}" (${lowestModule.progress}% complete) so you can publish your code cleanly.`,
        `3. Complete your ${pendingWeekly.length} remaining tasks in your Weekly Action Plan (${pendingWeekly
          .slice(0, 2)
          .map((t) => t.day)
          .join(', ')}).`
      ],
      why: `Because you've completed Class 10 and prefer ${profile.learningStyle.toLowerCase()}, pairing short 30-minute drills with hands-on mini builds keeps your ${profile.streak}-day streak effortless.`,
      actionLabel: 'Open Learning Hub',
      actionTab: 'learning'
    };
  }

  if (q.includes('career') || q.includes('suits')) {
    return {
      text: `Based on your interests in ${profile.interests.join(', ')} and your current career direction (${profile.careerGoal}), two paths stand out strongly:`,
      highlights: [
        'Primary Match — AI / Machine Learning Engineer: Combines Python logic, mathematical problem-solving, and creative product building.',
        'Strong Parallel Path — Software Engineer: Gives you full-stack web skills so you can turn AI models into usable apps.',
        assessmentCompleted
          ? 'You have already completed the Career Discovery Assessment — your roadmap is aligned to your selections.'
          : 'Tip: Run the 5-step Discover Career assessment to compare match scores across 4 tech roles.'
      ],
      why: 'After Class 10 in India, choosing MPC + Computer Science in Class 11–12 keeps both Software Engineering and AI/ML pathways wide open while you validate your interest through small builds.',
      actionLabel: assessmentCompleted ? 'Review Career Matches' : 'Take 5-Step Assessment',
      actionTab: 'discover'
    };
  }

  if (q.includes('project') || q.includes('build')) {
    const targetProj = recommendedProj || activeProj;
    return {
      text: `With your current skills (${profile.skills.join(', ')}), you are ready to build "${targetProj.title}":`,
      highlights: [
        `Why it fits right now: ${targetProj.description}`,
        `Core Skills Practiced: ${targetProj.skills.join(' • ')} (${targetProj.duration})`,
        activeProj
          ? `You also have "${activeProj.title}" active — finish its remaining milestones to boost your Career Readiness Score (${readiness}/100).`
          : 'Starting this project adds structured build milestones directly to your workspace.'
      ],
      why: 'Admissions panels, hackathon judges, and mentors look for proof-of-work over certificates. Shipping one AI-assisted tool after Class 10 puts you ahead of 95% of peers.',
      actionLabel: 'Open Project Studio',
      actionTab: 'projects'
    };
  }

  if (q.includes('internship') || q.includes('opportunity') || q.includes('hackathon')) {
    return {
      text: `As a Class 10 graduate in ${profile.location}, here is your realistic 3-step bridge to your first internship or mentorship cohort:`,
      highlights: [
        'Step 1 (Weeks 1–3): Publish 2 clean repositories on GitHub (your Personal Portfolio + AI Study Assistant) with clear READMEs.',
        'Step 2 (Weeks 4–6): Enter a beginner student hackathon (like the Hyderabad Youth AI Buildathon in Opportunity Radar) to gain team shipping experience.',
        'Step 3 (Weeks 6+): Apply to high-school open-source mentorship cohorts and early-stage startup apprenticeships.'
      ],
      why: 'Early tech internships for school students evaluate curiosity, GitHub consistency, and ability to explain a working project rather than advanced degrees.',
      actionLabel: 'Explore Opportunity Radar',
      actionTab: 'opportunities'
    };
  }

  if (q.includes('on track') || q.includes('roadmap') || q.includes('progress')) {
    return {
      text: `Yes — you are off to a strong start! Your Career Readiness Score is currently ${readiness}/100.`,
      highlights: [
        `Completed Milestones: ${completedMilestones.length} of ${allMilestones.length} across your 5-phase roadmap.`,
        `Active Streak: ${profile.streak} days of consistent momentum.`,
        nextMilestone
          ? `Immediate Roadmap Focus: "${nextMilestone.title}" (${nextMilestone.estimatedTime}).`
          : 'All roadmap milestones completed — ready for advanced specialization!'
      ],
      why: 'Most students wait until their second year of college to start building a roadmap. Starting right after Class 10 gives you a multi-year compounding advantage.',
      actionLabel: 'View Full Roadmap',
      actionTab: 'roadmap'
    };
  }

  // Default: "What should I do next?" or general guidance
  return {
    text: `Here is your personalized 3-step action plan right now, ${profile.name.split(' ')[0]} (Readiness: ${readiness}/100):`,
    highlights: [
      `1. Complete "${inProgressModule.title}" (${inProgressModule.progress}% done) in Learning Hub to solidify your core foundation.`,
      nextMilestone
        ? `2. Check off your next roadmap milestone: "${nextMilestone.title}".`
        : '2. Review your completed roadmap phases.',
      `3. Move "${recommendedProj ? recommendedProj.title : 'AI Study Assistant'}" from idea to working prototype in Project Studio.`
    ],
    why: `This sequence directly connects your ${profile.interests.join(' & ').toLowerCase()} interests to tangible proof-of-work for ${profile.careerGoal}.`,
    actionLabel: 'Go to Next Milestone',
    actionTab: 'roadmap'
  };
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Load persisted state or initialize Arjun's demo persona
  const [appState, setAppState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.profile && parsed.roadmap) {
          return parsed;
        }
      }
    } catch (e) {
      // Fallback safely to default demo state
    }
    return {
      profile: INITIAL_PROFILE,
      assessmentCompleted: false,
      assessmentAnswers: {},
      roadmap: INITIAL_ROADMAP,
      learningModules: INITIAL_MODULES,
      dailyChecklist: INITIAL_DAILY_CHECKLIST,
      projects: INITIAL_PROJECTS,
      savedOpportunityIds: ['opp-1'],
      weeklyPlan: INITIAL_WEEKLY_PLAN,
      chatHistory: INITIAL_CHAT_HISTORY,
      welcomeSeen: false
    };
  });

  // UI Navigation & Overlay State
  const [activeTab, setActiveTab] = useState('overview');
  const [showLandingPage, setShowLandingPage] = useState(false);
  const [showWelcomeModal, setShowWelcomeModal] = useState(() => !appState.welcomeSeen);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [judgeDrawerOpen, setJudgeDrawerOpen] = useState(false);

  // Top Bar Search & Notifications
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  // Interactive Modals / Drawers
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [selectedOpportunityId, setSelectedOpportunityId] = useState(null);
  const [aiWhyMilestone, setAiWhyMilestone] = useState(null);

  // Toast Notification Queue
  const [toast, setToast] = useState(null);

  // Persist to LocalStorage whenever appState changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch (e) {
      // Ignore storage quota issues
    }
  }, [appState]);

  const triggerToast = (message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  // Computed KPI Metrics
  const readinessScore = useMemo(
    () =>
      computeReadinessScore(
        appState.roadmap,
        appState.learningModules,
        appState.projects,
        appState.weeklyPlan,
        appState.assessmentCompleted
      ),
    [
      appState.roadmap,
      appState.learningModules,
      appState.projects,
      appState.weeklyPlan,
      appState.assessmentCompleted
    ]
  );

  const allMilestones = useMemo(
    () => appState.roadmap.flatMap((phase) => phase.milestones),
    [appState.roadmap]
  );
  const completedMilestonesCount = useMemo(
    () => allMilestones.filter((m) => m.status === 'completed').length,
    [allMilestones]
  );
  const activeMilestonesCount = useMemo(
    () => allMilestones.filter((m) => m.status !== 'completed').length,
    [allMilestones]
  );
  const projectsCompletedCount = useMemo(
    () =>
      appState.projects.filter((p) => p.status === 'completed').length +
      appState.profile.completedProjectsHistory.length,
    [appState.projects, appState.profile.completedProjectsHistory]
  );

  // 8-Step Judge Demo Journey Tracker
  const judgeSteps = useMemo(() => {
    const hasSelectedCareer = !appState.profile.careerGoal.startsWith('Unsure');
    const anyChecklistDone =
      appState.dailyChecklist.filter((i) => i.done).length > 1 ||
      appState.learningModules.some((m) => m.progress === 100);
    const anyProjectStarted = appState.projects.some(
      (p) => p.id !== 'proj-portfolio' && (p.status === 'active' || p.status === 'completed')
    );
    const anyOppSaved = appState.savedOpportunityIds.length > 0;
    const agentAsked = appState.chatHistory.length > 1;

    return [
      {
        step: 1,
        title: "Arjun's initial profile & career confusion",
        done: true,
        tab: 'overview',
        actionText: 'View Dashboard'
      },
      {
        step: 2,
        title: 'Complete the 5-step interest assessment',
        done: appState.assessmentCompleted,
        tab: 'discover',
        actionText: 'Open Assessment'
      },
      {
        step: 3,
        title: 'Select AI / Software Engineering direction',
        done: hasSelectedCareer,
        tab: 'discover',
        actionText: 'Choose Career'
      },
      {
        step: 4,
        title: 'Explore & customize the career roadmap',
        done: completedMilestonesCount >= 3,
        tab: 'roadmap',
        actionText: 'Open Roadmap'
      },
      {
        step: 5,
        title: 'Complete a learning task in Learning Hub',
        done: anyChecklistDone,
        tab: 'learning',
        actionText: 'Open Learning Hub'
      },
      {
        step: 6,
        title: 'Start a recommended project in Project Studio',
        done: anyProjectStarted,
        tab: 'projects',
        actionText: 'Open Studio'
      },
      {
        step: 7,
        title: 'Discover & save an opportunity in Radar',
        done: anyOppSaved,
        tab: 'opportunities',
        actionText: 'Open Radar'
      },
      {
        step: 8,
        title: 'Ask CareerOS Agent: "What should I do next?"',
        done: agentAsked,
        tab: 'agent',
        actionText: 'Ask Agent'
      }
    ];
  }, [
    appState.profile.careerGoal,
    appState.assessmentCompleted,
    completedMilestonesCount,
    appState.dailyChecklist,
    appState.learningModules,
    appState.projects,
    appState.savedOpportunityIds,
    appState.chatHistory.length
  ]);

  // Global Search Results
  const globalSearchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results = [];

    appState.learningModules.forEach((m) => {
      if (m.title.toLowerCase().includes(q) || m.description.toLowerCase().includes(q)) {
        results.push({ type: 'Module', title: m.title, subtitle: `${m.progress}% complete`, tab: 'learning' });
      }
    });
    appState.projects.forEach((p) => {
      if (p.title.toLowerCase().includes(q) || p.skills.some((s) => s.toLowerCase().includes(q))) {
        results.push({ type: 'Project', title: p.title, subtitle: p.difficulty, tab: 'projects' });
      }
    });
    OPPORTUNITIES_DATA.forEach((o) => {
      if (o.title.toLowerCase().includes(q) || o.category.toLowerCase().includes(q)) {
        results.push({ type: 'Opportunity', title: o.title, subtitle: o.category, tab: 'opportunities' });
      }
    });
    allMilestones.forEach((ms) => {
      if (ms.title.toLowerCase().includes(q)) {
        results.push({ type: 'Milestone', title: ms.title, subtitle: ms.status, tab: 'roadmap' });
      }
    });

    return results.slice(0, 7);
  }, [searchQuery, appState.learningModules, appState.projects, allMilestones]);

  // Handlers
  const handleResetDemo = () => {
    const freshState = {
      profile: INITIAL_PROFILE,
      assessmentCompleted: false,
      assessmentAnswers: {},
      roadmap: INITIAL_ROADMAP,
      learningModules: INITIAL_MODULES,
      dailyChecklist: INITIAL_DAILY_CHECKLIST,
      projects: INITIAL_PROJECTS,
      savedOpportunityIds: ['opp-1'],
      weeklyPlan: INITIAL_WEEKLY_PLAN,
      chatHistory: INITIAL_CHAT_HISTORY,
      welcomeSeen: true
    };
    setAppState(freshState);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(freshState));
    setActiveTab('overview');
    triggerToast('Arjun Kumar demo profile & progress restored!');
  };

  const handleToggleMilestone = (phaseId, milestoneId) => {
    setAppState((prev) => {
      const updatedRoadmap = prev.roadmap.map((phase) => {
        if (phase.id !== phaseId) return phase;
        return {
          ...phase,
          milestones: phase.milestones.map((m) => {
            if (m.id !== milestoneId) return m;
            const nextStatus = m.status === 'completed' ? 'up-next' : 'completed';
            triggerToast(
              nextStatus === 'completed'
                ? `Milestone completed: "${m.title}" (+Readiness)`
                : `Milestone marked incomplete: "${m.title}"`
            );
            return { ...m, status: nextStatus };
          })
        };
      });
      return { ...prev, roadmap: updatedRoadmap };
    });
  };

  const handleSelectCareerGoal = (careerObj) => {
    setAppState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        careerGoal: careerObj.title,
        selectedCareerId: careerObj.id
      }
    }));
    triggerToast(`Primary Career Goal set to ${careerObj.title}!`);
  };

  const handleStartProject = (projectId) => {
    setAppState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === projectId && p.status === 'recommended' ? { ...p, status: 'active' } : p
      )
    }));
    setSelectedProjectId(projectId);
    triggerToast('Project added to your Active Studio!');
  };

  const handleToggleProjectMilestone = (projectId, pmId) => {
    setAppState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => {
        if (p.id !== projectId) return p;
        const updatedMs = p.milestones.map((pm) =>
          pm.id === pmId ? { ...pm, done: !pm.done } : pm
        );
        const allDone = updatedMs.every((pm) => pm.done);
        return {
          ...p,
          milestones: updatedMs,
          status: allDone ? 'completed' : p.status === 'recommended' ? 'active' : p.status
        };
      })
    }));
  };

  const handleCompleteProject = (projectId) => {
    setAppState((prev) => ({
      ...prev,
      projects: prev.projects.map((p) =>
        p.id === projectId
          ? { ...p, status: 'completed', milestones: p.milestones.map((m) => ({ ...m, done: true })) }
          : p
      )
    }));
    triggerToast('Project marked Completed! Career Readiness boosted.');
  };

  const handleToggleSaveOpportunity = (oppId) => {
    setAppState((prev) => {
      const exists = prev.savedOpportunityIds.includes(oppId);
      const updated = exists
        ? prev.savedOpportunityIds.filter((id) => id !== oppId)
        : [...prev.savedOpportunityIds, oppId];
      triggerToast(exists ? 'Removed from saved opportunities' : 'Saved to your Opportunity Radar!');
      return { ...prev, savedOpportunityIds: updated };
    });
  };

  const handleToggleWeeklyTask = (taskId) => {
    setAppState((prev) => ({
      ...prev,
      weeklyPlan: prev.weeklyPlan.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t))
    }));
  };

  const handleRegenerateWeeklyPlan = () => {
    const goal = appState.profile.careerGoal;
    const isDesign = goal.toLowerCase().includes('design');
    const isData = goal.toLowerCase().includes('data');

    const regenerated = isDesign
      ? [
          { id: 'wp-mon', day: 'MONDAY', task: 'Analyze 3 top student app interfaces & typography', done: false },
          { id: 'wp-tue', day: 'TUESDAY', task: 'Sketch low-fidelity wireframes for AI Study Assistant', done: false },
          { id: 'wp-wed', day: 'WEDNESDAY', task: 'Practice responsive CSS Grid & glassmorphism cards', done: false },
          { id: 'wp-thu', day: 'THURSDAY', task: 'Build interactive portfolio hero section in HTML/CSS', done: false },
          { id: 'wp-fri', day: 'FRIDAY', task: 'Push UI components & style guide to GitHub', done: false },
          { id: 'wp-sat', day: 'SATURDAY', task: 'User-test your study app flow with 2 classmates', done: false },
          { id: 'wp-sun', day: 'SUNDAY', task: 'Review design progress & plan next week', done: false }
        ]
      : isData
      ? [
          { id: 'wp-mon', day: 'MONDAY', task: 'Python lists, dictionaries & CSV data parsing', done: false },
          { id: 'wp-tue', day: 'TUESDAY', task: 'Solve 5 quantitative & pattern logic problems', done: false },
          { id: 'wp-wed', day: 'WEDNESDAY', task: 'Explore Student Expense Tracker data categories', done: false },
          { id: 'wp-thu', day: 'THURSDAY', task: 'Build visual summary bars in JavaScript', done: false },
          { id: 'wp-fri', day: 'FRIDAY', task: 'Document dataset insights in a GitHub README', done: false },
          { id: 'wp-sat', day: 'SATURDAY', task: 'Prototype Career Recommendation scoring weights', done: false },
          { id: 'wp-sun', day: 'SUNDAY', task: 'Review weekly analytics & set next targets', done: false }
        ]
      : [
          { id: 'wp-mon', day: 'MONDAY', task: 'Python functions, dictionaries & API JSON basics', done: false },
          { id: 'wp-tue', day: 'TUESDAY', task: 'Solve 5 algorithmic & logical thinking problems', done: false },
          { id: 'wp-wed', day: 'WEDNESDAY', task: 'JavaScript DOM & async fetch fundamentals', done: false },
          { id: 'wp-thu', day: 'THURSDAY', task: 'Ship contact & projects section on Personal Portfolio', done: false },
          { id: 'wp-fri', day: 'FRIDAY', task: 'Git branching & clean commit practice on GitHub', done: false },
          { id: 'wp-sat', day: 'SATURDAY', task: 'Build quiz prompt logic for AI Study Assistant', done: false },
          { id: 'wp-sun', day: 'SUNDAY', task: 'Review readiness score & plan next week with AI', done: false }
        ];

    setAppState((prev) => ({ ...prev, weeklyPlan: regenerated }));
    triggerToast(`Weekly Action Plan regenerated for ${goal}!`);
  };

  // Navigation Items
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'discover', label: 'Discover Career', icon: Compass },
    { id: 'roadmap', label: 'My Roadmap', icon: Map },
    { id: 'learning', label: 'Learning Hub', icon: BookOpen },
    { id: 'projects', label: 'Project Studio', icon: Code2 },
    { id: 'opportunities', label: 'Opportunity Radar', icon: Radar },
    { id: 'agent', label: 'AI Career Agent', icon: Bot, badge: 'AI' },
    { id: 'profile', label: 'My Profile', icon: User }
  ];

  // If Landing Page View is active
  if (showLandingPage) {
    return (
      <LandingPageView
        onEnterApp={(targetTab = 'overview') => {
          setShowLandingPage(false);
          setActiveTab(targetTab);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#080c17] text-slate-100 flex flex-col lg:flex-row selection:bg-violet-500/30 selection:text-violet-200">
      {/* Ambient Background Glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-600/15 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 right-0 w-[30rem] h-[30rem] bg-violet-600/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px]" />
      </div>

      {/* Mobile Sidebar Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* LEFT SIDEBAR NAVIGATION */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-72 bg-slate-950/90 backdrop-blur-xl border-r border-slate-800/80 flex flex-col transition-transform duration-300 ease-out ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
          <button
            onClick={() => setActiveTab('overview')}
            className="flex items-center gap-3 text-left group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-violet-600 to-cyan-500 p-[1px] shadow-lg shadow-violet-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-violet-400 group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-lg tracking-tight text-white">CareerOS</span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-violet-500/20 text-violet-300 border border-violet-500/30">
                  AI
                </span>
              </div>
              <p className="text-[11px] text-slate-400">Your potential deserves a plan.</p>
            </div>
          </button>

          <button
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            aria-label="Close navigation"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600/25 via-violet-600/20 to-transparent text-white border border-violet-500/30 shadow-sm shadow-violet-500/10'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/80 border border-transparent'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-violet-400' : 'text-slate-400 group-hover:text-slate-200'
                    }`}
                  />
                  {item.label}
                </span>
                {item.badge && (
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-sm">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Bottom Readiness & Landing Toggle */}
        <div className="p-4 border-t border-slate-800/80 space-y-3">
          <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800/80">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-slate-400 font-medium">Career Readiness</span>
              <span className="text-emerald-400 font-bold">{readinessScore}/100</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-400 transition-all duration-500"
                style={{ width: `${readinessScore}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-400 mt-2 truncate">
              Goal: <span className="text-slate-200">{appState.profile.careerGoal}</span>
            </p>
          </div>

          <button
            onClick={() => setShowLandingPage(true)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white bg-slate-900/80 hover:bg-slate-800/80 border border-slate-800 transition-colors"
          >
            <Globe className="w-3.5 h-3.5 text-cyan-400" />
            View Public Landing Page
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT SHELL */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        {/* TOP HEADER BAR */}
        <header className="sticky top-0 z-30 h-16 bg-slate-950/75 backdrop-blur-xl border-b border-slate-800/80 px-4 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 max-w-xl">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Global Search Field */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search skills, projects, hackathons, milestones..."
                className="w-full bg-slate-900/80 border border-slate-800 focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/20 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}

              {/* Instant Search Dropdown */}
              {searchFocused && searchQuery.trim() && (
                <div className="absolute left-0 right-0 mt-2 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-50">
                  {globalSearchResults.length === 0 ? (
                    <div className="p-4 text-xs text-slate-400 text-center">
                      No matching resources found for "{searchQuery}"
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-800/80">
                      {globalSearchResults.map((res, idx) => (
                        <button
                          key={idx}
                          onMouseDown={() => {
                            setActiveTab(res.tab);
                            setSearchQuery('');
                          }}
                          className="w-full px-4 py-2.5 text-left hover:bg-slate-800/70 flex items-center justify-between transition-colors"
                        >
                          <div>
                            <p className="text-sm font-medium text-white">{res.title}</p>
                            <p className="text-xs text-slate-400">{res.subtitle}</p>
                          </div>
                          <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-violet-500/15 text-violet-300 border border-violet-500/25">
                            {res.type}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Header Controls */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Judge Demo Tour Pill */}
            <button
              onClick={() => setJudgeDrawerOpen((v) => !v)}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 text-indigo-300 text-xs font-semibold transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Demo Guide ({judgeSteps.filter((s) => s.done).length}/8)</span>
            </button>

            {/* Current Learning Streak */}
            <div
              title="Current learning streak"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-semibold"
            >
              <Flame className="w-4 h-4 text-amber-400 fill-amber-400/20" />
              <span>{appState.profile.streak} Days</span>
            </div>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setNotificationsOpen((v) => !v)}
                className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white relative transition-colors"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                <span className="w-2 h-2 rounded-full bg-cyan-400 absolute top-1.5 right-1.5" />
              </button>

              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-3 z-50">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                      CareerOS Alerts
                    </span>
                    <button
                      onClick={() => setNotificationsOpen(false)}
                      className="text-xs text-slate-400 hover:text-white"
                    >
                      Close
                    </button>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
                      <p className="font-semibold text-emerald-400">5-Day Learning Streak! 🔥</p>
                      <p className="text-slate-400 mt-0.5">
                        Keep going! Completing 1 Python exercise today maintains your streak.
                      </p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80">
                      <p className="font-semibold text-cyan-400">Opportunity Match in Hyderabad</p>
                      <p className="text-slate-400 mt-0.5">
                        Hyderabad Youth AI & Innovation Buildathon matches your Python & logic skills.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Student Avatar */}
            <button
              onClick={() => setActiveTab('profile')}
              className="flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-xl bg-slate-900/80 hover:bg-slate-800/90 border border-slate-800 transition-colors"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center font-bold text-xs text-white shadow-inner">
                {appState.profile.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-semibold text-white leading-tight">
                  {appState.profile.name}
                </p>
                <p className="text-[10px] text-slate-400 leading-tight">
                  {appState.profile.education}
                </p>
              </div>
            </button>
          </div>
        </header>

        {/* COLLAPSIBLE JUDGE DEMO JOURNEY BANNER / DRAWER */}
        {judgeDrawerOpen && (
          <div className="bg-slate-900/95 border-b border-indigo-500/30 px-4 lg:px-8 py-4 backdrop-blur-xl">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-cyan-500/20 text-cyan-300 text-[11px] font-bold uppercase">
                    Judge Demo Walkthrough
                  </span>
                  <h3 className="text-sm font-semibold text-white">
                    Arjun Kumar’s End-to-End Student Journey
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleResetDemo}
                    className="text-xs px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" /> Reset Demo
                  </button>
                  <button
                    onClick={() => setJudgeDrawerOpen(false)}
                    className="text-xs px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                  >
                    Hide
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {judgeSteps.map((js) => (
                  <button
                    key={js.step}
                    onClick={() => setActiveTab(js.tab)}
                    className={`p-2.5 rounded-xl border text-left transition-all flex items-start gap-2.5 ${
                      js.done
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-slate-200'
                        : 'bg-slate-950/70 border-slate-800 hover:border-violet-500/40 text-slate-300'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                        js.done
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {js.done ? '✓' : js.step}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium leading-snug line-clamp-2">{js.title}</p>
                      <span className="text-[10px] text-violet-400 font-semibold mt-1 inline-flex items-center gap-0.5">
                        {js.actionText} <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* MAIN VIEWPORT CONTAINER */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-7xl w-full mx-auto">
          {activeTab === 'overview' && (
            <OverviewDashboard
              appState={appState}
              readinessScore={readinessScore}
              activeMilestonesCount={activeMilestonesCount}
              completedMilestonesCount={completedMilestonesCount}
              projectsCompletedCount={projectsCompletedCount}
              onNavigate={setActiveTab}
              onToggleWeeklyTask={handleToggleWeeklyTask}
              onRegenerateWeeklyPlan={handleRegenerateWeeklyPlan}
              onOpenJudgeGuide={() => setJudgeDrawerOpen(true)}
            />
          )}

          {activeTab === 'discover' && (
            <DiscoverCareerView
              appState={appState}
              onCompleteAssessment={(answers, recommendedCareer) => {
                setAppState((prev) => ({
                  ...prev,
                  assessmentCompleted: true,
                  assessmentAnswers: answers
                }));
                triggerToast(`Assessment complete! Top match: ${recommendedCareer.title}`);
              }}
              onSelectCareer={handleSelectCareerGoal}
              onNavigateRoadmap={() => setActiveTab('roadmap')}
            />
          )}

          {activeTab === 'roadmap' && (
            <RoadmapView
              appState={appState}
              readinessScore={readinessScore}
              onToggleMilestone={handleToggleMilestone}
              onAskAIWhy={(milestone) => setAiWhyMilestone(milestone)}
              onNavigateAgent={() => setActiveTab('agent')}
            />
          )}

          {activeTab === 'learning' && (
            <LearningHubView
              appState={appState}
              onUpdateModuleProgress={(moduleId, newProgress) => {
                setAppState((prev) => ({
                  ...prev,
                  learningModules: prev.learningModules.map((m) =>
                    m.id === moduleId ? { ...m, progress: Math.min(100, Math.max(0, newProgress)) } : m
                  )
                }));
                if (newProgress === 100) {
                  triggerToast('Module completed! Readiness score updated.');
                }
              }}
              onToggleChecklist={(itemId) => {
                setAppState((prev) => ({
                  ...prev,
                  dailyChecklist: prev.dailyChecklist.map((item) =>
                    item.id === itemId ? { ...item, done: !item.done } : item
                  )
                }));
              }}
              onAddChecklistTask={(text) => {
                setAppState((prev) => ({
                  ...prev,
                  dailyChecklist: [
                    ...prev.dailyChecklist,
                    { id: `dc-${Date.now()}`, text, done: false, moduleTag: 'Custom Goal' }
                  ]
                }));
                triggerToast('Added to today’s study checklist!');
              }}
            />
          )}

          {activeTab === 'projects' && (
            <ProjectStudioView
              appState={appState}
              onStartProject={handleStartProject}
              onOpenProjectDetail={(id) => setSelectedProjectId(id)}
            />
          )}

          {activeTab === 'opportunities' && (
            <OpportunityRadarView
              opportunities={OPPORTUNITIES_DATA}
              savedIds={appState.savedOpportunityIds}
              onToggleSave={handleToggleSaveOpportunity}
              onSelectOpportunity={(id) => setSelectedOpportunityId(id)}
            />
          )}

          {activeTab === 'agent' && (
            <AICareerAgentView
              appState={appState}
              readinessScore={readinessScore}
              completedMilestonesCount={completedMilestonesCount}
              totalMilestonesCount={allMilestones.length}
              onSendMessage={(userMsg, aiResponseObj) => {
                setAppState((prev) => ({
                  ...prev,
                  chatHistory: [...prev.chatHistory, userMsg, aiResponseObj]
                }));
              }}
              onNavigate={setActiveTab}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileView
              appState={appState}
              readinessScore={readinessScore}
              projectsCompletedCount={projectsCompletedCount}
              onSaveProfile={(updatedProfile) => {
                setAppState((prev) => ({
                  ...prev,
                  profile: updatedProfile
                }));
                triggerToast('Student profile saved!');
              }}
              onResetDemo={handleResetDemo}
            />
          )}
        </main>
      </div>

      {/* WELCOME ONBOARDING MODAL ON FIRST LAUNCH */}
      {showWelcomeModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-xl w-full bg-slate-900 border border-violet-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-60 h-60 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 text-xs font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Hackathon Interactive Demo • Student Journey</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Welcome to CareerOS AI
            </h2>
            <p className="text-sm text-cyan-300 font-medium mt-1">
              “Your potential deserves a plan.”
            </p>

            <div className="mt-5 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2.5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Loaded Student Persona:</span>
                <span className="font-semibold text-white">Arjun Kumar (Class 10 Completed)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Location:</span>
                <span className="text-slate-200">Hyderabad, India</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Starting Challenge:</span>
                <span className="text-amber-300 font-medium">Unsure which tech career fits best</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 mt-4 leading-relaxed">
              Explore Arjun’s live dashboard, run the 5-step Career Discovery assessment, check off roadmap milestones, build AI projects, and chat with the context-aware <strong>CareerOS Agent</strong>.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  setShowWelcomeModal(false);
                  setJudgeDrawerOpen(true);
                  setAppState((prev) => ({ ...prev, welcomeSeen: true }));
                }}
                className="flex-1 py-3 px-5 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-semibold text-sm shadow-lg shadow-violet-600/25 flex items-center justify-center gap-2 transition-all"
              >
                <span>Start Student Journey</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  setShowWelcomeModal(false);
                  setShowLandingPage(true);
                  setAppState((prev) => ({ ...prev, welcomeSeen: true }));
                }}
                className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-sm transition-colors"
              >
                View Landing Page First
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PROJECT WORKSPACE MODAL */}
      {selectedProjectId && (
        <ProjectDetailModal
          project={appState.projects.find((p) => p.id === selectedProjectId)}
          onClose={() => setSelectedProjectId(null)}
          onToggleMilestone={handleToggleProjectMilestone}
          onCompleteProject={handleCompleteProject}
          onStartProject={handleStartProject}
        />
      )}

      {/* OPPORTUNITY DETAIL MODAL */}
      {selectedOpportunityId && (
        <OpportunityDetailModal
          opportunity={OPPORTUNITIES_DATA.find((o) => o.id === selectedOpportunityId)}
          isSaved={appState.savedOpportunityIds.includes(selectedOpportunityId)}
          onToggleSave={handleToggleSaveOpportunity}
          onClose={() => setSelectedOpportunityId(null)}
        />
      )}

      {/* AI MILESTONE EXPLANATION MODAL */}
      {aiWhyMilestone && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-lg w-full bg-slate-900 border border-violet-500/30 rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-violet-300 text-xs font-bold uppercase tracking-wider">
                <Bot className="w-4 h-4 text-cyan-400" />
                <span>CareerOS Agent • Milestone Insight</span>
              </div>
              <button
                onClick={() => setAiWhyMilestone(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <h3 className="text-lg font-bold text-white">{aiWhyMilestone.title}</h3>
            <p className="text-xs text-slate-400 mt-1">
              Estimated effort: {aiWhyMilestone.estimatedTime}
            </p>
            <div className="mt-4 p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-sm text-slate-200 leading-relaxed">
              {aiWhyMilestone.aiWhy}
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => {
                  setAiWhyMilestone(null);
                  setActiveTab('agent');
                }}
                className="px-4 py-2 rounded-xl bg-violet-600/20 border border-violet-500/30 text-violet-300 hover:bg-violet-600/30 text-xs font-semibold"
              >
                Discuss with AI Agent
              </button>
              <button
                onClick={() => setAiWhyMilestone(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST FEEDBACK */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900/95 border border-emerald-500/40 text-slate-100 px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 text-xs sm:text-sm backdrop-blur-xl animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 1. OVERVIEW DASHBOARD VIEW
// ============================================================================

function OverviewDashboard({
  appState,
  readinessScore,
  activeMilestonesCount,
  completedMilestonesCount,
  projectsCompletedCount,
  onNavigate,
  onToggleWeeklyTask,
  onRegenerateWeeklyPlan,
  onOpenJudgeGuide
}) {
  const firstName = appState.profile.name.split(' ')[0];
  const weeklyDoneCount = appState.weeklyPlan.filter((w) => w.done).length;
  const weeklyProgressPct = Math.round(
    (weeklyDoneCount / Math.max(appState.weeklyPlan.length, 1)) * 100
  );

  const phaseChartData = appState.roadmap.map((phase) => {
    const done = phase.milestones.filter((m) => m.status === 'completed').length;
    const total = phase.milestones.length;
    return {
      name: `Phase ${phase.phaseNumber}`,
      label: phase.title,
      progress: Math.round((done / total) * 100)
    };
  });

  const nextBestMoves = [
    {
      id: 'nbm-1',
      title: 'Complete your Python fundamentals',
      description: 'You are at 75% mastery. Finish dictionaries & file handling to unlock AI scripting.',
      tag: 'Learning Hub',
      accent: 'cyan',
      cta: 'Continue Module',
      targetTab: 'learning'
    },
    {
      id: 'nbm-2',
      title: 'Build your first AI-powered mini project',
      description: 'Launch the AI Study Assistant in Project Studio to turn notes into smart quizzes.',
      tag: 'Project Studio',
      accent: 'violet',
      cta: 'Start Project',
      targetTab: 'projects'
    },
    {
      id: 'nbm-3',
      title: 'Explore upcoming student hackathons',
      description: 'Check beginner-friendly buildathons in Hyderabad & online tailored to Class 10+ builders.',
      tag: 'Opportunity Radar',
      accent: 'emerald',
      cta: 'Browse Radar',
      targetTab: 'opportunities'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Good afternoon, {firstName} 👋
            </h1>
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-500/15 border border-indigo-500/30 text-indigo-300">
              {appState.profile.education} • {appState.profile.location}
            </span>
          </div>
          <p className="text-slate-400 text-sm mt-1">
            Your future is taking shape. Here's your progress.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenJudgeGuide}
            className="md:hidden px-3.5 py-2 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-semibold"
          >
            8-Step Demo Guide
          </button>
          <button
            onClick={() => onNavigate('agent')}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-violet-600/20 flex items-center gap-2 transition-all"
          >
            <Bot className="w-4 h-4" />
            <span>Ask CareerOS Agent</span>
          </button>
        </div>
      </div>

      {/* 5 KPI STAT CARDS */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        <KpiCard
          label="Career Readiness"
          value={`${readinessScore}/100`}
          subtext="Dynamic score"
          icon={Target}
          accent="violet"
        />
        <KpiCard
          label="Skills Mastered"
          value={appState.profile.skills.length}
          subtext="Core foundations"
          icon={Award}
          accent="cyan"
        />
        <KpiCard
          label="Active Milestones"
          value={activeMilestonesCount}
          subtext={`${completedMilestonesCount} completed`}
          icon={Map}
          accent="blue"
        />
        <KpiCard
          label="Projects Completed"
          value={projectsCompletedCount}
          subtext="Portfolio proof"
          icon={FolderGit2}
          accent="emerald"
        />
        <KpiCard
          label="Learning Streak"
          value={`${appState.profile.streak} days`}
          subtext="Consistent habit"
          icon={Flame}
          accent="amber"
        />
      </div>

      {/* FEATURED AI INSIGHT CALLOUT */}
      <div className="rounded-2xl bg-gradient-to-r from-indigo-950/90 via-violet-950/80 to-slate-900/90 border border-violet-500/30 p-5 sm:p-6 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-64 bg-gradient-to-l from-cyan-500/10 to-transparent pointer-events-none" />
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-violet-500/20 border border-violet-400/30 flex items-center justify-center shrink-0 mt-0.5">
              <Sparkles className="w-5 h-5 text-cyan-300" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                  Featured AI Career Insight
                </span>
                <span className="text-[11px] text-slate-400">• Personalized for {firstName}</span>
              </div>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed font-medium">
                “Arjun, based on your interests in technology and problem-solving, exploring software engineering and AI development could be a promising starting point. Let's validate this through small projects.”
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('discover')}
            className="shrink-0 px-4 py-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-violet-400/30 text-violet-200 text-xs font-semibold flex items-center gap-1.5 transition-colors self-start lg:self-center"
          >
            <span>Validate in Discover Career</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* YOUR NEXT BEST MOVES */}
      <div>
        <div className="flex items-center justify-between mb-3.5">
          <div>
            <h2 className="text-lg font-bold text-white">Your next best moves</h2>
            <p className="text-xs text-slate-400">
              High-leverage actions ranked by your current skills and roadmap phase
            </p>
          </div>
          <span className="text-xs text-violet-300 font-medium hidden sm:inline">
            Updated in real time
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {nextBestMoves.map((move, index) => (
            <div
              key={move.id}
              className="rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 hover:border-violet-500/40 p-5 flex flex-col justify-between transition-all group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                    Move #{index + 1} • {move.tag}
                  </span>
                  <Zap className="w-4 h-4 text-cyan-400 opacity-80 group-hover:scale-110 transition-transform" />
                </div>
                <h3 className="text-base font-bold text-white mb-1.5">{move.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{move.description}</p>
              </div>

              <button
                onClick={() => onNavigate(move.targetTab)}
                className="mt-5 w-full py-2.5 px-4 rounded-xl bg-slate-800/90 hover:bg-violet-600 text-slate-100 hover:text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>{move.cta}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* CHARTS ROW: WEEKLY ACTIVITY & ROADMAP PHASE PROGRESS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Weekly Learning Activity Area Chart */}
        <div className="lg:col-span-7 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-white">Weekly Learning Activity</h3>
              <p className="text-xs text-slate-400">
                14.7 focused hours logged this week across Python & Web Foundations
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-semibold">
              +18% vs last week
            </span>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={WEEKLY_ACTIVITY_CHART_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="activityGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="day" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} unit="h" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: '#f8fafc'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="hours"
                  name="Study Hours"
                  stroke="#8b5cf6"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#activityGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Career Progress Visualization by Phase */}
        <div className="lg:col-span-5 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-base font-bold text-white">Career Roadmap Progress</h3>
              <button
                onClick={() => onNavigate('roadmap')}
                className="text-xs text-violet-400 hover:text-violet-300 font-semibold"
              >
                Full Roadmap →
              </button>
            </div>
            <p className="text-xs text-slate-400 mb-4">
              Completion across your 5-stage engineering journey
            </p>

            <div className="space-y-3.5">
              {phaseChartData.map((p, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-medium text-slate-200 truncate pr-2">
                      {p.name}: <span className="text-slate-400">{p.label}</span>
                    </span>
                    <span className="font-bold text-cyan-300 shrink-0">{p.progress}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-500"
                      style={{ width: `${p.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
            <span className="text-slate-400">Overall Readiness Score</span>
            <span className="font-bold text-emerald-400 text-sm">{readinessScore} / 100</span>
          </div>
        </div>
      </div>

      {/* PERSONALIZED WEEKLY ACTION PLAN */}
      <div className="rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-white">Personalized Weekly Action Plan</h3>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                {weeklyDoneCount}/{appState.weeklyPlan.length} Done ({weeklyProgressPct}%)
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Structured daily micro-goals tailored to {appState.profile.careerGoal}
            </p>
          </div>

          <button
            onClick={onRegenerateWeeklyPlan}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 self-start sm:self-auto transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
            <span>Regenerate Plan</span>
          </button>
        </div>

        <div className="w-full h-2 rounded-full bg-slate-800 mb-5 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-500 via-cyan-500 to-emerald-400 transition-all duration-500"
            style={{ width: `${weeklyProgressPct}%` }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {appState.weeklyPlan.map((item) => (
            <button
              key={item.id}
              onClick={() => onToggleWeeklyTask(item.id)}
              className={`p-3.5 rounded-xl border text-left transition-all flex items-start gap-3 ${
                item.done
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-slate-300'
                  : 'bg-slate-950/70 border-slate-800 hover:border-violet-500/40 text-slate-100'
              }`}
            >
              {item.done ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <Circle className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
              )}
              <div>
                <span className="text-[10px] font-bold tracking-wider uppercase text-violet-400 block">
                  {item.day}
                </span>
                <p
                  className={`text-xs font-medium mt-0.5 leading-snug ${
                    item.done ? 'line-through text-slate-400' : 'text-slate-100'
                  }`}
                >
                  {item.task}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function KpiCard({ label, value, subtext, icon: Icon, accent }) {
  const accentMap = {
    violet: 'text-violet-400 bg-violet-500/15 border-violet-500/25',
    cyan: 'text-cyan-400 bg-cyan-500/15 border-cyan-500/25',
    blue: 'text-blue-400 bg-blue-500/15 border-blue-500/25',
    emerald: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/25',
    amber: 'text-amber-400 bg-amber-500/15 border-amber-500/25'
  };

  return (
    <div className="rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium text-slate-400">{label}</span>
        <div className={`w-8 h-8 rounded-xl border flex items-center justify-center ${accentMap[accent]}`}>
          <Icon className="w-4 h-4" />
        </div>
      </div>
      <div>
        <div className="text-xl sm:text-2xl font-bold text-white tracking-tight">{value}</div>
        <p className="text-[11px] text-slate-400 mt-0.5">{subtext}</p>
      </div>
    </div>
  );
}

// ============================================================================
// 2. DISCOVER CAREER VIEW (MULTI-STEP ASSESSMENT + 4 CAREER PATHWAYS)
// ============================================================================

function DiscoverCareerView({ appState, onCompleteAssessment, onSelectCareer, onNavigateRoadmap }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState(appState.assessmentAnswers || {});
  const [showResults, setShowResults] = useState(appState.assessmentCompleted);

  const currentQuestion = ASSESSMENT_QUESTIONS[stepIndex];
  const answeredCount = Object.keys(answers).length;

  const rankedCareers = useMemo(() => {
    const totals = { swe: 0, ai: 0, design: 0, data: 0 };
    Object.entries(answers).forEach(([qId, optionId]) => {
      const q = ASSESSMENT_QUESTIONS.find((item) => item.id === qId);
      const opt = q?.options.find((o) => o.id === optionId);
      if (opt) {
        totals.swe += opt.weights.swe;
        totals.ai += opt.weights.ai;
        totals.design += opt.weights.design;
        totals.data += opt.weights.data;
      }
    });

    // If unanswered yet, default demo weights reflecting Arjun's Tech + Problem Solving profile
    const hasAnswers = Object.keys(answers).length > 0;
    const effective = hasAnswers ? totals : { ai: 16, swe: 15, data: 10, design: 7 };
    const maxPossible = 20;

    return CAREER_PROFILES.map((career) => {
      const raw = effective[career.key] || 8;
      const matchPct = Math.min(98, Math.max(58, Math.round(55 + (raw / maxPossible) * 42)));
      return { ...career, matchPct };
    }).sort((a, b) => b.matchPct - a.matchPct);
  }, [answers]);

  const handleSelectOption = (optionId) => {
    const updated = { ...answers, [currentQuestion.id]: optionId };
    setAnswers(updated);
    if (stepIndex < ASSESSMENT_QUESTIONS.length - 1) {
      setStepIndex(stepIndex + 1);
    } else {
      setShowResults(true);
      // Compute top match immediately
      onCompleteAssessment(updated, rankedCareers[0]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Discover Career Direction
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Interactive interest & working-style exploration designed to turn curiosity into clarity.
          </p>
        </div>

        {showResults && (
          <button
            onClick={() => {
              setStepIndex(0);
              setShowResults(false);
            }}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-2 self-start"
          >
            <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
            <span>Retake 5-Step Assessment</span>
          </button>
        )}
      </div>

      {/* Exploratory Disclaimer Banner */}
      <div className="rounded-xl bg-slate-900/70 border border-slate-800 px-4 py-3 flex items-start gap-2.5 text-xs text-slate-400">
        <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <span>
          <strong>Exploratory Guidance Note:</strong> CareerOS AI matches are structured starting points based on your self-reported interests and working preferences—not a rigid or scientifically validated psychometric test. Validate any path by building small projects!
        </span>
      </div>

      {/* INTERACTIVE 5-STEP ASSESSMENT CARD */}
      {!showResults ? (
        <div className="rounded-3xl bg-slate-900/70 backdrop-blur-xl border border-violet-500/30 p-6 sm:p-8 shadow-2xl">
          {/* Progress Steps */}
          <div className="flex items-center justify-between gap-2 mb-6">
            <div className="flex items-center gap-2 flex-1">
              {ASSESSMENT_QUESTIONS.map((q, idx) => (
                <button
                  key={q.id}
                  onClick={() => setStepIndex(idx)}
                  className={`h-2 flex-1 rounded-full transition-all ${
                    idx === stepIndex
                      ? 'bg-gradient-to-r from-violet-500 to-cyan-400'
                      : answers[q.id]
                      ? 'bg-emerald-500/70'
                      : 'bg-slate-800'
                  }`}
                  aria-label={`Step ${idx + 1}`}
                />
              ))}
            </div>
            <span className="text-xs font-semibold text-slate-400 shrink-0 ml-3">
              Step {stepIndex + 1} of {ASSESSMENT_QUESTIONS.length}
            </span>
          </div>

          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
            {currentQuestion.stepTitle}
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-1 mb-6">
            {currentQuestion.question}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {currentQuestion.options.map((opt) => {
              const selected = answers[currentQuestion.id] === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(opt.id)}
                  className={`p-5 rounded-2xl border text-left transition-all ${
                    selected
                      ? 'bg-violet-600/20 border-violet-400 shadow-lg shadow-violet-500/10'
                      : 'bg-slate-950/70 border-slate-800 hover:border-violet-500/40 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-base font-bold text-white">{opt.label}</span>
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                        selected
                          ? 'border-cyan-400 bg-cyan-400 text-slate-950'
                          : 'border-slate-600'
                      }`}
                    >
                      {selected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{opt.desc}</p>
                </button>
              );
            })}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
            <button
              disabled={stepIndex === 0}
              onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
              className="px-4 py-2 rounded-xl bg-slate-800 disabled:opacity-40 text-slate-200 text-xs font-semibold flex items-center gap-1.5"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>

            <button
              onClick={() => {
                setShowResults(true);
                onCompleteAssessment(answers, rankedCareers[0]);
              }}
              className="px-4 py-2 rounded-xl bg-violet-600/20 hover:bg-violet-600/30 border border-violet-500/30 text-violet-200 text-xs font-semibold"
            >
              {answeredCount === ASSESSMENT_QUESTIONS.length
                ? 'View Career Matches →'
                : 'Preview Matches Now →'}
            </button>
          </div>
        </div>
      ) : (
        /* CAREER RESULTS GRID */
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl p-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-white">
                  Career Exploration Results Ready for {appState.profile.name}
                </p>
                <p className="text-xs text-slate-300">
                  Current Primary Goal: <strong className="text-cyan-300">{appState.profile.careerGoal}</strong>
                </p>
              </div>
            </div>
            <button
              onClick={onNavigateRoadmap}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <span>View Personalized Roadmap</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {rankedCareers.map((career, idx) => {
              const Icon = career.icon;
              const isSelected = appState.profile.careerGoal === career.title;
              return (
                <div
                  key={career.id}
                  className={`rounded-2xl bg-slate-900/70 backdrop-blur-xl border p-6 flex flex-col justify-between transition-all ${
                    isSelected
                      ? 'border-emerald-400/60 shadow-xl shadow-emerald-500/10'
                      : idx === 0
                      ? 'border-violet-500/40'
                      : 'border-slate-800/80'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-2xl bg-violet-500/15 border border-violet-500/30 flex items-center justify-center text-violet-300">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-[11px] font-semibold text-cyan-400 block">
                            {career.badge}
                          </span>
                          <h3 className="text-lg font-bold text-white">{career.title}</h3>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-lg font-extrabold text-emerald-400">
                          {career.matchPct}%
                        </span>
                        <span className="text-[10px] text-slate-400 block uppercase">Alignment</span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                      {career.description}
                    </p>

                    <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 mb-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-violet-300 mb-1">
                        Why this fits Arjun
                      </p>
                      <p className="text-xs text-slate-300 leading-relaxed">{career.whyTemplate}</p>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div>
                        <span className="font-semibold text-slate-200 block mb-1.5">
                          Core Skills Required:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {career.skillsRequired.map((s) => (
                            <span
                              key={s}
                              className="px-2.5 py-1 rounded-lg bg-slate-800/90 text-slate-200 border border-slate-700/80"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="font-semibold text-slate-200 block mb-1">
                          Indian Education Pathways:
                        </span>
                        <ul className="space-y-1 text-slate-400 list-disc pl-4">
                          {career.educationPathways.map((ep, i) => (
                            <li key={i}>{ep}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                        <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
                          <span className="text-[10px] uppercase text-slate-400 block">
                            Preparation Level
                          </span>
                          <span className="font-medium text-slate-200">{career.prepLevel}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
                          <span className="text-[10px] uppercase text-slate-400 block">
                            Recommended First Step
                          </span>
                          <span className="font-medium text-cyan-300">{career.firstStep}</span>
                        </div>
                      </div>

                      <div className="text-[11px] text-slate-400">
                        <strong className="text-slate-300">Alternative Pathways:</strong>{' '}
                        {career.alternatives.join(' • ')}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectCareer(career)}
                    className={`mt-5 w-full py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                      isSelected
                        ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300'
                        : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white shadow-lg shadow-violet-600/20'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Primary Career Goal Active</span>
                      </>
                    ) : (
                      <>
                        <Target className="w-4 h-4" />
                        <span>Set as Primary Career Goal</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 3. SMART CAREER ROADMAP VIEW
// ============================================================================

function RoadmapView({ appState, readinessScore, onToggleMilestone, onAskAIWhy, onNavigateAgent }) {
  const allMilestones = appState.roadmap.flatMap((p) => p.milestones);
  const completedCount = allMilestones.filter((m) => m.status === 'completed').length;
  const totalCount = allMilestones.length;
  const overallPct = Math.round((completedCount / Math.max(totalCount, 1)) * 100);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-violet-500/15 text-violet-300 border border-violet-500/30">
              5-Phase Master Plan
            </span>
            <span className="text-xs text-slate-400">Tailored for {appState.profile.name}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
            My Career Roadmap
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Target Direction: <strong className="text-cyan-300">{appState.profile.careerGoal}</strong>
          </p>
        </div>

        <button
          onClick={onNavigateAgent}
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-violet-500/30 text-violet-300 text-xs font-semibold flex items-center gap-2 self-start"
        >
          <Bot className="w-4 h-4 text-cyan-400" />
          <span>Ask AI to Review My Pace</span>
        </button>
      </div>

      {/* Overall Progress Bar Card */}
      <div className="rounded-2xl bg-slate-900/70 backdrop-blur-xl border border-slate-800/80 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div>
            <span className="text-sm font-bold text-white">
              Overall Roadmap Completion: {completedCount} of {totalCount} Milestones ({overallPct}%)
            </span>
            <p className="text-xs text-slate-400">
              Checking off any milestone immediately updates your Readiness Score ({readinessScore}/100) and persists automatically.
            </p>
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
            Readiness: {readinessScore}/100
          </span>
        </div>
        <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden mt-3">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-emerald-400 transition-all duration-500"
            style={{ width: `${overallPct}%` }}
          />
        </div>
      </div>

      {/* 5 PHASES TIMELINE */}
      <div className="space-y-5">
        {appState.roadmap.map((phase) => {
          const pCompleted = phase.milestones.filter((m) => m.status === 'completed').length;
          const pTotal = phase.milestones.length;
          const pPct = Math.round((pCompleted / pTotal) * 100);

          return (
            <div
              key={phase.id}
              className="rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 p-5 sm:p-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-800/80">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                    {phase.phaseNumber}
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">
                      Phase {phase.phaseNumber}: {phase.title}
                    </h2>
                    <p className="text-xs text-slate-400">{phase.subtitle}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-slate-300">
                    {pCompleted}/{pTotal} Done
                  </span>
                  <div className="w-24 h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-cyan-400 transition-all duration-300"
                      style={{ width: `${pPct}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {phase.milestones.map((ms) => {
                  const isDone = ms.status === 'completed';
                  const isInProgress = ms.status === 'in-progress';

                  return (
                    <div
                      key={ms.id}
                      className={`p-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                        isDone
                          ? 'bg-emerald-500/5 border-emerald-500/25'
                          : isInProgress
                          ? 'bg-violet-500/10 border-violet-500/30'
                          : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <button
                          onClick={() => onToggleMilestone(phase.id, ms.id)}
                          className="mt-0.5 shrink-0 focus:outline-none"
                          aria-label={`Toggle ${ms.title}`}
                        >
                          {isDone ? (
                            <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                          ) : (
                            <Circle className="w-6 h-6 text-slate-500 hover:text-violet-400 transition-colors" />
                          )}
                        </button>

                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3
                              className={`text-sm sm:text-base font-bold ${
                                isDone ? 'line-through text-slate-400' : 'text-white'
                              }`}
                            >
                              {ms.title}
                            </h3>
                            <span
                              className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${
                                isDone
                                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                                  : isInProgress
                                  ? 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                                  : 'bg-slate-800 text-slate-400 border-slate-700'
                              }`}
                            >
                              {isDone ? 'Completed' : isInProgress ? 'In Progress' : 'Up Next'}
                            </span>
                            <span className="text-[11px] text-slate-500 flex items-center gap-1">
                              <Clock className="w-3 h-3" /> {ms.estimatedTime}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                            {ms.description}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => onAskAIWhy(ms)}
                        className="shrink-0 px-3 py-2 rounded-xl bg-slate-900 hover:bg-violet-600/20 border border-slate-800 hover:border-violet-500/40 text-violet-300 text-xs font-semibold flex items-center gap-1.5 self-start sm:self-center transition-colors"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Why this matters</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 4. LEARNING HUB VIEW
// ============================================================================

function LearningHubView({
  appState,
  onUpdateModuleProgress,
  onToggleChecklist,
  onAddChecklistTask
}) {
  const [newTaskText, setNewTaskText] = useState('');

  const avgProgress = Math.round(
    appState.learningModules.reduce((acc, m) => acc + m.progress, 0) /
      appState.learningModules.length
  );

  const skillGapData = [
    { skill: 'Python', current: 75, target: 90 },
    { skill: 'Problem Solving', current: 80, target: 90 },
    { skill: 'HTML & CSS', current: 60, target: 85 },
    { skill: 'JavaScript', current: 25, target: 80 },
    { skill: 'Git & GitHub', current: 20, target: 85 }
  ];

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    onAddChecklistTask(newTaskText.trim());
    setNewTaskText('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Learning Hub</h1>
        <p className="text-sm text-slate-400 mt-1">
          Curated skill modules, daily study checklist, and live skill-gap diagnostics.
        </p>
      </div>

      {/* Top Row: Skill Gap Chart + Daily Study Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Skill Gap Analysis */}
        <div className="lg:col-span-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 p-5">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h2 className="text-base font-bold text-white">Skill Gap Analysis</h2>
              <p className="text-xs text-slate-400">
                Current proficiency vs. Internship-ready target
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-violet-500/15 border border-violet-500/30 text-violet-300 text-xs font-bold">
              Avg Mastery: {avgProgress}%
            </span>
          </div>

          <div className="h-60 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillGapData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} stroke="#64748b" fontSize={11} unit="%" />
                <YAxis dataKey="skill" type="category" stroke="#cbd5e1" fontSize={11} width={95} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    fontSize: '12px'
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="current" name="Current Level" fill="#06b6d4" radius={[0, 4, 4, 0]} />
                <Bar dataKey="target" name="Target Readiness" fill="#6366f1" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Daily Study Plan Checklist */}
        <div className="lg:col-span-6 rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="text-base font-bold text-white">Daily Study Plan Checklist</h2>
                <p className="text-xs text-slate-400">
                  Daily goal: {appState.profile.dailyGoalHours} hours • Keep your {appState.profile.streak}-day streak alive
                </p>
              </div>
              <span className="text-xs font-bold text-emerald-400">
                {appState.dailyChecklist.filter((i) => i.done).length}/{appState.dailyChecklist.length} Done
              </span>
            </div>

            <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
              {appState.dailyChecklist.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onToggleChecklist(item.id)}
                  className={`w-full p-3 rounded-xl border text-left flex items-center justify-between gap-3 transition-all ${
                    item.done
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-slate-400'
                      : 'bg-slate-950/70 border-slate-800 hover:border-violet-500/40 text-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {item.done ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-500 shrink-0" />
                    )}
                    <span className={`text-xs font-medium truncate ${item.done ? 'line-through' : ''}`}>
                      {item.text}
                    </span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400 shrink-0">
                    {item.moduleTag}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleAddTask} className="mt-4 pt-3 border-t border-slate-800/80 flex gap-2">
            <input
              type="text"
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              placeholder="Add custom study task for today..."
              className="flex-1 bg-slate-950 border border-slate-800 focus:border-violet-500/50 rounded-xl px-3.5 py-2 text-xs text-white placeholder:text-slate-500 outline-none"
            />
            <button
              type="submit"
              className="px-3.5 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </form>
        </div>
      </div>

      {/* LEARNING MODULES GRID */}
      <div>
        <h2 className="text-lg font-bold text-white mb-3">Recommended Core Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {appState.learningModules.map((mod) => (
            <div
              key={mod.id}
              className="rounded-2xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
                    {mod.category}
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300">
                    {mod.difficulty} • {mod.duration}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white mb-1.5">{mod.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">{mod.description}</p>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-400">Module Progress</span>
                    <span className="font-bold text-emerald-400">{mod.progress}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-300"
                      style={{ width: `${mod.progress}%` }}
                    />
                  </div>
                </div>

                {/* Verified & Labeled Demo Resources */}
                <div className="space-y-1.5 mb-4">
                  <span className="text-[11px] font-semibold text-slate-300 block">
                    Study Resources:
                  </span>
                  {mod.resources.map((res, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between text-xs p-2 rounded-lg bg-slate-950/70 border border-slate-800/80"
                    >
                      {res.url.startsWith('http') ? (
                        <a
                          href={res.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-violet-300 hover:text-violet-200 font-medium flex items-center gap-1 truncate"
                        >
                          <span className="truncate">{res.title}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                      ) : (
                        <button
                          onClick={() =>
                            onUpdateModuleProgress(mod.id, Math.min(100, mod.progress + 15))
                          }
                          className="text-cyan-300 hover:text-cyan-200 font-medium text-left truncate"
                        >
                          {res.title} (+15%)
                        </button>
                      )}
                      <span className="text-[10px] text-slate-500 shrink-0 ml-2">{res.type}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-3 border-t border-slate-800/80">
                <button
                  onClick={() => onUpdateModuleProgress(mod.id, mod.progress + 25)}
                  disabled={mod.progress >= 100}
                  className="flex-1 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-white text-xs font-semibold transition-colors"
                >
                  +25% Progress
                </button>
                <button
                  onClick={() => onUpdateModuleProgress(mod.id, 100)}
                  disabled={mod.progress >= 100}
                  className="py-2 px-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 disabled:opacity-40 text-emerald-300 text-xs font-semibold transition-colors"
                >
                  {mod.progress >= 100 ? 'Completed ✓' : 'Mark Done'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5. PROJECT STUDIO VIEW & WORKSPACE MODAL
// ============================================================================

function ProjectStudioView({ appState, onStartProject, onOpenProjectDetail }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Project Studio</h1>
          <p className="text-sm text-slate-400 mt-1">
            Build real portfolio projects matched to your current skills and career goal.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="px-3 py-1.5 rounded-xl bg-violet-500/15 border border-violet-500/30 text-violet-300 font-semibold">
            Active Builds: {appState.projects.filter((p) => p.status === 'active').length}
          </span>
          <span className="px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-semibold">
            Completed: {appState.projects.filter((p) => p.status === 'completed').length + 1}
          </span>
        </div>
      </div>

      {/* Previously Completed Foundation Project Badge */}
      <div className="rounded-2xl bg-slate-900/60 border border-emerald-500/25 p-4 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-white">
              Completed Foundation Project: Basic Calculator CLI (Python)
            </p>
            <p className="text-xs text-slate-400">
              Verified in Arjun’s starting portfolio • Ready for intermediate web & AI builds
            </p>
          </div>
        </div>
        <span className="text-xs font-bold text-emerald-400 px-3 py-1 rounded-full bg-emerald-500/10">
          Completed ✓
        </span>
      </div>

      {/* Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {appState.projects.map((proj) => {
          const doneMs = proj.milestones.filter((m) => m.done).length;
          const totalMs = proj.milestones.length;
          const isActive = proj.status === 'active';
          const isCompleted = proj.status === 'completed';

          return (
            <div
              key={proj.id}
              className={`rounded-2xl bg-slate-900/65 backdrop-blur-xl border p-6 flex flex-col justify-between transition-all ${
                isCompleted
                  ? 'border-emerald-500/40'
                  : isActive
                  ? 'border-violet-500/40'
                  : 'border-slate-800/80 hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${
                      isCompleted
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                        : isActive
                        ? 'bg-violet-500/15 text-violet-300 border-violet-500/30'
                        : 'bg-cyan-500/10 text-cyan-300 border-cyan-500/25'
                    }`}
                  >
                    {isCompleted ? 'Completed' : isActive ? 'Active Workspace' : 'Recommended'}
                  </span>
                  <span className="text-xs text-slate-400">
                    {proj.difficulty} • {proj.duration}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white">{proj.title}</h3>
                <p className="text-xs text-cyan-300 font-medium mt-0.5 mb-2.5">{proj.tagline}</p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  {proj.description}
                </p>

                <div className="mb-4">
                  <span className="text-[11px] font-semibold text-slate-400 block mb-1.5">
                    Skills Practiced:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.skills.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-800 text-xs text-slate-200"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                    What you will learn:
                  </span>
                  <ul className="space-y-1 text-xs text-slate-300 list-disc pl-4">
                    {proj.outcomes.map((o, i) => (
                      <li key={i}>{o}</li>
                    ))}
                  </ul>
                </div>

                {(isActive || isCompleted) && (
                  <div className="mb-4">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-400">Build Milestones</span>
                      <span className="text-emerald-400 font-bold">
                        {doneMs}/{totalMs}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-violet-500 to-emerald-400"
                        style={{ width: `${Math.round((doneMs / totalMs) * 100)}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2.5 pt-2">
                {proj.status === 'recommended' ? (
                  <button
                    onClick={() => onStartProject(proj.id)}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-violet-600/20"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Start Project</span>
                  </button>
                ) : (
                  <button
                    onClick={() => onOpenProjectDetail(proj.id)}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-violet-600/20 hover:bg-violet-600/30 border border-violet-500/35 text-violet-200 text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>Open Build Workspace</span>
                  </button>
                )}

                <button
                  onClick={() => onOpenProjectDetail(proj.id)}
                  className="py-2.5 px-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
                >
                  Specs
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ProjectDetailModal({
  project,
  onClose,
  onToggleMilestone,
  onCompleteProject,
  onStartProject
}) {
  if (!project) return null;
  const doneCount = project.milestones.filter((m) => m.done).length;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              Project Workspace • {project.difficulty}
            </span>
            <h2 className="text-2xl font-bold text-white mt-0.5">{project.title}</h2>
            <p className="text-xs text-slate-400 mt-1">{project.description}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mb-5">
          <span className="text-xs font-bold text-slate-300 block mb-2">Suggested Tech Stack:</span>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-200 text-xs font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-sm font-bold text-white">Interactive Build Milestones</span>
            <span className="text-xs font-bold text-emerald-400">
              {doneCount}/{project.milestones.length} Complete
            </span>
          </div>

          <div className="space-y-2.5">
            {project.milestones.map((pm) => (
              <button
                key={pm.id}
                onClick={() => onToggleMilestone(project.id, pm.id)}
                className={`w-full p-3.5 rounded-xl border text-left flex items-center gap-3 transition-all ${
                  pm.done
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-slate-300'
                    : 'bg-slate-950/80 border-slate-800 hover:border-violet-500/40 text-white'
                }`}
              >
                {pm.done ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-500 shrink-0" />
                )}
                <span className={`text-xs sm:text-sm font-medium ${pm.done ? 'line-through text-slate-400' : ''}`}>
                  {pm.text}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-slate-800">
          {project.status === 'recommended' && (
            <button
              onClick={() => onStartProject(project.id)}
              className="px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold"
            >
              Add to Active Projects
            </button>
          )}
          {project.status !== 'completed' && (
            <button
              onClick={() => onCompleteProject(project.id)}
              className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold"
            >
              Mark Project Completed ✓
            </button>
          )}
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 6. OPPORTUNITY RADAR VIEW
// ============================================================================

function OpportunityRadarView({
  opportunities,
  savedIds,
  onToggleSave,
  onSelectOpportunity
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filterQuery, setFilterQuery] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);

  const categories = ['All', 'Hackathons', 'Internships', 'Scholarships', 'Workshops', 'Competitions'];

  const filteredOpportunities = useMemo(() => {
    return opportunities.filter((opp) => {
      if (selectedCategory !== 'All' && opp.category !== selectedCategory) return false;
      if (savedOnly && !savedIds.includes(opp.id)) return false;
      if (filterQuery.trim()) {
        const q = filterQuery.toLowerCase();
        const matchTitle = opp.title.toLowerCase().includes(q);
        const matchOrg = opp.organization.toLowerCase().includes(q);
        const matchLoc = opp.location.toLowerCase().includes(q);
        const matchSkill = opp.skills.some((s) => s.toLowerCase().includes(q));
        return matchTitle || matchOrg || matchLoc || matchSkill;
      }
      return true;
    });
  }, [opportunities, selectedCategory, savedOnly, savedIds, filterQuery]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Opportunity Radar
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Curated hackathons, mentorship cohorts, scholarships & competitions for Indian student builders.
          </p>
        </div>

        <button
          onClick={() => setSavedOnly((v) => !v)}
          className={`px-4 py-2 rounded-xl border text-xs font-semibold flex items-center gap-2 self-start transition-all ${
            savedOnly
              ? 'bg-violet-600/25 border-violet-400 text-white'
              : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white'
          }`}
        >
          <BookmarkCheck className="w-4 h-4 text-cyan-400" />
          <span>Saved Opportunities ({savedIds.length})</span>
        </button>
      </div>

      {/* Demo Data Transparency Notice */}
      <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 px-4 py-2.5 flex items-center gap-2.5 text-xs text-amber-200">
        <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
        <span>
          <strong>Demo Opportunity Listings:</strong> Sample programs below illustrate realistic pathways for Class 10–12 students in Hyderabad & India. Indicative timelines are shown rather than unverified live deadlines.
        </span>
      </div>

      {/* Category Pills & Search Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md'
                  : 'bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="Filter by city, skill, title..."
            className="w-full bg-slate-900/80 border border-slate-800 focus:border-violet-500/50 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder:text-slate-500 outline-none"
          />
        </div>
      </div>

      {/* Opportunities Grid */}
      {filteredOpportunities.length === 0 ? (
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-10 text-center">
          <p className="text-sm font-semibold text-white">No matching opportunities found</p>
          <p className="text-xs text-slate-400 mt-1">
            Try clearing your search filter or switching back to "All" categories.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setFilterQuery('');
              setSavedOnly(false);
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredOpportunities.map((opp) => {
            const isSaved = savedIds.includes(opp.id);
            return (
              <div
                key={opp.id}
                className="rounded-2xl bg-slate-900/65 backdrop-blur-xl border border-slate-800/80 hover:border-violet-500/40 p-5 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                        {opp.category}
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-amber-300 border border-amber-500/25">
                        Demo Opportunity
                      </span>
                    </div>

                    <button
                      onClick={() => onToggleSave(opp.id)}
                      className={`p-2 rounded-xl border transition-colors ${
                        isSaved
                          ? 'bg-violet-500/20 border-violet-400/40 text-violet-300'
                          : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                      aria-label="Save opportunity"
                    >
                      {isSaved ? (
                        <BookmarkCheck className="w-4 h-4" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  <h3 className="text-base font-bold text-white leading-snug">{opp.title}</h3>
                  <p className="text-xs text-cyan-300 font-medium mt-1">{opp.organization}</p>
                  <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">{opp.summary}</p>

                  <div className="mt-4 space-y-1.5 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                      <span>{opp.eligibility}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{opp.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>{opp.timeline}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {opp.skills.map((s) => (
                      <span
                        key={s}
                        className="text-[11px] px-2 py-0.5 rounded-md bg-slate-950/80 border border-slate-800 text-slate-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => onSelectOpportunity(opp.id)}
                  className="mt-5 w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-violet-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Preparation Guide & Details</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function OpportunityDetailModal({ opportunity, isSaved, onToggleSave, onClose }) {
  if (!opportunity) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="max-w-lg w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
              Demo Opportunity • {opportunity.category}
            </span>
            <h2 className="text-xl font-bold text-white mt-2">{opportunity.title}</h2>
            <p className="text-xs text-cyan-300 font-medium">{opportunity.organization}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
          {opportunity.summary}
        </p>

        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs mb-4">
          <div>
            <span className="text-slate-400">Eligibility: </span>
            <span className="text-white font-medium">{opportunity.eligibility}</span>
          </div>
          <div>
            <span className="text-slate-400">Format & Location: </span>
            <span className="text-white font-medium">{opportunity.location}</span>
          </div>
          <div>
            <span className="text-slate-400">Indicative Schedule: </span>
            <span className="text-amber-300 font-medium">{opportunity.timeline}</span>
          </div>
        </div>

        <div className="mb-5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-violet-300 mb-2">
            How Arjun Can Prepare:
          </h4>
          <ul className="space-y-1.5 text-xs text-slate-300 list-disc pl-4">
            {opportunity.prepTips.map((tip, idx) => (
              <li key={idx}>{tip}</li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-end gap-2.5">
          <button
            onClick={() => onToggleSave(opportunity.id)}
            className="px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold flex items-center gap-1.5"
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>{isSaved ? 'Saved in Radar ✓' : 'Save to Radar'}</span>
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 7. AI CAREER AGENT VIEW (HERO FEATURE WITH GEMINI API + CONTEXT ENGINE)
// ============================================================================

function AICareerAgentView({
  appState,
  readinessScore,
  completedMilestonesCount,
  totalMilestonesCount,
  onSendMessage,
  onNavigate
}) {
  const [inputText, setInputText] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [appState.chatHistory, isThinking]);

  const handleAsk = async (promptString) => {
    const cleanPrompt = promptString.trim();
    if (!cleanPrompt || isThinking) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      sender: 'user',
      timestamp: 'Just now',
      text: cleanPrompt
    };

    setInputText('');
    setIsThinking(true);

    // Build rich student context for Gemini API or local fallback engine
    const studentContextSummary = `
Student Name: ${appState.profile.name}
Education: ${appState.profile.education}
Location: ${appState.profile.location}
Interests: ${appState.profile.interests.join(', ')}
Current Skills: ${appState.profile.skills.join(', ')}
Primary Career Goal: ${appState.profile.careerGoal}
Career Readiness Score: ${readinessScore}/100
Roadmap Progress: ${completedMilestonesCount}/${totalMilestonesCount} milestones completed
Active/Completed Projects: ${appState.projects
      .filter((p) => p.status !== 'recommended')
      .map((p) => `${p.title} (${p.status})`)
      .join(', ')}
Learning Modules: ${appState.learningModules.map((m) => `${m.title}: ${m.progress}%`).join(', ')}
    `.trim();

    let aiReply = null;

    try {
      const apiKey = '';
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

      const systemInstruction = `You are CareerOS Agent, an encouraging, practical AI career companion for Indian students. Always reference the student's real profile data, explain WHY you recommend an action, and give 2-3 crisp next steps. Keep responses concise and well-structured.`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `Student Live Context:\n${studentContextSummary}\n\nStudent Question: ${cleanPrompt}`
                }
              ]
            }
          ],
          systemInstruction: {
            parts: [{ text: systemInstruction }]
          }
        })
      });

      if (response.ok) {
        const data = await response.json();
        const generatedText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (generatedText) {
          aiReply = {
            id: `ai-${Date.now()}`,
            sender: 'ai',
            mode: 'Live Gemini AI',
            timestamp: 'Just now',
            text: generatedText,
            highlights: [],
            why: 'Generated dynamically using your live CareerOS profile, roadmap progress, and project status.'
          };
        }
      }
    } catch (err) {
      // Fallback cleanly to local context-aware engine when running offline or without runtime key
    }

    if (!aiReply) {
      await new Promise((r) => setTimeout(r, 450));
      const localContextual = generateContextualAIResponse(cleanPrompt, appState);
      aiReply = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        mode: 'CareerOS Context Engine (Demo Mode)',
        timestamp: 'Just now',
        ...localContextual
      };
    }

    setIsThinking(false);
    onSendMessage(userMsg, aiReply);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* MAIN CHAT INTERFACE */}
      <div className="lg:col-span-8 rounded-3xl bg-slate-900/70 backdrop-blur-xl border border-violet-500/30 flex flex-col h-[74vh] min-h-[520px] shadow-2xl overflow-hidden">
        {/* Agent Header */}
        <div className="px-5 py-4 border-b border-slate-800/80 bg-slate-950/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-violet-500/20">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold text-white">CareerOS Agent</h1>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <p className="text-xs text-slate-400">
                Context-aware mentor reading {appState.profile.name}’s live profile & roadmap
              </p>
            </div>
          </div>

          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 text-[11px] font-semibold">
            <Sparkles className="w-3 h-3 text-cyan-400" />
            Memory Synced
          </span>
        </div>

        {/* Messages Feed */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {appState.chatHistory.map((msg) => {
            const isAI = msg.sender === 'ai';
            return (
              <div
                key={msg.id}
                className={`flex ${isAI ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl p-4 ${
                    isAI
                      ? 'bg-slate-950/90 border border-slate-800 text-slate-100'
                      : 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg'
                  }`}
                >
                  {isAI && (
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-bold text-cyan-400 flex items-center gap-1">
                        <Bot className="w-3.5 h-3.5" /> CareerOS Agent
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">
                        {msg.mode || 'Context Engine'}
                      </span>
                    </div>
                  )}

                  <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                    {msg.text}
                  </p>

                  {isAI && msg.highlights && msg.highlights.length > 0 && (
                    <ul className="mt-3 space-y-1.5 text-xs text-slate-200 bg-slate-900/90 border border-slate-800/80 rounded-xl p-3">
                      {msg.highlights.map((h, i) => (
                        <li key={i} className="leading-relaxed">
                          • {h}
                        </li>
                      ))}
                    </ul>
                  )}

                  {isAI && msg.why && (
                    <div className="mt-2.5 text-[11px] text-violet-300 bg-violet-500/10 border border-violet-500/20 rounded-xl p-2.5">
                      <strong>Why I recommend this:</strong> {msg.why}
                    </div>
                  )}

                  {isAI && msg.actionLabel && msg.actionTab && (
                    <button
                      onClick={() => onNavigate(msg.actionTab)}
                      className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-300 text-xs font-semibold transition-colors"
                    >
                      <span>{msg.actionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          {isThinking && (
            <div className="flex justify-start">
              <div className="rounded-2xl bg-slate-950/90 border border-slate-800 px-4 py-3 text-xs text-cyan-300 flex items-center gap-2">
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>Analyzing Arjun’s roadmap, skills & active projects...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompts Bar */}
        <div className="px-4 py-2.5 border-t border-slate-800/80 bg-slate-950/50 flex items-center gap-2 overflow-x-auto">
          {SUGGESTED_PROMPTS.map((sp) => (
            <button
              key={sp}
              onClick={() => handleAsk(sp)}
              disabled={isThinking}
              className="px-3 py-1.5 rounded-full bg-slate-900 hover:bg-violet-600/25 border border-slate-800 hover:border-violet-500/40 text-xs text-slate-300 hover:text-white whitespace-nowrap transition-colors"
            >
              {sp}
            </button>
          ))}
        </div>

        {/* Input Box */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAsk(inputText);
          }}
          className="p-3.5 bg-slate-950/80 border-t border-slate-800/80 flex items-center gap-2.5"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Ask CareerOS Agent anything about your skills, projects, or roadmap..."
            className="flex-1 bg-slate-900 border border-slate-800 focus:border-violet-500/60 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none"
          />
          <button
            type="submit"
            disabled={!inputText.trim() || isThinking}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-40 text-white text-sm font-semibold flex items-center gap-1.5 shadow-lg shadow-violet-600/20"
          >
            <span>Send</span>
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* LIVE STUDENT CONTEXT PANEL */}
      <div className="lg:col-span-4 rounded-3xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-cyan-400" />
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-200">
            Live Agent Memory Context
          </h2>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          CareerOS Agent dynamically reads these live signals whenever you ask a question:
        </p>

        <div className="space-y-2.5 text-xs">
          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
            <span className="text-slate-400 block">Student & Stage</span>
            <span className="font-semibold text-white">
              {appState.profile.name} • {appState.profile.education}
            </span>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
            <span className="text-slate-400 block">Target Career Direction</span>
            <span className="font-semibold text-cyan-300">{appState.profile.careerGoal}</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
            <span className="text-slate-400 block">Readiness & Milestones</span>
            <span className="font-semibold text-emerald-400">
              {readinessScore}/100 Score • {completedMilestonesCount}/{totalMilestonesCount} Milestones
            </span>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
            <span className="text-slate-400 block mb-1">Active Skills</span>
            <div className="flex flex-wrap gap-1">
              {appState.profile.skills.map((s) => (
                <span
                  key={s}
                  className="px-2 py-0.5 rounded bg-slate-800 text-slate-200 text-[11px]"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
            <span className="text-slate-400 block mb-1">Active Studio Projects</span>
            <div className="space-y-1">
              {appState.projects
                .filter((p) => p.status !== 'recommended')
                .map((p) => (
                  <div key={p.id} className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-200">{p.title}</span>
                    <span className="text-violet-300 capitalize">{p.status}</span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 8. MY PROFILE & SETTINGS VIEW
// ============================================================================

function ProfileView({ appState, readinessScore, projectsCompletedCount, onSaveProfile, onResetDemo }) {
  const [form, setForm] = useState(appState.profile);
  const [newInterest, setNewInterest] = useState('');
  const [newSkill, setNewSkill] = useState('');

  useEffect(() => {
    setForm(appState.profile);
  }, [appState.profile]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveProfile(form);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            My Student Profile
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Customize your profile, skills, and learning preferences—persisted automatically in LocalStorage.
          </p>
        </div>

        <button
          onClick={onResetDemo}
          className="px-4 py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 text-amber-300 text-xs font-bold flex items-center gap-2 self-start"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset Demo Profile (Arjun Kumar)</span>
        </button>
      </div>

      {/* Summary Banner */}
      <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-600 to-cyan-500 flex items-center justify-center text-xl font-bold text-white">
            {form.name
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2)}
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">{form.name}</h2>
            <p className="text-xs text-slate-400">
              {form.education} • {form.location}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-5 text-center">
          <div>
            <span className="text-lg font-bold text-emerald-400 block">{readinessScore}/100</span>
            <span className="text-[11px] text-slate-400">Readiness</span>
          </div>
          <div>
            <span className="text-lg font-bold text-cyan-400 block">{form.skills.length}</span>
            <span className="text-[11px] text-slate-400">Skills</span>
          </div>
          <div>
            <span className="text-lg font-bold text-violet-400 block">{projectsCompletedCount}</span>
            <span className="text-[11px] text-slate-400">Projects</span>
          </div>
        </div>
      </div>

      {/* Editable Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 p-6 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">Full Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">
              Education Level
            </label>
            <input
              type="text"
              value={form.education}
              onChange={(e) => setForm({ ...form, education: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">Location</label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">
              Primary Career Goal
            </label>
            <select
              value={form.careerGoal}
              onChange={(e) => setForm({ ...form, careerGoal: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
            >
              <option value="Unsure (Exploring Software & AI)">
                Unsure (Exploring Software & AI)
              </option>
              <option value="AI / Machine Learning Engineer">AI / Machine Learning Engineer</option>
              <option value="Software Engineer">Software Engineer</option>
              <option value="UI/UX Product Designer">UI/UX Product Designer</option>
              <option value="Data Analyst">Data Analyst</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">
              Learning Preference
            </label>
            <select
              value={form.learningStyle}
              onChange={(e) => setForm({ ...form, learningStyle: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
            >
              <option value="Project-Based & Interactive">Project-Based & Interactive</option>
              <option value="Visual & Video Tutorials">Visual & Video Tutorials</option>
              <option value="Documentation & Reading">Documentation & Reading</option>
              <option value="Peer Group & Hackathons">Peer Group & Hackathons</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">
              Daily Study Target (Hours)
            </label>
            <input
              type="number"
              min="1"
              max="10"
              value={form.dailyGoalHours}
              onChange={(e) =>
                setForm({ ...form, dailyGoalHours: Number(e.target.value) || 2 })
              }
              className="w-full bg-slate-950 border border-slate-800 focus:border-violet-500 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none"
            />
          </div>
        </div>

        {/* Interests Tag Editor */}
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-2">Interests</label>
          <div className="flex flex-wrap gap-2 mb-2.5">
            {form.interests.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-200 text-xs"
              >
                {item}
                <button
                  type="button"
                  onClick={() =>
                    setForm({ ...form, interests: form.interests.filter((i) => i !== item) })
                  }
                  className="hover:text-white"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2 max-w-md">
            <input
              type="text"
              value={newInterest}
              onChange={(e) => setNewInterest(e.target.value)}
              placeholder="Add an interest (e.g., Robotics)..."
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white outline-none"
            />
            <button
              type="button"
              onClick={() => {
                if (!newInterest.trim()) return;
                if (!form.interests.includes(newInterest.trim())) {
                  setForm({ ...form, interests: [...form.interests, newInterest.trim()] });
                }
                setNewInterest('');
              }}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white"
            >
              Add
            </button>
          </div>
        </div>

        {/* Skills Tag Editor */}
        <div>
          <label className="text-xs font-semibold text-slate-300 block mb-2">Current Skills</label>
          <div className="flex flex-wrap gap-2 mb-2.5">
            {form.skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-200 text-xs"
              >
                {skill}
                <button
                  type="button"
                  onClick={() =>
                    setForm({ ...form, skills: form.skills.filter((s) => s !== skill) })
                  }
                  className="hover:text-white"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2 max-w-md">
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="Add a skill (e.g., JavaScript Basics)..."
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white outline-none"
            />
            <button
              type="button"
              onClick={() => {
                if (!newSkill.trim()) return;
                if (!form.skills.includes(newSkill.trim())) {
                  setForm({ ...form, skills: [...form.skills, newSkill.trim()] });
                }
                setNewSkill('');
              }}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white"
            >
              Add
            </button>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-800 flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-sm font-semibold shadow-lg shadow-violet-600/20"
          >
            Save Profile Changes
          </button>
        </div>
      </form>
    </div>
  );
}

// ============================================================================
// 9. PUBLIC LANDING PAGE VIEW (SECTION 15)
// ============================================================================

function LandingPageView({ onEnterApp }) {
  const howItWorksRef = useRef(null);

  const steps = [
    {
      num: '01',
      title: 'Discover',
      desc: 'Explore your natural strengths across coding, AI, design, and analytics without generic test anxiety.',
      icon: Compass
    },
    {
      num: '02',
      title: 'Plan',
      desc: 'Generate a 5-phase personalized roadmap with clear milestones from Class 10 foundations to internships.',
      icon: Map
    },
    {
      num: '03',
      title: 'Build',
      desc: 'Ship real portfolio projects in Project Studio with guided milestones and weekly action plans.',
      icon: Code2
    },
    {
      num: '04',
      title: 'Achieve',
      desc: 'Spot beginner hackathons, scholarships, and mentorships while your AI Career Agent guides every move.',
      icon: Rocket
    }
  ];

  return (
    <div className="min-h-screen bg-[#080c17] text-slate-100 relative overflow-x-hidden">
      {/* Ambient Gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute -top-32 left-1/4 w-[32rem] h-[32rem] bg-indigo-600/20 rounded-full blur-[140px]" />
        <div className="absolute top-1/2 right-10 w-96 h-96 bg-violet-600/15 rounded-full blur-[130px]" />
      </div>

      {/* Top Navigation */}
      <header className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-violet-600 to-cyan-500 flex items-center justify-center shadow-lg">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-bold text-lg text-white">CareerOS AI</span>
            <span className="block text-[11px] text-slate-400">Your potential deserves a plan.</span>
          </div>
        </div>

        <button
          onClick={() => onEnterApp('overview')}
          className="px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-violet-600/25 transition-all"
        >
          Open Live Student App →
        </button>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 pt-12 pb-20 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-300 text-xs font-semibold mb-6">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Built for Student Builders • Instant Demo Access (No Login Required)</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
          Confused About Your Future?{' '}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
            Let's Build It.
          </span>
        </h1>

        <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto mt-6 leading-relaxed">
          One AI companion. Every step of your career journey. From discovering your interests to landing your first opportunity.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => onEnterApp('overview')}
            className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold text-sm sm:text-base shadow-xl shadow-violet-600/30 flex items-center justify-center gap-2 transition-all"
          >
            <span>Start My Journey</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={() => howItWorksRef.current?.scrollIntoView({ behavior: 'smooth' })}
            className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-sm sm:text-base transition-colors"
          >
            Explore How It Works
          </button>
        </div>
      </section>

      {/* The Problem Students Face */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 py-12">
        <div className="rounded-3xl bg-slate-900/70 border border-slate-800 p-6 sm:p-10">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
            The Student Dilemma
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1 mb-6">
            Great potential gets lost when career guidance is scattered.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800">
              <h3 className="font-bold text-white mb-2">1. Choice Overload</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Students finish Class 10 or 12 hearing buzzwords—AI, Full-Stack, UX, Data—without a clear way to test what actually fits them.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800">
              <h3 className="font-bold text-white mb-2">2. Fragmented Platforms</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Courses live on one site, project ideas on another, and hackathons or scholarships vanish in noisy chat groups.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800">
              <h3 className="font-bold text-white mb-2">3. Zero Personalized Feedback</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Static roadmaps don’t adapt when a student completes a module, ships a project, or asks “What should I do this week?”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How CareerOS Works — 4 Steps */}
      <section ref={howItWorksRef} className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 py-12">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-violet-400">
            How CareerOS Works
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Four Connected Steps From Curiosity to Proof-of-Work
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((st) => {
            const Icon = st.icon;
            return (
              <div
                key={st.num}
                className="rounded-2xl bg-slate-900/70 border border-slate-800 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-extrabold text-cyan-400">{st.num}</span>
                    <div className="w-9 h-9 rounded-xl bg-violet-500/15 border border-violet-500/30 flex items-center justify-center text-violet-300">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{st.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{st.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* AI Career Agent Preview Card */}
      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 py-12">
        <div className="rounded-3xl bg-gradient-to-br from-indigo-950/90 via-slate-900 to-violet-950/80 border border-violet-500/30 p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-bold">
                <Bot className="w-3.5 h-3.5" />
                <span>AI Career Agent Preview</span>
              </div>
              <h3 className="text-2xl font-bold text-white">
                Meet Arjun’s Personal AI Career Companion
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                “Hi Arjun! Based on your Class 10 completion in Hyderabad, your 75% progress in Python Fundamentals, and your interest in problem-solving, building an AI Study Assistant this weekend is your highest-leverage move.”
              </p>
            </div>

            <button
              onClick={() => onEnterApp('agent')}
              className="shrink-0 px-6 py-3.5 rounded-2xl bg-white text-slate-950 hover:bg-slate-100 font-bold text-sm flex items-center gap-2 shadow-xl transition-colors"
            >
              <span>Try CareerOS Agent Live</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Final Footer CTA */}
      <footer className="relative z-10 max-w-4xl mx-auto px-4 sm:px-8 py-16 text-center">
        <h2 className="text-2xl sm:text-4xl font-bold text-white">
          Ready to turn potential into a plan?
        </h2>
        <p className="text-sm text-slate-400 mt-2 mb-6">
          Jump straight into Arjun Kumar’s interactive workspace—no sign-up barrier.
        </p>
        <button
          onClick={() => onEnterApp('overview')}
          className="px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-bold text-base shadow-xl shadow-violet-600/25 inline-flex items-center gap-2"
        >
          <span>Launch CareerOS AI</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </footer>
    </div>
  );
}