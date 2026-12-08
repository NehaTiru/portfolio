import portrait from "@/assets/portrait.asset.json";
import chess from "@/assets/project-chess.asset.json";
import crop from "@/assets/project-crop.asset.json";
import cyclone from "@/assets/project-cyclone.asset.json";
import housing from "@/assets/project-housing.asset.json";
import iphone from "@/assets/project-iphone.asset.json";

export const profile = {
  name: "Neha Tirunagiri",
  portrait: portrait.url,
  eyebrow: "WELCOME TO MY PORTFOLIO",
  tagline: "An engineer by education, a learner by nature.",
  positioning:
    "I enjoy figuring out how things work, bringing ideas to life, and learning something new along the way. I believe there's always room to grow, both personally and professionally.",
  bio: "Hi, I'm Neha, I graduated from Iowa State University with a Bachelor's in Computer Science and minors in Data Science and Applied Artificial Intelligence. Through my experiences in software engineering, research, and teaching, I developed an interest not only in building technology but also in understanding how teams work together to bring ideas to life. This interest led me to pursue a Master's in Engineering Management at Purdue University, where I'm excited to take the next step in my professional journey.",
  quote: {
    text: "Dream, dream, dream. Dreams transform into thoughts, and thoughts result in action.",
    author: "A.P.J. Abdul Kalam",
  },
  email: "ne2004hat@gmail.com",
  location: "Ames, Iowa, United States",
  links: [
    { label: "GitHub", href: "https://github.com/NehaTiru" },
    { label: "LinkedIn", href: "https://linkedin.com/in/neha-tirunagiri" },
  ],
};

export const stats = [
  { value: "3+", label: "Years of intern experience" },
  { value: "10+", label: "Projects built" },
  { value: "8", label: "Roles held" },
];

export const highlights = [
  "First Place — PI515 AI Challenge (Statewide), 2025",
  "Best Project Award — COM S 309, 1st place out of 52 teams",
  "Undergraduate Research Assistant",
  "Academic Excellence Award (3 consecutive years)",
  "Dean's List (3 years)",
];

export type Role = {
  title: string;
  org: string;
  location: string;
  period: string;
  points: string[];
  tags: string[];
};

export const experience: { group: string; roles: Role[] }[] = [
  {
    group: "Industry",
    roles: [
      {
        title: "Software Developer Intern",
        org: "Buildertrend",
        location: "Omaha, Nebraska",
        period: "May 2025 – Aug 2025",
        points: [
          "Developed and deployed production-ready features for a React-based SaaS platform using ASP.NET Core and SQL Server",
          "Engineered full-stack features using React.js, TypeScript, JavaScript, and C# (.NET)",
          "Resolved 20+ production support tickets",
          "Delivered features in an Agile environment (Scrum, Kanban)",
        ],
        tags: ["React", "TypeScript", "C#", ".NET", "Agile"],
      },
      {
        title: "Data Research Analyst Intern",
        org: "Kingland",
        location: "Ames, Iowa",
        period: "May 2023 – Aug 2023",
        points: [
          "Provided data maintenance for capital markets and banking firms",
          "Conducted internet-based research for financial datasets",
          "Ensured data accuracy for client deliverables",
        ],
        tags: ["Data Analysis", "Research", "Financial Data"],
      },
    ],
  },
  {
    group: "Research",
    roles: [
      {
        title: "Undergraduate Research Assistant",
        org: "ISU Department of Computer Science",
        location: "Ames, Iowa",
        period: "Aug 2025 – Present",
        points: [
          "Building Split Fed, Split Learning, and Federated Learning pipelines",
          "Implementing client-server ResNet-18 partitioning",
          "Engineered HAM10000 medical imaging dataset pipeline",
          "Developing distributed training workflows on A100 GPUs",
        ],
        tags: ["PyTorch", "Deep Learning", "Distributed Systems", "GPU"],
      },
      {
        title: "AI Research Intern",
        org: "ISU Extension and Outreach",
        location: "Ames, Iowa",
        period: "May 2024 – July 2024",
        points: [
          "Developed AI-powered tool integrating Large Language Models (LLMs)",
          "Utilized React.js, Llama-Index, and Google Earth Engine",
          "Created custom SQL Agent for structured datasets",
          "Combined satellite imagery with Segformer models",
        ],
        tags: ["React", "LLMs", "Google Earth Engine", "SQL"],
      },
    ],
  },
  {
    group: "Teaching & Mentorship",
    roles: [
      {
        title: "Undergraduate Teaching Assistant",
        org: "ISU Department of ECE",
        location: "Ames, Iowa",
        period: "Aug 2025 – Jan 2026",
        points: [
          "Helped students build Android apps with Java and Android Studio",
          "Guided students through debugging and OOP concepts",
          "Worked with instructors for smooth lab operations",
        ],
        tags: ["Java", "Android", "OOP", "Mentorship"],
      },
      {
        title: "Computer Science Help Room Tutor",
        org: "Iowa State University",
        location: "Ames, Iowa",
        period: "Aug 2025 – Dec 2025",
        points: [
          "Provided one-on-one tutoring for CS students",
          "Helped with programming assignments and concepts",
          "Explained algorithms, data structures, and debugging techniques",
        ],
        tags: ["Teaching", "Problem Solving", "Communication"],
      },
      {
        title: "Mathematics Tutor",
        org: "ISU Academic Success Center",
        location: "Ames, Iowa",
        period: "Jan 2023 – May 2023",
        points: [
          "Tutored students in mathematics courses",
          "Helped students understand complex mathematical concepts",
          "Developed personalized learning strategies",
        ],
        tags: ["Mathematics", "Teaching", "Patience"],
      },
    ],
  },
  {
    group: "Technical Operations",
    roles: [
      {
        title: "Information Technology Support Specialist",
        org: "ISU Department of ECE",
        location: "Ames, Iowa",
        period: "Oct 2023 – May 2025",
        points: [
          "Provided technical support for faculty and students",
          "Managed computer labs and equipment",
          "Troubleshot hardware and software issues",
        ],
        tags: ["IT Support", "Troubleshooting", "Customer Service"],
      },
    ],
  },
];

