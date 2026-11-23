// Client-side intelligent answering engine for Synapse assistant.
// Answers in Peswika's authentic first-person voice with depth, confidence,
// and precision, ensuring visitors always get instant, rich answers even if
// the backend server is sleeping or offline.

const norm = (s) => ` ${String(s || '').toLowerCase().replace(/[^a-z0-9+#.\s-]/g, ' ').replace(/\s+/g, ' ').trim()} `;

export function offlineAnswer(data, rawMessage) {
  const { profile: p, projects = [], stack = [], experience = [], achievements = [] } = data;
  const msg = norm(rawMessage);
  const s = p.socials || {};

  // 1. Small talk & greetings
  if (/^\s*(hi+|hello|hey+|hola|namaste|yo|good (morning|afternoon|evening))\b/i.test(msg) && msg.trim().split(' ').length <= 4) {
    return `Hey, thanks for stopping by! I'm Synapse, answering as Peswika. Feel free to ask me about my AI/ML research at NIT Warangal, projects like the Offline AI Workbench or CivicLens, my coding standards, technical skills, or why you should hire me!`;
  }
  if (/\b(how\s+are\s+you|how\s+you\s+doing|hows\s+it\s+going|whats\s+up)\b/i.test(msg)) {
    return `Doing great, thanks for asking! I'm currently busy exploring deep learning architectures, building full-stack applications, and solving algorithmic challenges. What would you like to explore today?`;
  }

  // 2. Bot Identity (STRICT: only when specifically asking if Synapse is a bot/AI/human or who made it)
  // NEVER triggers on "what are your skills" or "what are you working on"
  if (/\b(are\s+you\s+(a\s+|an\s+)?(bot|ai|robot|real|human)|who\s+are\s+you|who\s+made\s+you|who\s+built\s+you|what\s+is\s+synapse)\b/i.test(msg)) {
    return `I'm Synapse, Peswika's AI assistant! I answer questions about her background, projects, research, and skills in her own voice. For anything important or to discuss opportunities, she'd love to connect directly with you via the [contact page](/contact) or at [${p.email}](mailto:${p.email})!`;
  }

  // 3. Why hire me / Fit for role / Strengths
  if (/\b(why(\s+should\s+(we|i))?\s+hire|hire\s+(you|her|peswika)|fit\s+for|why\s+choose\s+you|strengths?|candidate|why\s+you)\b/i.test(msg)) {
    return `That's a great question! I believe you should hire me because I bring a unique combination of deep AI/ML research experience, strong full-stack execution, and solid computer science fundamentals:

- **Applied AI & NLP Research:** During my research internship at NIT Warangal, I designed an AI-generated text detection system using DeBERTa-v3 and supervised contrastive learning. Evaluated under the strict Leave-One-Generator-Out (LOGO) protocol, it achieved **99.29% accuracy** on unseen AI generators.
- **End-to-End System Engineering:** I don't just train models—I build complete, usable software. My **Offline AI Workbench** runs local Ollama LLMs and RAG pipelines 100% privately without cloud dependencies, and **CivicLens** is a full-featured MERN civic tracking platform with role-based auth and geolocation tagging.
- **Strong Algorithmic Foundation:** Solved **300+ problems** across LeetCode and Codeforces, maintaining an **8.9 CGPA** in Computer Science & Engineering at IIIT Kottayam.
- **Open-Source & Collaboration:** Active contributor in GirlScript Summer of Code (GSSoC 2026), committed to clean code, unit testing, and agile teamwork.

I'm eager to bring this passion, rigor, and end-to-end execution to your engineering team! Would you like to hear more about my projects or research?`;
  }

  // 4. Coding Standards / Best Practices / SOLID Architecture
  if (/\b(coding\s+standards?|coding\s+practices?|code\s+quality|solid(\s+principles?)?|clean\s+code|best\s+practices?|design\s+patterns?|unit\s+test(ing|s)?)\b/i.test(msg)) {
    return `I hold myself to high software engineering standards and prioritize clean, maintainable, and reliable code:

- **SOLID Principles & Modular Architecture:** I structure applications with strict separation of concerns—keeping models, controllers, and services decoupled. In projects like **CivicLens** and the **Offline AI Workbench**, this modularity makes codebases easy to test, extend, and refactor.
- **Testing & Verification:** I write unit and integration tests to validate API contracts, error states, and edge cases early in the development lifecycle.
- **Defensive Programming & Logging:** Comprehensive error handling, graceful fallbacks, structured logging, and thorough input sanitization to ensure production reliability and easy debugging.
- **Documentation & Git Discipline:** Meaningful commit messages, modular pull requests, and clear README documentation with architectural diagrams, API schemas, and reproduction steps.

What software quality standards are most important for your engineering team?`;
  }

  // 5. Coding Knowledge / Problem Solving / DSA / LeetCode
  if (/\b(coding\s+knowledge|coding\s+skills?|problem\s+solving|dsa|data\s+structures|algorithms?|leetcode|codeforces|competitive\s+programming)\b/i.test(msg)) {
    return `My coding knowledge is grounded in rigorous algorithmic fundamentals and practical system design:

- **Data Structures & Algorithms:** Solved **300+ problems** on LeetCode and active on Codeforces. I have strong command over graph traversal, dynamic programming, trees, sorting, two-pointer techniques, and algorithmic complexity (Big-O analysis).
- **Core Languages:** Proficient in C, C++, Java, and Python. I write clean, object-oriented, multithreaded code—like my multi-threaded Java TCP socket chat application that supports concurrent client broadcasting.
- **Full-Stack Engineering:** Hands-on experience developing RESTful APIs, asynchronous workflows, and database integration using React, Node.js, Express, MongoDB, and FastAPI.
- **Academic Foundation:** Maintaining an **8.9 CGPA** in Computer Science & Engineering at IIIT Kottayam, pairing theoretical rigor with continuous project building.

Would you like to know how I approach a challenging algorithmic or architecture problem?`;
  }

  // 6. NIT Warangal Research (explicit inquiry)
  if (/\b(warangal|nit(\s+warangal)?|research(\s+intern(ship)?)?|deberta(-?v3)?|logo|leave\s*one\s*generator\s*out|ai\s*generated\s*text)\b/i.test(msg)) {
    return `During my research internship at **National Institute of Technology (NIT) Warangal** (May 2026 – Jul 2026):

- **Problem:** AI text generators produce increasingly convincing synthetic text. Detecting them across different, unseen generator models is a major open challenge in NLP.
- **Architecture:** Developed an AI-generated text detection classification model using **DeBERTa-v3** on the Multi-LLM News Dataset.
- **Generalization (LOGO):** Evaluated using the **Leave-One-Generator-Out (LOGO)** approach to test generalization to unseen generators.
- **Results:** Integrated **Multi-Sample Dropout**, class-weighted loss, and **supervised contrastive learning** to achieve up to **99.29% accuracy** on unseen generators.
- **Code:** [GitHub](https://github.com/PeswikaBavagni-30/AI-Generated-Text-Detection)

Would you like to hear more about the contrastive learning formulation or the hyperparameter ablation studies?`;
  }

  // 7. Offline AI Workbench
  if (/\b(offline\s+ai(\s+workbench)?|workbench|ollama|local\s+llms?|rag\s+workbench|qwen)\b/i.test(msg)) {
    return `**Offline AI Workbench** is a privacy-first, 100% local AI software engineering suite:

- **Zero Cloud Dependencies:** Powered entirely by local **Ollama** models (such as Qwen 2.5-Coder) and local vector embeddings. No data ever leaves your machine, and no paid cloud APIs or internet connection are required.
- **Key Capabilities:**
  - Local code generation & automated debugging.
  - Automated unit test synthesis for multiple programming languages.
  - Requirements Traceability Matrix (RTM) generation directly from SRS documents.
  - Local RAG over codebases and technical documentation (PDFs, Markdown).
  - Static security and vulnerability analysis.
- **Tech Stack:** FastAPI, React, TypeScript, Ollama, RAG pipelines, Docker, Python.
- **Code:** [GitHub](https://github.com/PeswikaBavagni-30/offline-ai-workbench)

Would you like to know how the local RAG pipeline or document indexing works?`;
  }

  // 8. CivicLens
  if (/\b(civiclens|civic\s*lens|civic\s*issue|smart\s*civic)\b/i.test(msg)) {
    return `**CivicLens** is a smart civic issue reporting platform built on the MERN stack:

- **Purpose:** Connects citizens directly with municipal administrators for rapid grievance resolution.
- **Features:** Citizens can report issues with photo uploads, automatic geolocation tagging, and real-time status tracking from submission to resolution.
- **Architecture:** Built with React and Tailwind CSS on the frontend, Express.js and Node.js on the backend, and MongoDB for scalable document storage.
- **Security:** Role-based access control (RBAC) with JWT authentication for secure citizen and admin portals.
- **Analytics:** An interactive dashboard tracks issue resolution turnaround times, heatmaps, and category breakdowns.
- **Code:** [GitHub](https://github.com/PeswikaBavagni-30/civiclens-)

Want to know more about the geolocation implementation or the MongoDB schema design?`;
  }

  // 9. Movie Recommender
  if (/\b(movie(\s+recommender)?|bert\s+embeddings?|movie-berth|recommendation(\s+system)?)\b/i.test(msg)) {
    return `**Movie Recommender with BERT Embeddings** is a semantic content-based recommendation platform:

- **Semantic Understanding:** Rather than relying merely on shallow keyword matching, it leverages **BERT** and **Sentence-Transformers** to extract dense contextual embeddings from movie descriptions, genres, and metadata.
- **Fast Similarity Search:** Precomputes embeddings and calculates **cosine similarity matrices** for instantaneous nearest-neighbor film recommendation retrieval.
- **Interactive UI:** Built with **Streamlit** to provide a clean web interface for searching, filtering, and exploring recommended titles in real time.
- **Code:** [GitHub](https://github.com/PeswikaBavagni-30/movie-berth)

Would you like to know how the BERT embeddings were generated and indexed?`;
  }

  // 10. Chat Application (Java)
  if (/\b(chat\s*app(lication)?|java\s*swing|tcp(\/ip)?|sockets?|multithreading)\b/i.test(msg)) {
    return `**Multi-Threaded Real-Time Chat Application** is a client-server messaging platform developed in Java:

- **Concurrency & Networking:** Implemented using Java **TCP/IP Sockets** and multithreading, allowing multiple users to connect and chat concurrently with real-time broadcast routing.
- **GUI:** Built with **Java Swing**, featuring customized message bubbles, user timestamps, active member lists, and clean window layouts.
- **Reliability:** Built with thread-safe client management, robust exception handling for connection drops, and documented architecture.
- **Code:** [GitHub](https://github.com/PeswikaBavagni-30/Chat-Application)`;
  }

  // 11. Malicious URL Detection
  if (/\b(malicious\s*urls?|phishing(\s*detection)?|url\s*detection)\b/i.test(msg)) {
    return `**Malicious URL Detection using Machine Learning** is a cyber-threat classification system:

- **Feature Engineering:** Extracts lexical, statistical, and structural features from raw URLs without executing them (e.g., token lengths, entropy, special characters, suspicious keywords).
- **Model Benchmarking:** Evaluated and compared multiple classification algorithms—Logistic Regression, Random Forest, and Gradient Boosting.
- **Evaluation:** Evaluated using Accuracy, Precision, Recall, and ROC-AUC metrics to ensure high detection accuracy while minimizing false positive flags.
- **Code:** [GitHub](https://github.com/PeswikaBavagni-30/Malicious-Url-Detection)`;
  }

  // 12. Key AI/ML Skills & Tech Stack
  if (/\b(skills?|tech\s*stack|toolkit|tools?|languages?|technolog(y|ies)|what\s+do\s+you\s+use)\b/i.test(msg)) {
    return `Here is an overview of my core technical stack across AI/ML, software engineering, and systems:

- **AI & Deep Learning:** DeBERTa-v3, BERT, Sentence-Transformers, PyTorch, Hugging Face Transformers, Supervised Contrastive Learning, RAG pipelines, Cosine Similarity, Multi-Sample Dropout.
- **Machine Learning & Data Science:** Scikit-learn, Pandas, NumPy, Feature Engineering, Data Preprocessing, Logistic Regression, Random Forest, Gradient Boosting, SVM, KNN, Naive Bayes.
- **Web & Full-Stack Development:** React, Node.js, Express.js, FastAPI, RESTful APIs, WebSockets, Tailwind CSS, HTML5, CSS3.
- **Languages:** Python, Java (Swing, TCP/IP Sockets, Concurrency), C++, C, JavaScript, SQL.
- **Databases & Tools:** MongoDB, MySQL, Ollama (local LLMs), Docker, Git, GitHub, Linux, Streamlit, Google Colab, VS Code.

Python, deep learning pipelines (NLP & RAG), and modern full-stack development are where I spend most of my time! Want to explore how I used these in a specific project?`;
  }

  // 13. Education / College / Degree / IIIT Kottayam
  if (/\b(education|college|university|degree|iiit(\s+kottayam)?|kottayam|study(ing)?|cgpa|gpa|grades?)\b/i.test(msg)) {
    return `I am currently pursuing my **Bachelor of Technology in Computer Science & Engineering** at **Indian Institute of Information Technology (IIIT) Kottayam** (Aug 2024 – May 2028), holding a **CGPA of 8.9 / 10**.

My coursework covers Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Computer Networks, and Machine Learning. Alongside academics, I focus on competitive programming (300+ solved problems) and building end-to-end software applications.`;
  }

  // 14. Achievements / Contests / GSSoC / LeetCode
  if (/\b(achievements?|accomplishments?|awards?|hackathons?|gssoc|girlscript)\b/i.test(msg)) {
    return `A few achievements I'm proud of:
- **300+ Algorithmic Problems Solved:** Solved over 300 problems across LeetCode and Codeforces, developing strong problem-solving and algorithmic thinking.
- **99.29% AI Detection Accuracy:** Developed an AI text detection system at NIT Warangal that achieved 99.29% accuracy on unseen generators using DeBERTa-v3 and contrastive learning.
- **GirlScript Summer of Code (GSSoC 2026):** Active open-source contributor, collaborating with developers worldwide using Git and GitHub.
- **Academic Standing:** Maintaining an 8.9 CGPA in Computer Science & Engineering at IIIT Kottayam.`;
  }

  // 15. Contact / Reach out / Email / LinkedIn
  if (/\b(contact|email|phone|reach|call|connect|message|linkedin|socials?|get\s+in\s+touch)\b/i.test(msg)) {
    return `I'd love to connect! You can reach me through any of these channels:
- **Email:** [${p.email}](mailto:${p.email})
- **Phone:** ${p.phone}
- **LinkedIn:** [Chennaiahgari Peswika Bavagni](${s.linkedin})
- **GitHub:** [PeswikaBavagni-30](${s.github})
- **Message:** You can also drop a direct note via the [contact page](/contact) right here on this site!`;
  }

  // 16. Resume / CV
  if (/\b(resume|résumé|cv)\b/i.test(msg)) {
    return `I'd be happy to share my résumé! Please reach out to me directly at [${p.email}](mailto:${p.email}) or send a quick message through the [contact page](/contact), and I'll send it right over.`;
  }

  // 17. Availability / Opportunities / Internships
  if (/\b(availab(le|ility)|open\s+to|hiring|opportunities|internships?|job\s+offer|full\s*-?\s*time|part\s*-?\s*time)\b/i.test(msg)) {
    return `I am **actively open to opportunities** in AI/ML engineering, deep learning/NLP research, and full-stack software development. If you're looking for someone who can take problems from research and mathematical intuition all the way to production-ready software, please reach out via [${p.email}](mailto:${p.email}) or the [contact page](/contact)!`;
  }

  // 18. General projects overview
  if (/\b(projects?|what\s+have\s+you\s+built|portfolio\s+work|show\s+me\s+your\s+work)\b/i.test(msg)) {
    return `Here are my featured projects across AI/ML research and full-stack software development:
1. **Offline AI Workbench:** Private local AI software engineering suite using Ollama & local RAG.
2. **AI-Generated Text Detection:** DeBERTa-v3 model with contrastive learning achieving 99.29% accuracy at NIT Warangal.
3. **CivicLens:** MERN-stack civic issue reporting platform with RBAC & geolocation analytics.
4. **Movie Recommender with BERT Embeddings:** Semantic content recommendation system using sentence embeddings & Streamlit.
5. **Multi-Threaded Chat Application:** Real-time Java socket client-server chat with multithreading & Swing GUI.
6. **Malicious URL Detection:** Machine learning pipeline for classifying phishing URLs using lexical & statistical features.

Which one would you like to explore in detail?`;
  }

  // 19. Tech concepts: RAG, Contrastive Learning, DeBERTa, SOLID, Cosine Similarity
  if (/\b(what\s+is\s+rag|retrieval\s+augmented\s+generation)\b/i.test(msg)) {
    return `**Retrieval-Augmented Generation (RAG)** is an AI architecture that combines information retrieval with large language models. Instead of relying solely on parametric weights, RAG retrieves relevant document chunks from a vector database using embeddings and injects them into the prompt as grounded context. In my **Offline AI Workbench**, I implemented a local RAG pipeline with Ollama that allows engineers to query entire codebases and software requirements specifications (SRS) privately without sending data to third-party cloud APIs.`;
  }
  if (/\b(contrastive\s+learning|supervised\s+contrastive)\b/i.test(msg)) {
    return `**Supervised Contrastive Learning** is a representation learning technique where the model is trained to pull embeddings from the same class closer together in vector space while pushing embeddings from different classes further apart. During my research at NIT Warangal, I paired supervised contrastive learning with DeBERTa-v3 on AI-generated text detection. This helped the model generalize beyond surface-level artifacts and achieve **99.29% accuracy on unseen LLM generators** under the Leave-One-Generator-Out (LOGO) protocol.`;
  }
  if (/\b(deberta|deberta\s+v3)\b/i.test(msg)) {
    return `**DeBERTa-v3** (Decoding-enhanced BERT with disentangled attention) improves on BERT and RoBERTa by disentangling content and relative positions into separate vectors and utilizing an enhanced mask decoder during pre-training. In my research at NIT Warangal, DeBERTa-v3 served as our backbone encoder for classifying human vs. AI-generated text, where its attention mechanism demonstrated superior sensitivity to synthetic phrasing.`;
  }
  if (/\b(cosine\s+similarity)\b/i.test(msg)) {
    return `**Cosine Similarity** measures the cosine of the angle between two multi-dimensional vectors, evaluating orientation rather than magnitude. It ranges from -1 to 1 (or 0 to 1 for normalized vectors). In my **Movie Recommender** project, I compute the cosine similarity between BERT contextual embeddings of movie descriptions to calculate semantic closeness and return nearest-neighbor film recommendations in real time.`;
  }
  if (/\b(solid|solid\s+principles?)\b/i.test(msg)) {
    return `**SOLID** represents five key principles of object-oriented design: Single Responsibility, Open-Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion. I adhere to SOLID principles to ensure codebases remain modular, decoupled, and straightforward to test—such as isolating business logic from data storage layers in CivicLens and creating modular model adapters in the Offline AI Workbench.`;
  }

  // 20. Default comprehensive fallback
  return `I can tell you all about my work and experience! Here are a few things we can explore:
- **Why Hire Me:** My strengths in AI research, full-stack development, and algorithmic problem-solving.
- **Projects:** The Offline AI Workbench, CivicLens, Movie Recommender, or Java Chat App.
- **Research:** AI-generated text detection at NIT Warangal with 99.29% accuracy.
- **Skills & Standards:** My technical toolkit, coding standards, and SOLID architecture.
- **Contact:** How to reach me for opportunities or collaborations.

What would you like to know more about?`;
}

// Simulates a smooth, natural typing stream for offline answers
export async function simulateStream(fullText, signal, onToken) {
  const words = fullText.split(/(\s+)/);
  for (let i = 0; i < words.length; i++) {
    if (signal?.aborted) break;
    onToken(words[i]);
    // Small natural delay: shorter for spaces, slightly longer for punctuation
    const delay = words[i].includes('\n') ? 22 : words[i].length > 1 ? 12 : 5;
    await new Promise((r) => setTimeout(r, delay));
  }
}
