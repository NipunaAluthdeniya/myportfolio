export const navItems = [
  { name: "About", link: "#about" },
  // { name: "Projects", link: "#projects" },
  // { name: "Testimonials", link: "#testimonials" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title:
      "I enjoy working in collaborative teams and believe in open communication. ",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/teamwork.png",
    spareImg: "",
  },
  {
    id: 2,
    title:
      "I’m flexible with time zones and happy to adapt for effective communication.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "I constantly try to improve",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "IEEE Best Student Paper Award winner, 2024",
    description: "RAG-based NLP research",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },

  {
    id: 5,
    title: "Would you like to take a look at my CV?",
    description: "Download CV",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/downloadcv.png",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Have a role or a project in mind? Let's talk.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    title: "Polling App",
    des: "Polling App is a web application where users can register, log in, create polls, and interact with others by liking and commenting on polls.",
    img: "/PollApp.png",
    iconLists: ["/re.svg", "/material-ui.svg", "/vitejs-original-logo.svg", "/spring-original-wordmark-logo.svg", "/mysql-original-wordmark-logo.svg"],
    link: "https://poll-react-nu.vercel.app/",
    frontendLink: "https://github.com/NipunaAluthdeniya/poll-react",
    backendLink: "https://github.com/NipunaAluthdeniya/poll-spring-boot",
  },
  {
    id: 2,
    title: "Medical Assistant App",
    des: "A RAG-based Medical Assistant App that allows users to upload PDFs and ask questions based on their content. Built using FastAPI, LangChain, and Streamlit, it retrieves relevant information from documents to generate accurate, context-aware answers.",
    img: "/MedicalAssistant.png",
    iconLists: ["/streamlit.svg", "/fastapi.svg", "/langchain.png"],
    link: "https://medicalassistantapp.streamlit.app/",
    frontendLink: "https://github.com/NipunaAluthdeniya/MedicalAssistantApp",
    backendLink: "https://github.com/NipunaAluthdeniya/MedicalAssistantApp",
  },
  // {
  //   id: 3,
  //   title: "AI Image SaaS - Canva Application",
  //   des: "A REAL Software-as-a-Service app with AI features and a payments and credits system using the latest tech stack.",
  //   img: "/p3.svg",
  //   iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/three.svg", "/c.svg"],
  //   link: "/ui.aiimg.com",
  // },
  // {
  //   id: 4,
  //   title: "Animated Apple Iphone 3D Website",
  //   des: "Recreated the Apple iPhone 15 Pro website, combining GSAP animations and Three.js 3D effects..",
  //   img: "/p4.svg",
  //   iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/three.svg", "/gsap.svg"],
  //   link: "/ui.apple.com",
  // },
];

export const publications = [
  {
    id: 1,
    title: "Centralized and Labeled Academic Journal Library Using Machine Learning & Deep Learning Approaches",
    source: "ieeexplore.ieee.org",
    award: "Best Student Paper Award, IEEE ICIPRoB 2024",
    thumbnail: "/ieee.png",
    link: "https://ieeexplore.ieee.org/document/10544300",
  },
  {
    id: 2,
    title: "Layout Aware Research Paper Parsing and Draft Research Paper Layout-Error Detection Using NLP and Rule-based Techniques",
    source: "ieeexplore.ieee.org",
    thumbnail: "/ieee.png",
    link: "https://ieeexplore.ieee.org/abstract/document/10857771",
  }
];