export type Project = {
  title: string;
  association: string;
  date: string;
  description: string;
  image: string;
  stack: string[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    title: "Autonomous Robotic Chess System",
    association: "Iowa State University",
    date: "Dec 2025",
    description:
      "Built a fully autonomous robotic chess system that detects real chessboard states using computer vision, computes optimal moves with the Stockfish chess engine, and physically executes moves using a UR10e robotic arm. Integrates ROS, YOLO-based vision, MuJoCo simulation, and a web interface.",
    image: chess.url,
    stack: ["Python", "ROS", "YOLO", "React"],
    links: [
      { label: "Code", href: "https://github.com/NehaTiru/Autonomous-Robotic-Chess-System" },
      { label: "Watch demo", href: "https://www.youtube.com/watch?v=j55UGXcVj3g&t=1s" },
    ],
  },
  {
    title: "ByteForce Crop Disease Detection System",
    association: "Personal Project",
    date: "May 2025",
    description:
      "Award-winning AI system for sustainable farming that identifies plant diseases with 96%+ accuracy across multiple crops. Built comprehensive deep learning models using 100k+ images, achieving instant disease identification with weather-informed treatment recommendations.",
    image: crop.url,
    stack: ["Python", "TensorFlow", "React", "FastAPI"],
    links: [
      { label: "Code", href: "https://github.com/NehaTiru/ByteForce-AI-powered-crop-detection" },
    ],
  },
  {
    title: "AI Housing Insights ChatBot",
    association: "ISU Extension and Outreach",
    date: "July 2024",
    description:
      "AI-powered chatbot providing comprehensive housing insights through advanced data analysis, satellite imagery processing, and interactive mapping. Integrated NASA's Prithvi model for small community data analysis with image processing capabilities.",
    image: housing.url,
    stack: ["Python", "React", "LlamaIndex", "Google Earth Engine"],
    links: [
      { label: "Code", href: "https://github.com/NehaTiru/ai-housing-chatbot" },
      { label: "Watch demo", href: "https://www.youtube.com/watch?v=jyJ_YoebbUw" },
    ],
  },
  {
    title: "Cyclone Connect",
    association: "Iowa State University",
    date: "May 2024",
    description:
      "Multi-user campus management app with interfaces for students, advisors, and faculty. Includes real-time chat, scheduling, and health tools using WebSocket technology. Won 1st place out of 52 teams in App Development course.",
    image: cyclone.url,
    stack: ["Java", "Spring Boot", "MySQL", "WebSocket"],
    links: [
      { label: "Code", href: "https://github.com/NehaTiru/CycloneConnect" },
      { label: "Watch demo", href: "https://www.youtube.com/watch?v=XkTYOFwKoS0" },
    ],
  },
  {
    title: "iPhone E-commerce",
    association: "Iowa State University",
    date: "Dec 2023",
    description:
      "Comprehensive e-commerce platform featuring interactive 3D iPhone visualizations, secure checkout process, and seamless user experience. Full-stack application with React frontend and Node.js backend.",
    image: iphone.url,
    stack: ["React", "Node.js", "MongoDB", "Express.js"],
    links: [
      { label: "Code", href: "https://github.com/NehaTiru/MyIphones" },
      { label: "Demo", href: "https://github.com/NehaTiru/iphone-ecommerce#demo" },
    ],
  },
];

