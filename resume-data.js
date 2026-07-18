// ============================================================
// resume-data.js — Your Portfolio Resume Data
// Edit this file to customize your portfolio desktop OS!
// ============================================================

export const RESUME = {
  // ─── Personal Info ─────────────────────────────────────────
  name: 'Alex Developer',
  initials: 'AD',             // Shown on the boot screen and status bar logo
  tagline: 'Full-Stack Software Engineer · AI Specialist · Tech Blogger',
  bio: `I am a passionate software engineer with 3+ years of experience building scalable web applications and machine learning pipelines. Currently, I am a Technical Intern at TechCorp where I design cloud infrastructures and automate deployment workflows. I am highly interested in distributed systems, natural language processing, and creating seamless user experiences.`,
  email: 'alex.developer@example.com',
  phone: '+1 (555) 019-2834',

  // ─── Social Links ──────────────────────────────────────────
  social: {
    github: { url: 'https://github.com/username', username: 'username' },
    linkedin: { url: 'https://linkedin.com/in/username', username: 'username' },
    leetcode: { url: 'https://leetcode.com/username', username: 'username' },
    codechef: { url: '', username: '' }, // Leave empty if not applicable
    twitter: { url: 'https://twitter.com/username', username: 'username' },
    website: { url: 'https://yourportfolio.dev', label: 'yourportfolio.dev' }
  },

  // ─── Desktop Icons (Double-click to open) ──────────────────
  desktopIcons: [
    { emoji: '🐙', label: 'GitHub', url: 'https://github.com/username' },
    { emoji: '💼', label: 'LinkedIn', url: 'https://linkedin.com/in/username' },
    { emoji: '🧩', label: 'LeetCode', url: 'https://leetcode.com/username' },
    { emoji: '📧', label: 'Email Me', url: 'mailto:alex.developer@example.com' }
  ],

  // ─── Hero Stats (Shown in About Me app) ─────────────────────
  stats: [
    { value: '3.94', label: 'CGPA / 4.0' },
    { value: '15+', label: 'Projects Built' },
    { value: '250+', label: 'Leetcode Solved' },
    { value: '3★', label: 'CodeChef Peak' }
  ],

  // ─── Education ─────────────────────────────────────────────
  education: [
    {
      school: 'State University',
      degree: 'B.S. in Computer Science & Engineering',
      gpa: '3.94 / 4.0',
      years: '2022 – 2026',
      honors: 'Dean\'s List for 4 semesters'
    },
    {
      school: 'IIT Madras',
      degree: 'Diploma in Data Science',
      gpa: '71 Credits Completed',
      years: '2023 – 2025',
      honors: ''
    }
  ],

  // ─── Work Experience ───────────────────────────────────────
  experience: [
    {
      company: 'TechCorp Solutions',
      role: 'Technical Intern I',
      location: 'New York, USA',
      date: 'Jan 2026 – Present',
      bullets: [
        'Developed an LLM + RAG-based log analysis platform, processing over 10,000+ jobs with an average analysis time of 75 seconds.',
        'Designed Python SDK and automated REST API workflows for virtualization testing, increasing productivity by 40%.'
      ],
      tags: ['Python', 'LLM', 'RAG', 'REST APIs', 'Docker']
    },
    {
      company: 'DataAnalytica',
      role: 'Data Analyst Intern',
      location: 'Remote',
      date: 'Dec 2025',
      bullets: [
        'Analyzed over 41,000 marketing data points using classification algorithms, delivering a 15% increase in conversion rate predictions.',
        'Built interactive data visualization dashboards using Python (Matplotlib, Seaborn) and Tableau.'
      ],
      tags: ['Python', 'Pandas', 'Scikit-Learn', 'Tableau']
    }
  ],

  // ─── Skills ────────────────────────────────────────────────
  skills: [
    { icon: '💻', name: 'Programming', items: ['Python', 'JavaScript (ES6+)', 'C++', 'SQL'] },
    { icon: '🌐', name: 'Networking & Web', items: ['TCP/IP', 'HTTP/REST', 'DNS', 'React.js', 'Node.js'] },
    { icon: '🔧', name: 'Tools & Platforms', items: ['Linux', 'Git & GitHub', 'Google Cloud (GCP)', 'Docker', 'Vite'] },
    { icon: '🤖', name: 'Machine Learning', items: ['PyTorch', 'Scikit-Learn', 'Pandas', 'NumPy', 'BERT', 'NLP', 'RAG'] },
    { icon: '📚', name: 'Core Computer Science', items: ['DSA', 'OOP', 'Operating Systems', 'DBMS', 'Computer Networks'] }
  ],

  // ─── Projects ──────────────────────────────────────────────
  projects: [
    {
      name: 'DeepGrade — AI Handwritten Evaluator',
      subtitle: 'AI Handwriting Recognition & Evaluation',
      description: 'An automated grading tool that uses Computer Vision (GCP Vision API) for text extraction and LLMs for semantic scoring. Outperformed BERT baseline evaluation by 65% with a Mean Absolute Error (MAE) of 0.058.',
      url: 'https://github.com/username/DeepGrade',
      metrics: [
        { value: '0.058', label: 'MAE Score' },
        { value: '65%', label: 'vs BERT Baseline' }
      ],
      tags: ['Python', 'NLP', 'Vision API', 'DeepSeek', 'BERT']
    },
    {
      name: 'Bank Telemarketing Predictor',
      subtitle: 'Customer Subscription Classification',
      description: 'A predictive ML model that analyzes client demographic and interaction history to optimize marketing target selections. Tuned models like Random Forest and SGD Classifiers to achieve a top 10% competition score.',
      url: 'https://github.com/username/Prediction-of-success-of-Bank-Telemarketing',
      metrics: [
        { value: 'Top 10%', label: 'Rank' },
        { value: '41K+', label: 'Data Points' }
      ],
      tags: ['SGD Classifier', 'Random Forest', 'KNN', 'Scikit-Learn']
    }
  ],

  // ─── Publications ──────────────────────────────────────────
  publications: [
    {
      title: 'Evaluating Semantic Similarities Using Large Language Models',
      venue: 'Journal of Intelligent Web Systems (JIWS)',
      status: 'Published', // 'Published' or 'Presented'
      details: 'Q1 Journal · Impact Factor: 3.5',
      url: 'https://doi.org/10.1000/xyz123'
    },
    {
      title: 'A High-Throughput Remote Data Acquisition System',
      venue: 'IEEE ICCD 2025',
      status: 'Presented',
      details: 'International Conference on Computer Design',
      url: ''
    }
  ],

  // ─── Achievements ──────────────────────────────────────────
  achievements: [
    { icon: '🏆', text: '<strong>Top 75 / 30,000+</strong> finalists in national level coding challenge 2025' },
    { icon: '🎓', text: 'Completed <strong>Diploma in Data Science</strong> from premier institute (71 credits)' },
    { icon: '⭐', text: 'Peak coding rating of <strong>1620</strong> (3★) on competitive programming portals' },
    { icon: '🚀', text: '<strong>Semi-Finalist</strong> in major software track engineering hackathon 2024' }
  ],

  // ─── Leadership ────────────────────────────────────────────
  leadership: [
    { icon: '📌', title: 'Student Placement Coordinator', description: 'Coordinated campus placements for 1,000+ engineering graduates.' },
    { icon: '📰', title: 'Technical Newsletter Editor', description: 'Edited 4 technical editions reaching over 500+ active students.' }
  ]
};
