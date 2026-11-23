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
    image: '',
    summary:
      'Computer Science undergraduate at IIIT Kottayam (2024–2028), specializing in Machine Learning, NLP (BERT, DeBERTa-v3), and full-stack software development. Former Research Intern at NIT Warangal, passionate about building robust offline AI systems and scalable web applications.',
    headline:
      'I build AI/ML solutions, offline AI systems, and scalable full-stack applications, with deep learning research experience from NIT Warangal.',
    about: [
      'I am a Computer Science and Engineering undergraduate at IIIT Kottayam (2024–2028) with a strong foundation in data structures, algorithms, and machine learning.',
      'During my research internship at NIT Warangal, I developed an AI-generated text detection system using DeBERTa-v3, integrating contrastive learning and multi-sample dropout to achieve 99.29% accuracy on unseen generators under the LOGO evaluation scheme.',
      'Beyond research, I build practical engineering systems: an offline-first AI Software Engineering Workbench powered by local Ollama models and RAG, full-stack civic platforms like CivicLens, and real-time distributed applications.',
    ],
    availability: 'Open to opportunities',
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
    { value: '8.9', label: 'CGPA in B.Tech CSE at IIIT Kottayam' },
    { value: '6+', label: 'end-to-end ML, offline AI & full-stack systems developed' },
  ],

  projects: [
    {
      category: 'Offline AI · Local LLMs & RAG',
      title: 'Offline AI Workbench',
      description:
        'An offline-first AI software engineering workbench powered by local Ollama models (Qwen 2.5-Coder) and RAG. Features local code generation, automated unit testing, requirements traceability matrix generation from SRS documents, automated code debugging, technical documentation generation, and static security/vulnerability analysis—completely private with zero cloud dependencies.',
      metrics: ['100% offline & private', 'Local LLMs & RAG pipeline', 'FastAPI & React'],
      tech: ['FastAPI', 'React', 'TypeScript', 'Ollama', 'RAG', 'Python', 'Docker'],
      github: 'https://github.com/PeswikaBavagni-30/offline-ai-workbench',
    },
    {
      category: 'Deep Learning · NLP Research',
      title: 'AI-Generated Text Detection',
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
    ['Languages', ['C', 'C++', 'Java', 'Python', 'JavaScript', 'TypeScript', 'SQL']],
    ['AI / ML & NLP', [
      'NLP', 'Text Classification', 'BERT', 'DeBERTa', 'Sentence Embeddings', 'RAG',
      'Supervised Contrastive Learning', 'PyTorch', 'Hugging Face', 'Scikit-learn', 'Pandas', 'NumPy',
    ]],
    ['ML Algorithms', [
      'Logistic Regression', 'Linear Regression', 'Random Forest', 'Decision Trees',
      'Support Vector Machine (SVM)', 'Naive Bayes', 'K-Nearest Neighbors (KNN)', 'Gradient Boosting',
    ]],
    ['Web & Backend', [
      'FastAPI', 'React', 'Node.js', 'Express.js', 'Tailwind CSS', 'RESTful APIs', 'WebSockets', 'Ollama',
    ]],
    ['Databases & Storage', ['MongoDB', 'MySQL', 'SQL', 'RDBMS']],
    ['Tools & Platforms', [
      'Git', 'GitHub', 'Docker', 'Linux', 'VS Code', 'Streamlit', 'Google Colab', 'Jupyter Notebook',
    ]],
    ['Core & Software Engineering', [
      'Data Structures & Algorithms', 'OOPS', 'Multithreading', 'SDLC', 'Unit Testing', 'Debugging',
    ]],
  ],

  experience: [
    {
      period: 'Aug 2024 – May 2028 · Kottayam',
      title: 'B.Tech, Computer Science & Engineering (CGPA: 8.9)',
      org: 'Indian Institute of Information Technology Kottayam',
      stack: ['Python', 'Java', 'C++', 'React', 'Node.js', 'PyTorch', 'Data Structures', 'Machine Learning'],
      bullets: [
        'Pursuing Bachelor of Technology in Computer Science and Engineering with an 8.9 CGPA and strong foundational knowledge in core computer science disciplines.',
        'Coursework: Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Computer Networks, and Machine Learning.',
        'Solved 300+ algorithmic problems across LeetCode and Codeforces, developing rigorous problem-solving and algorithmic thinking.',
      ],
    },
    {
      period: 'May 2026 – Jul 2026 · Warangal',
      title: 'Research Intern (Completed)',
      org: 'National Institute of Technology (NIT) Warangal',
      stack: ['Python', 'PyTorch', 'DeBERTa-v3', 'Hugging Face', 'NLP', 'Supervised Contrastive Learning', 'Scikit-learn'],
      bullets: [
        'Developed an AI-generated text detection system using a DeBERTa-v3-based classification model on the Multi-LLM News Dataset.',
        'Evaluated the model using the Leave-One-Generator-Out (LOGO) approach to test its ability to generalize to previously unseen AI text generators.',
        'Improved model performance by integrating Multi-Sample Dropout, class-weighted loss, and supervised contrastive learning, achieving up to 99.29% accuracy on unseen generators.',
        'Conducted systematic experiments, hyperparameter optimization, and ablation studies to compare approaches and identify the most effective model configuration.',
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
    {
      title: 'AI Research Excellence at NIT Warangal',
      text: 'Achieved 99.29% accuracy on unseen AI text generators using DeBERTa-v3 and contrastive learning during research internship at NIT Warangal.',
    },
    {
      title: 'End-to-End System Development',
      text: 'Engineered multiple end-to-end applications including an offline AI software engineering workbench, MERN civic platform, BERT recommendation system, and socket chat application.',
    },
  ],
};