export const workExperience = [
  {
    id: 1,
    title: "Software Engineer",
    company: "Exam Genius FZCO",
    period: "Apr 2026 – Present",
    location: "Colombo, Sri Lanka",
    summary:
      "THESSA and ATHENA, an AI-powered learning platform: Student Portal, Teacher Portal and a Python analytics engine",
    points: [
      "Built core Student Portal features end to end with Laravel, Vue 3 and MySQL: dashboard, class resources, online classes, grade book, calendar and a real-time class chat.",
      "Secured the portal with Auth0 and Laravel Sanctum, policy-based authorisation, route guards, CSRF handling and session keepalive, plus a shared Axios client that handles silent re-authentication, rate limiting and offline detection.",
      "Built self-hosted video lessons with Video.js and AWS S3 signed-URL streaming, including resume playback, completion tracking, bookmarks and in-lesson notes.",
      "Developed the AI goal planner in the Python / FastAPI analytics engine, which turns a student’s target grades into a weekly study plan, with readiness scoring, feasibility checks and safeguards against forecasting from too little data.",
      "Built an LLM cost-tracking module that logs every OpenAI call, including calls inside LangGraph agents, with tokens, cost and latency per student and endpoint, using LangChain callbacks and FastAPI middleware.",
      "Built role-based analytics dashboards (Admin, Teacher, Student, Course and Class Performance) with Vue 3, Pinia and ApexCharts, backed by report card and performance-trend REST APIs for the web and mobile apps, plus an LLM-generated teacher report using RAG over a vector database.",
      "Led a UI refactor of the Teacher Portal admin modules and created shared Vue 3 components (alerts, skeleton loaders, empty states) now used across both portals.",
      "Fixed production defects, including a data-loss bug in the MySQL-to-vector-database sync, built a simulation mode to test months of student activity, wrote automated tests with pytest and PHPUnit, and mentored 2 interns.",
    ],
    thumbnail: "/EG.png",
    technologies: ["Vue 3", "Laravel", "MySQL", "Python", "FastAPI", "LangChain", "AWS S3"],
  },
  {
    id: 2,
    title: "Software Engineer",
    company: "IFS R&D International (Pvt) Ltd.",
    period: "Jul 2024 – Jan 2026",
    location: "Colombo, Sri Lanka",
    summary: "Aviation ERP, Maintenance Execution domain",
    points: [
      "Developed and enhanced Line Maintenance and Hangar Maintenance modules with Java EE, PL/SQL and Oracle, used in live airline operations.",
      "Built event-driven frontend components with React.js in a micro-frontend architecture, backed by Java APIs and PL/SQL business logic.",
      "Designed and implemented RESTful integrations between IFS Supply Chain and third-party systems, using synchronous and asynchronous messaging for fault tolerance, to support stock control and aviation materials management.",
      "Built core Labor Hours and Skill Validation features (time tracking, controlled work assignments, bulk sign-off workflows and technician skill checks) across web and mobile.",
      "Integrated Work Orders with Work Tasks using aviation task models and object-oriented inheritance while keeping backward compatibility.",
      "Improved mobile app offline functionality and optimised application startup time for low-connectivity operational environments.",
      "Diagnosed and resolved high-priority production issues across multiple releases, working with QA, architects and business stakeholders, and supported delivery through CI/CD pipelines with Bitbucket, Docker and AWS.",
      "Mentored interns and junior developers through code reviews and clean coding practices.",
    ],
    thumbnail: "/ifslogo.png",
    technologies: ["Java EE", "PL/SQL", "Oracle", "React.js", "RESTful APIs"],
  },
  {
    id: 3,
    title: "Trainee Software Engineer",
    company: "Pristine Solutions (Pvt) Ltd.",
    period: "Jan 2023 – Jul 2023",
    location: "Colombo, Sri Lanka",
    summary: "",
    points: [
      "Contributed to full-stack enterprise web applications with Angular, React.js, Node.js and C# / .NET, including Harcourts Web, Domex and TPL Web, working directly with clients to gather requirements and deliver enhancements.",
      "Developed SAP Business One-integrated solutions using SAP HANA, XS JavaScript (XSJS) and REST services, and fixed production issues reported by clients.",
    ],
    thumbnail: "/pristinelogo.jpg",
    technologies: ["Angular", "Node.js", "C# / .NET", "SAP HANA", "XSJS"],
  },
];

export const education = [
  {
    id: 1,
    degree: "Bachelor of Science (Hons) in Information Technology",
    institution: "University of Moratuwa, Sri Lanka",
    period: "Dec 2024",
    result: "Second Class Upper Division (GPA: 3.43 / 4.20)",
  },
];

export const socialMedia = [
  {
    id: 1,
    img: "/git.svg",
    name: "GitHub",
    link: "https://github.com/NipunaAluthdeniya",
  },
  {
    id: 2,
    img: "/link.svg",
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/nipuna-aluthdeniya",
  },
];