export const skills = [
  {
    group: "Project & Program Management",
    items: [
      "Agile", "Scrum", "SDLC", "Project Planning",
      "Cross-functional Collaboration", "Requirements Analysis"
    ],
  },
  {
    group: "Programming Languages",
    items: [
      "Python", "SQL", "Java", "JavaScript",
      "TypeScript", "C#", "C++", "R"
    ],
  },
  {
    group: "Software Engineering",
    items: [
      "React", "Node.js", "Spring Boot",
      "ASP.NET Core", "FastAPI", "REST APIs", "Software Testing"
    ],
  },
  {
    group: "AI & Machine Learning",
    items: [
      "Machine Learning", "Deep Learning",
      "Generative AI", "LLMs", "RAG", "Computer Vision",
      "Federated Learning", "Model Evaluation"
    ],
  },
  {
    group: "Data & Business Analytics",
    items: [
      "Power BI", "Tableau", "Data Visualization",
      "Statistical Analysis", "Data Validation", "SQL Server", "MySQL"
    ],
  },
  {
    group: "Cloud & DevOps",
    items: [
      "AWS", "Azure DevOps", "Docker",
      "Git & GitHub", "CI/CD", "GitLab", "Postman"
    ],
  },
  {
    group: "Spoken Languages",
    items: ["English", "Telugu", "Hindi"],
  },
];

export const education = [
  {
    degree: "Master of Engineering Management",
    detail: "",
    school: "Purdue University",
    location: "West Lafayette, Indiana",
    period: "Spring 2027",
    logo: "/images/purdue.png",
    status: "Incoming",
    gpa: "",
    honors: "",
    notes: [],
  },
  {
    degree: "Bachelor of Science in Computer Science",
    detail: "Minors in Data Science and Applied Artificial Intelligence",
    school: "Iowa State University",
    location: "Ames, Iowa",
    period: "August 2022 – December 2025",
    logo: "/images/iowa-state.png",
    status: "Graduated",
    gpa: "3.69",
    honors: "Dean's List",
    notes: [
      "First Place — Pi515 AI Challenge 2025",
      "Undergraduate Research Assistant",
      "Teaching Assistant for Android Development",
    ],
  },
  {
    degree: "High School Diploma",
    detail: "",
    school: "SBOA School & Junior College",
    location: "India",
    period: "April 2013 – May 2022",
    logo: "",
    status: "",
    gpa: "",
    honors: "",
    notes: [
      "Strong foundation in Mathematics and Science",
      "Active participant in coding competitions",
    ],
  },
];
export const certifications = [
  { name: "Advanced Technical Interview Prep", provider: "CodePath" },
  { name: "Data Manipulation with Pandas", provider: "DataCamp" },
  { name: "Prompt Design in Vertex AI", provider: "Google Cloud" },
  { name: "Image Processing in Python", provider: "DataCamp" },
  { name: "Microsoft Power BI for Beginners", provider: "Microsoft" },
  { name: "McKinsey.org Forward Program", provider: "McKinsey.org", },
  { name: "Software Engineering Virtual Experience", provider: "J.P. Morgan (Forage)", },
];

// Site pages, in navigation order. `index` is the small number shown beside each page title.
export const pages = [
  { label: "Home", to: "/", index: "" },
  { label: "About", to: "/about", index: "01" },
  { label: "Experience", to: "/experience", index: "02" },
  { label: "Projects", to: "/projects", index: "03" },
  { label: "Skills", to: "/skills", index: "04" },
  { label: "Education", to: "/education", index: "05" },
  { label: "Contact", to: "/contact", index: "06" },
] as const;
