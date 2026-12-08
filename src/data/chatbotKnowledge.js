export const QUICK_PROMPTS = [
  "How can I contact Harshal?",
  "Share contact information",
  "Tell me about experience",
  "What projects has he built?",
  "What are his technical skills?",
  "Education & certifications",
];

const RESUME_URL = `${import.meta.env.BASE_URL}Harshal_Honade_Resume.pdf`;

const INTENTS = [
  {
    id: "how_to_contact",
    keywords: [
      "how to contact",
      "how can i contact",
      "reach him",
      "reach out",
      "send message",
      "contact form",
      "message harshal",
      "get in touch",
    ],
    reply:
      "You can contact Harshal directly on this website in 3 quick steps:\n\n1. Click 'Go to Contact Form' below (or scroll to the Contact section).\n2. Enter your Name, Email, and Message.\n3. Click 'Send Message' — it submits directly to his inbox.\n\nYou can also email him at harshalhonade@gmail.com or call +91-8010028645.",
    actions: [
      { label: "Go to Contact Form", href: "#contact" },
      { label: "Email Harshal", href: "mailto:harshalhonade@gmail.com" },
    ],
  },
  {
    id: "contact_info",
    keywords: [
      "contact",
      "email",
      "mail",
      "phone",
      "mobile",
      "number",
      "call",
      "linkedin",
      "github",
      "location",
      "address",
      "wardha",
      "where",
    ],
    reply:
      "Here is Harshal Honade's contact information:\n\n• Email: harshalhonade@gmail.com\n• Phone: +91-8010028645\n• Location: Wardha, Maharashtra - 442001, India\n• LinkedIn: linkedin.com/in/harshal-honade-568087369\n• GitHub: github.com/harsh-byre3\n\nHe is currently open to Java Full Stack Developer roles and freelance/full-stack projects.",
    actions: [
      { label: "Open Contact Form", href: "#contact" },
      { label: "Email", href: "mailto:harshalhonade@gmail.com" },
      { label: "Call", href: "tel:+918010028645" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/harshal-honade-568087369/",
        external: true,
      },
    ],
  },
  {
    id: "resume",
    keywords: ["resume", "cv", "download", "pdf"],
    reply:
      "You can download Harshal's latest Java Full Stack Developer resume (PDF) directly using the button below or from the Hero section.",
    actions: [
      {
        label: "Download Resume PDF",
        href: RESUME_URL,
        download: "Harshal_Honade_Resume.pdf",
      },
      { label: "Contact Harshal", href: "#contact" },
    ],
  },
  {
    id: "experience",
    keywords: [
      "experience",
      "work",
      "job",
      "intern",
      "internship",
      "cod wizard",
      "company",
      "fresher",
    ],
    reply:
      "Harshal worked as a Web Developer at Cod Wizard (December 2025 – June 2026), where he:\n\n• Built and maintained frontend interfaces with React.js, HTML, CSS, and JavaScript.\n• Developed backend services using Java, Spring Boot, and REST APIs.\n• Integrated frontend components with MySQL databases and implemented CRUD operations, validation, API testing, and debugging.",
    actions: [{ label: "View Experience Section", href: "#experience" }],
  },
  {
    id: "crm_project",
    keywords: ["real estate", "crm", "lead management", "excel", "rbac"],
    reply:
      "Real Estate CRM is a full-stack web application built with Java, Spring Boot, React.js, and MySQL. Harshal developed frontend and backend lead management features, CRUD operations, Excel-based lead uploads, authentication, and role-based access control (RBAC).",
    actions: [{ label: "View Projects", href: "#projects" }],
  },
  {
    id: "crypto_project",
    keywords: ["crypto", "cryptoplace", "bitcoin", "cryptocurrency"],
    reply:
      "CryptoPlace is a cryptocurrency information web app built with React.js and an external cryptocurrency API. It fetches and displays live market data dynamically using reusable UI components and responsive layouts.",
    actions: [{ label: "View Projects", href: "#projects" }],
  },
  {
    id: "mbti_project",
    keywords: ["myers", "briggs", "personality", "predictor", "ml", "machine learning"],
    reply:
      "Myers-Briggs Personality Predictor is a personality prediction web application where Harshal contributed to both frontend and backend, building interactive forms and integrating with a machine-learning-based prediction system.",
    actions: [{ label: "View Projects", href: "#projects" }],
  },
  {
    id: "projects",
    keywords: ["project", "projects", "built", "portfolio", "work samples"],
    reply:
      "Harshal has built several full-stack and frontend projects:\n\n1. Real Estate CRM — Lead management with CRUD, Excel uploads, authentication & RBAC (Java, Spring Boot, React.js, MySQL).\n2. CryptoPlace — Dynamic cryptocurrency tracker using React.js & external APIs.\n3. Myers-Briggs Personality Predictor — Interactive frontend/backend integrated with ML prediction.\n4. Modern Portfolio Website — Built with React.js and Tailwind CSS.",
    actions: [
      { label: "Jump to Projects", href: "#projects" },
      { label: "GitHub", href: "https://github.com/harsh-byre3", external: true },
    ],
  },
  {
    id: "skills",
    keywords: [
      "skill",
      "skills",
      "tech",
      "stack",
      "java",
      "spring",
      "react",
      "mysql",
      "sql",
      "database",
      "ai",
      "openai",
      "llm",
      "jwt",
      "hibernate",
      "jdbc",
      "tools",
    ],
    reply:
      "Harshal's technical skill set includes:\n\n• Languages: Java, C\n• Backend: Spring Boot, Hibernate, JDBC, REST APIs, Spring Security\n• Frontend: React.js, HTML5, CSS3, Bootstrap, JavaScript\n• Database & SQL: MySQL, Joins, Subqueries, Stored Procedures, Indexing, Query Optimization\n• AI & GenAI: Generative AI Fundamentals, Prompt Engineering, LLM & OpenAI API Integration\n• Tools & Core: Git, GitHub, Postman, VS Code, Maven, OOP, Collections, Exception Handling, DBMS, CRUD, JWT Authentication",
    actions: [{ label: "Download Resume PDF", href: RESUME_URL, download: "Harshal_Honade_Resume.pdf" }],
  },
  {
    id: "education_certs",
    keywords: [
      "education",
      "college",
      "degree",
      "cgpa",
      "university",
      "bdcoe",
      "graduation",
      "cert",
      "certificate",
      "certification",
      "hackerrank",
      "seed",
      "training",
    ],
    reply:
      "Education & Certifications:\n\n• B.E. in Computer Engineering — B.D. College of Engineering, Sewagram, Wardha (2022–2026 | CGPA: 6.78/10)\n• Full Stack Java Development — SEED Infotech, Nagpur (July 2025 – May 2026, Grade A+)\n• HackerRank Software Engineer Certification (07 Jun, 2026)\n• HackerRank Frontend React Developer Certification",
    actions: [{ label: "View Certifications", href: "#certifications" }],
  },
  {
    id: "about_hire",
    keywords: [
      "about",
      "who",
      "harshal",
      "hire",
      "available",
      "availability",
      "role",
      "language",
      "languages",
      "summary",
      "introduce",
    ],
    reply:
      "Harshal Honade is a Computer Engineering graduate and Java Full Stack Developer from Wardha, Maharashtra. He specializes in Java, Spring Boot, React.js, and MySQL, with practical experience in REST APIs, CRUD operations, JWT authentication, role-based access control, and Generative AI integration.\n\nHe speaks English, Hindi, and Marathi, and is actively looking for Java Full Stack Developer opportunities.",
    actions: [
      { label: "About Section", href: "#about" },
      { label: "Contact Harshal", href: "#contact" },
    ],
  },
  {
    id: "greeting",
    keywords: ["hi", "hello", "hey", "hii", "good morning", "good afternoon", "good evening"],
    reply:
      "Hi! I'm Harshal's Portfolio Assistant. Ask me anything about how to contact Harshal, his email/phone/LinkedIn, Java & React skills, Cod Wizard experience, projects, education, or certifications!",
    actions: [
      { label: "Contact Info", href: "#contact" },
      { label: "Download CV", href: RESUME_URL, download: "Harshal_Honade_Resume.pdf" },
    ],
  },
];

