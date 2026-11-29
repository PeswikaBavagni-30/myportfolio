// AUTO-GENERATED from backend/src/data.js by scripts/sync-data.mjs. Do not edit here.
// Single source of truth for all portfolio content.
// Edit ONLY this file. `npm run sync-data` (also run automatically before
// `npm run dev` / `npm run build` in the frontend) copies it to frontend/src/data.js.

export const portfolio = {
  profile: {
    name: 'Chennaiahgari Peswika Bavagni',
    firstName: 'Peswika',
    shortName: 'CPB',
    role: 'AI/ML & Full-Stack Developer',
    currentPosition: 'B.Tech in Computer Science & Engineering',
    currentCompany: 'IIIT Kottayam',
    location: '',
    hometown: '',
    email: 'peswikabavagni30@gmail.com',
    phone: '+91 73308 68474',
    // Drop a square photo at frontend/public/profile.jpg and set this to '/profile.jpg'
    image: '',
    // Drop your resume at frontend/public/resume.pdf and set this to '/resume.pdf'
    resume: '/resume.pdf',
    summary:
      'Computer Science undergraduate at IIIT Kottayam (2024–2028), specializing in Machine Learning, NLP (BERT, DeBERTa-v3), and full-stack software development. Former Research Intern at NIT Warangal, passionate about building robust offline AI systems and scalable web applications.',
    headline:
      'I build NLP models that generalize to data they have never seen, and offline AI tools that run without the cloud. Research experience at NIT Warangal.',
    about: [
      'I am a Computer Science and Engineering undergraduate at IIIT Kottayam (2024–2028) with a strong foundation in data structures, algorithms, and machine learning.',
      'During my research internship at NIT Warangal, I developed an AI-generated text detection system using DeBERTa-v3, integrating contrastive learning and multi-sample dropout so it holds up on text from AI generators it never saw during training.',
      'Beyond research, I build production systems: an OpenAI-compatible LLM gateway that verifies the quality of cheaper models before routing traffic to them, SkillNest (a live marketplace with payments, map search and trust ranking), an offline-first AI Software Engineering Workbench powered by local Ollama models and RAG, and full-stack civic platforms like CivicLens.',
    ],
    availability: 'Open to opportunities',
    learning: ['RAG', 'LLMs', 'Agentic AI'],
    socials: {
      github: 'https://github.com/PeswikaBavagni-30',
      linkedin: 'https://www.linkedin.com/in/chennaiahgari-peswika-bavagni-91ab1b363',
      instagram: '',
      twitter: '',
    },
  },

  stats: [
    { value: '99.29%', label: 'detection accuracy on unseen AI text generators (NIT Warangal research)' },
    { value: '300+', label: 'algorithmic problems solved on LeetCode & Codeforces' },
    { value: 'GSSoC', label: '2026 open-source contributor, collaborating via Git & GitHub' },
    { value: '100%', label: 'offline AI workbench: local LLMs + RAG, zero cloud calls' },
  ],

  projects: [
    {
      category: 'Distributed Systems · LLM Infrastructure',
      title: 'LLM Gateway: Quality-Verified Routing',
      featured: true,
      image: '',
      live: 'https://llm-gateway-snowy.vercel.app',
      description:
        'An OpenAI-compatible LLM gateway that routes every request to the cheapest model that still meets a measured quality bar, across Anthropic, OpenAI, Gemini and local Llama. A sample of live traffic is shadow-evaluated against a reference model by an LLM judge; a route is demoted only when the one-sided 95% upper confidence bound of its score falls below the tenant\'s quality floor, with exponentially decayed statistics and background re-probing so improved models recover. Also ships semantic caching on pgvector (entity guard, freshness TTLs, adaptive per-route thresholds), circuit-breaker failover with fallback chains, per-tenant token-bucket rate limits and budgets in a single atomic Redis Lua script, streaming tool/function calling across providers with PII redacted before egress and restored inside tool-call arguments, data-residency routing with an independent audit log, and cost per business outcome for agent workflows (budgets, loop detection, kill switch). Every dependency has a latency budget, so the gateway degrades instead of blocking.',
      metrics: ['1.2 ms p50 · 5.6 ms p99 gateway overhead', '87–93% lower cost vs. single-model baseline (benchmark)', '46 tests · Linux benchmark in CI'],
      tech: ['Python', 'FastAPI', 'Redis', 'PostgreSQL', 'pgvector', 'OpenTelemetry', 'Prometheus', 'Grafana', 'Docker', 'Kubernetes', 'Claude API', 'GitHub Actions'],
      github: 'https://github.com/PeswikaBavagni-30/llm-gateway',
    },
    {
      category: 'Full Stack · Two-Sided Marketplace (Team Project)',
      title: 'SkillNest',
      featured: true,
      image: '',
      live: 'https://skillnest-topaz.vercel.app',
      description:
        'A marketplace where homemakers and local professionals (cooks, cleaners, tailors, beauticians) earn from their skills and customers book them with trust. Took it to production on Vercel (static React app plus a serverless Express API on one domain) with Supabase Postgres, Auth and Storage. Booking lifecycle as an audited state machine with a unique-index guarantee against double booking; Razorpay payments with server-side amounts, HMAC signature verification, idempotent webhooks and automatic refunds; "Near me" map search with cached OpenStreetMap geocoding and ~1 km location coarsening that also blocks distance triangulation; ranking by a Bayesian average with a lower-confidence-bound penalty and earned trust badges; email confirmation with signed, expiring tokens; email/SMS notifications with cron-driven reminders; and a hybrid assistant (deterministic rules for actions, Claude grounded in live catalog data and platform rules for questions, including Hinglish). Found and fixed security issues, including unauthenticated endpoints that exposed users\' home addresses.',
      metrics: ['Live, end-to-end tested incl. Razorpay checkout', '52 tests · GitHub Actions CI', '7 SQL migrations · private KYC storage'],
      tech: ['React', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'Razorpay', 'Leaflet', 'Claude API', 'Vercel', 'Jest', 'GitHub Actions'],
      github: 'https://github.com/PeswikaBavagni-30/SkillNest/tree/skillnest-v2',
    },
    {
      category: 'Offline AI · Local LLMs & RAG',
      title: 'Offline AI Workbench',
      featured: true,
      image: '',
      live: '',
      description:
        'An offline-first AI software engineering workbench powered by local Ollama models (Qwen 2.5-Coder) and RAG. Features local code generation, automated unit testing, requirements traceability matrix generation from SRS documents, automated code debugging, technical documentation generation, and static security/vulnerability analysis—completely private with zero cloud dependencies.',
      metrics: ['100% offline & private', 'Local LLMs & RAG pipeline', 'FastAPI & React'],
      tech: ['FastAPI', 'React', 'TypeScript', 'Ollama', 'RAG', 'Python', 'Docker'],
      github: 'https://github.com/PeswikaBavagni-30/offline-ai-workbench',
    },
    {
      category: 'Deep Learning · NLP Research',
      title: 'AI-Generated Text Detection',
      featured: true,
      image: '',
      live: '',
      description:
        'An AI-generated text detection system using a DeBERTa-v3-based classification model on the Multi-LLM News Dataset (developed during research at NIT Warangal). Evaluated with the Leave-One-Generator-Out (LOGO) approach to test generalization to unseen generators, reaching up to 99.29% accuracy by integrating Multi-Sample Dropout, class-weighted loss, and supervised contrastive learning with hyperparameter optimization.',
      metrics: ['99.29% accuracy on unseen generators', 'LOGO evaluation'],
      tech: ['DeBERTa-v3', 'PyTorch', 'Hugging Face', 'Contrastive Learning', 'Python', 'NLP'],
      github: 'https://github.com/PeswikaBavagni-30/AI-Generated-Text-Detection',
    },
    {
      category: 'Full Stack · Civic Tech',
      title: 'CivicLens',
      description:
        'A smart civic issue reporting platform built on the MERN stack with role-based authentication and real-time issue tracking. Features RESTful APIs and JWT-based authentication for secure frontend-backend communication, efficient MongoDB schema design, and a responsive dashboard with image upload, geolocation tagging, and status analytics for issue monitoring.',
      metrics: ['Role-based auth & tracking', 'Geolocation tagging & analytics'],
      tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs', 'Tailwind CSS'],
      github: 'https://github.com/PeswikaBavagni-30/civiclens-',
    },
    {
      category: 'NLP · Semantic Search',
      title: 'Movie Recommender with BERT Embeddings',
      description:
        'A content-based movie recommendation system using BERT and Sentence-Transformers embeddings to capture semantic similarity between movie metadata and descriptions. Computes cosine similarity matrices for fast nearest-neighbor recommendation retrieval and features an interactive Streamlit web interface for real-time search and personalized recommendations.',
      metrics: ['Cosine similarity matching', 'Streamlit interactive UI'],
      tech: ['Python', 'BERT', 'Sentence-Transformers', 'Scikit-learn', 'Streamlit', 'NLP'],
      github: 'https://github.com/PeswikaBavagni-30/movie-berth',
    },
    {
      category: 'Java · Networking & Concurrency',
      title: 'Multi-Threaded Chat Application',
      description:
        'A multi-threaded client-server chat system enabling real-time communication between multiple users concurrently. Features an interactive GUI built with Java Swing complete with chat bubbles, timestamps, and responsive layouts, alongside TCP/IP socket broadcasting and client thread management.',
      metrics: ['TCP/IP socket communication', 'Multi-client concurrency'],
      tech: ['Java', 'Swing', 'TCP/IP Sockets', 'Multithreading', 'OOP'],
      github: 'https://github.com/PeswikaBavagni-30/Chat-Application',
    },
    {
      category: 'Machine Learning · Cybersecurity',
      title: 'Malicious URL Detection',
      description:
        'A phishing and malicious URL detection system using lexical and statistical feature extraction from raw URLs. Implemented and benchmarked classification models including Logistic Regression, Random Forest, and Gradient Boosting, evaluated with Accuracy, Precision, Recall, and ROC-AUC metrics for robust threat classification.',
      metrics: ['Multi-model benchmarking', 'Lexical & statistical extraction'],
      tech: ['Python', 'Scikit-learn', 'Pandas', 'Feature Engineering', 'Gradient Boosting'],
      github: 'https://github.com/PeswikaBavagni-30/Malicious-Url-Detection',
    },
  ],

  stack: [
    ['Languages', ['Python', 'Java', 'C++', 'C', 'JavaScript', 'TypeScript', 'SQL']],
    ['AI / ML & NLP', [
      'PyTorch', 'Hugging Face', 'BERT', 'DeBERTa', 'Sentence Embeddings', 'RAG', 'Ollama',
      'Supervised Contrastive Learning', 'Scikit-learn', 'Gradient Boosting', 'Random Forest', 'Pandas', 'NumPy',
    ]],
    ['Web & Backend', ['React', 'FastAPI', 'Node.js', 'Express.js', 'Tailwind CSS', 'REST APIs', 'WebSockets', 'JWT', 'Razorpay', 'Claude API']],
    ['Data & Infrastructure', ['PostgreSQL', 'pgvector', 'Redis', 'Supabase', 'MongoDB', 'MySQL', 'Docker', 'Kubernetes', 'Vercel']],
    ['Observability & Tools', ['OpenTelemetry', 'Prometheus', 'Grafana', 'GitHub Actions', 'Jest', 'Pytest', 'Git', 'Linux', 'Streamlit', 'Jupyter']],
    ['Core CS', ['Data Structures & Algorithms', 'OOP', 'Multithreading', 'Unit Testing', 'Operating Systems', 'Computer Networks']],
  ],

  experience: [
    {
      period: 'May 2026 – Jul 2026 · Warangal',
      title: 'Research Intern (Completed)',
      org: 'National Institute of Technology (NIT) Warangal',
      stack: ['Python', 'PyTorch', 'DeBERTa-v3', 'Hugging Face', 'NLP', 'Supervised Contrastive Learning', 'Scikit-learn'],
      bullets: [
        'Developed an AI-generated text detection system using a DeBERTa-v3-based classification model on the Multi-LLM News Dataset.',
        'Evaluated the model using the Leave-One-Generator-Out (LOGO) approach to test its ability to generalize to previously unseen AI text generators.',
        'Improved model performance by integrating Multi-Sample Dropout, class-weighted loss, and supervised contrastive learning, reaching top accuracy on unseen generators (see project details).',
        'Conducted systematic experiments, hyperparameter optimization, and ablation studies to compare approaches and identify the most effective model configuration.',
      ],
    },
    {
      period: 'Aug 2024 – May 2028 · Kottayam',
      title: 'B.Tech, Computer Science & Engineering (CGPA: 8.9)',
      org: 'Indian Institute of Information Technology Kottayam',
      stack: ['Python', 'Java', 'C++', 'React', 'Node.js', 'PyTorch', 'Data Structures', 'Machine Learning'],
      bullets: [
        'Pursuing Bachelor of Technology in Computer Science and Engineering with strong foundational knowledge in core computer science disciplines.',
        'Coursework: Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Computer Networks, and Machine Learning.',
        'Solved 300+ algorithmic problems across LeetCode and Codeforces, developing rigorous problem-solving and algorithmic thinking.',
      ],
    },
  ],

  achievements: [
    {
      title: 'Competitive Programming (300+ Problems)',
      text: 'Solved 300+ algorithmic problems on LeetCode and regularly participate in Codeforces contests, demonstrating strong algorithmic reasoning and data structure skills.',
    },
    {
      title: 'GirlScript Summer of Code (GSSoC 2026)',
      text: 'Contributed to open-source software projects during GSSoC 2026, collaborating with developers worldwide using Git and GitHub.',
    },
  ],
};
