export type ExperienceItem = {
  company: string;
  role: string;
  duration: string;
  responsibilities: string[];
  achievements?: string[];
};

export type ProjectItem = {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
  images?: string[];
};

export type EducationItem = {
  degree: string;
  institution: string;
  duration: string;
  details?: string;
};

export type SkillGroup = {
  title:
    | "Languages"
    | "Frontend"
    | "Backend"
    | "Databases"
    | "Data Science"
    | "AI & Deep Learning"
    | "NLP & Generative AI"
    | "Tools";
  skills: string[];
};

export type PortfolioData = {
  name: string;
  role: string;
  intro: string;
  about: string;
  location?: string;
  email: string;
  phone: string;
  resumeUrl: string;
  profileImage?: string;
  codingProfiles: {
    github?: string;
    linkedin?: string;
    leetcode?: string;
  };
  skills: SkillGroup[];
  experience: ExperienceItem[];
  education: EducationItem[];
  projects: ProjectItem[];
  certifications: string[];
  achievements: string[];
};

export const portfolioData: PortfolioData = {
  name: "Keshar Sahu",

  role: "CSE (Data Science) | Python · AI/ML · Generative AI",

  intro:
    "I’m a Computer Science (Data Science) student passionate about building useful technology. I work across Python, data science and AI — bringing ideas to life through hands-on projects, from cybersecurity analytics to deep learning and intelligent document-based applications.",

  about:
    "I’m naturally curious about how things work and how technology can make everyday tasks smarter. My journey in Data Science has given me the chance to explore everything from analysing patterns in data to building AI-powered applications. I enjoy learning by creating, figuring out solutions when things get challenging, and turning what I learn into projects with a real purpose. I value curiosity, consistency and the little improvements that make an idea better.",

  location: "Bhilai, Chhattisgarh",

  email: "kesharsahu3085@gmail.com",

  phone: "+91 8224824953",

  resumeUrl: "/keshar_resume.pdf",

  profileImage: "/keshar-profile.webp",

  codingProfiles: {
    github: "https://github.com/keshar3085",
    linkedin: "https://www.linkedin.com/in/keshar-sahu-6710452a2/",
    leetcode: "https://leetcode.com/u/kesharsahu30/",
  },

  skills: [
    {
      title: "Languages",
      skills: ["Python", "JavaScript", "SQL"],
    },
    {
      title: "Frontend",
      skills: ["HTML", "CSS", "JavaScript"],
    },
    {
      title: "Backend",
      skills: ["Python", "Streamlit", "REST APIs"],
    },
    {
      title: "Databases",
      skills: ["MongoDB", "SQL"],
    },
    {
      title: "Data Science",
      skills: ["Pandas", "NumPy", "Plotly", "Data Visualization"],
    },
    {
      title: "AI & Deep Learning",
      skills: ["Machine Learning", "Deep Learning", "GAN", "SRGAN", "Image Processing"],
    },
    {
      title: "NLP & Generative AI",
      skills: ["LLMs", "RAG", "LangChain", "FAISS", "Hugging Face", "NLP", "OCR", "Prompt Engineering", "BERT (Currently Learning)", "Transformers (Currently Learning)"],
    },
    {
      title: "Tools",
      skills: ["Git", "GitHub", "VS Code", "Vercel", "Cybersecurity"],
    },
  ],

  experience: [
    {
      company: "Jyesta Corporate Entity",
      role: "Full Stack Web Development Intern",
      duration: "Jun 2025 - Aug 2025",
      responsibilities: [
        "Completed a 2-month Full Stack Web Development internship with hands-on experience in frontend and backend technologies.",
      ],
      achievements: [
        "Earned NSDC-validated Training and Internship Certification.",
      ],
    },

    {
      company: "Bhilai Steel Plant (SAIL) - HRDP",
      role: "Project-Based Vocational Trainee",
      duration: "Aug 2025",
      responsibilities: [
        "Developed a Streamlit-based SSH Log Analysis Dashboard to detect suspicious login behavior and visualize cybersecurity insights.",
        "Built data processing pipelines using Python, Pandas, NumPy, and Plotly for log analysis and threat detection.",
      ],
      achievements: [
        "Performance Rating: Excellent",
        "Registration Number: P.25/5541",
      ],
    },

    {
      company: "Satellite Image Super Resolution",
      role: "Deep Learning Project",
      duration: "2024",
      responsibilities: [
        "Developed an SRGAN-based deep learning model to enhance low-resolution satellite images into high-resolution outputs.",
        "Applied Python, GANs, and deep learning techniques for satellite image enhancement and detail preservation.",
      ],
    },

    {
      company: "AI Resume Screening System",
      role: "AI/ML Project",
      duration: "2026",
      responsibilities: [
        "Created an AI-based resume screening system using BERT and NLP to analyse resume content.",
        "Worked on understanding resume information and evaluating its relevance to job requirements using Transformer-based language models.",
      ],
    },

    {
      company: "Lenovo LEAP - NextGen Scholar Program",
      role: "Artificial Intelligence Learner",
      duration: "2025",
      responsibilities: [
        "Completed an Artificial Intelligence learning program through the Lenovo LEAP NextGen Scholar Program.",
      ],
      achievements: [
        "Achieved Grade A in the program.",
      ],
    },
  ],

  education: [
    {
      degree: "B.Tech in Computer Science and Engineering (Data Science)",
      institution: "Shri Shankaracharya Technical Campus (SSTC), Bhilai",
      duration: "2023 - 2027",
    },
    {
      degree: "12th, CBSE (PCM with Computer Science) | 68.00%",
      institution: "Delhi Public School, Bhilai",
      duration: "2022 - 2023",
    },
    {
      degree: "10th, CBSE | 85.00%",
      institution: "Delhi Public School, Bhilai",
      duration: "2020 - 2021",
    },
  ],

  projects: [
    {
      title: "Cybersail Log Analysis Dashboard",
      description:
        "Built a cybersecurity dashboard for BSP to analyze SSH authentication logs, identify brute-force attempts, detect suspicious activity, and visualize threat patterns.",
      tech: [
        "Python",
        "MongoDB",
        "Streamlit",
        "Pandas",
        "NumPy",
        "Plotly",
      ],
      github: "https://github.com/keshar3085/cybersecurity-dashboard",
      live: "https://cybersecurity-dashboard-hgshdycydfye2gfipclbby.streamlit.app/",
      images: [
        "/cybersail-new-screenshots/cybersail-overview.webp",
        "/cybersail-new-screenshots/cybersail-visualizations.webp",
        "/cybersail-new-screenshots/cybersail-attempt-analysis.webp",
        "/cybersail-new-screenshots/cybersail-insights.webp",
      ],
    },

    {
      title: "Smart Inventory Management System",
      description:
        "Developed a smart inventory management solution during the IIIT Naya Raipur Hackathon to streamline inventory tracking, stock monitoring, and inventory organization.",
      tech: [
        "Python",
        "Web Development",
        "Database",
      ],
    },

    {
      title: "Satellite Image Super Resolution",
      description:
        "Developed an SRGAN-based deep learning model to enhance low-resolution satellite images into high-resolution outputs.",
      tech: [
        "Python",
        "GAN",
        "SRGAN",
        "Deep Learning",
      ],
      live: "https://satellite-image-super-resolution-ux.vercel.app/",
    },
  ],

  certifications: [
    "Vocational Training Certificate - Bhilai Steel Plant (SAIL), Aug 2025",
    "NSDC-validated Training and Internship Certification - Jyesta Corporate Entity",
    "Lenovo LEAP NextGen Scholar Program - Grade A",
  ],

  achievements: [
    "Track Winner - IIIT Naya Raipur Hackathon",
    "Project report on Cybersail Log Analysis Dashboard rated Excellent",
    "Certified vocational trainee at Bhilai Steel Plant (SAIL)",
    "Achieved Grade A in Lenovo LEAP NextGen Scholar Program",
  ],
};