/**
 * Matches a user message against Harshal's portfolio knowledge base.
 * Scores multi-word phrases higher than single-word keyword hits.
 */
export function getChatbotReply(rawInput) {
  const query = rawInput.trim().toLowerCase();
  if (!query) {
    return {
      text: "Please type a question — for example, ask how to contact Harshal, his skills, experience, or projects.",
      actions: [{ label: "Go to Contact Form", href: "#contact" }],
    };
  }

  let bestIntent = null;
  let bestScore = 0;

  for (const intent of INTENTS) {
    let score = 0;
    for (const kw of intent.keywords) {
      if (query.includes(kw)) {
        score += kw.includes(" ") ? 3 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestIntent = intent;
    }
  }

  if (bestIntent && bestScore > 0) {
    return {
      text: bestIntent.reply,
      actions: bestIntent.actions || [],
    };
  }

  return {
    text: "I can help with Harshal's contact details, how to send him a message, his Cod Wizard experience, Java/Spring Boot/React skills, projects (Real Estate CRM, CryptoPlace, MBTI Predictor), education, and certifications.\n\nIf you have a specific question directly for Harshal, you can reach him at harshalhonade@gmail.com or via the Contact form.",
    actions: [
      { label: "Go to Contact Form", href: "#contact" },
      { label: "Email Harshal", href: "mailto:harshalhonade@gmail.com" },
    ],
  };
}
