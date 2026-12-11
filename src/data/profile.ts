export interface ContactLinks {
  github: string;
  portfolio: string;
  linkedin: string;
  email: string;
}

export type EmploymentType = 'Full-time' | 'Part-time' | 'Internship';

export interface ExperienceEntry {
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  employmentType?: EmploymentType;
  featured: boolean;
  bullets: string[];
}

export type ProjectGroup = 'hardware' | 'software';

export interface ProjectEntry {
  name: string;
  period: string;
  summary: string;
  bullets: string[];
  group: ProjectGroup;
  link?: string;
}

export interface EducationEntry {
  institution: string;
  degree: string;
  location: string;
  period: string;
  coursework: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface VolunteerEntry {
  role: string;
  organization: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface CertificationEntry {
  title: string;
  issuer: string;
}

export interface LanguageEntry {
  name: string;
  fluency: string;
}

export const profile = {
  name: 'Abdussamad Farooq Saeed',
  shortName: 'AFS',
  location: 'Kingdom of Saudi Arabia',
  headline: 'Senior AI Engineer · FDE',
  statement: 'I build production AI systems.',
  lede: 'Forward-deployed engineering, AI evaluation, Linux infrastructure, and systems programming.',
  experienceIntro:
    'Selected roles. Overlapping 2025 dates include concurrent part-time research and client deployments. Full chronology is in the resume.',
  about:
    'Forward-deployed AI and software engineer building production LLM systems and agent platforms. I work with government and commercial clients to translate requirements into reliable, deployed systems. My background spans Linux infrastructure, systems programming, AI evaluation, computer vision, and compiler research.',
  contacts: {
    github: 'https://github.com/code5717',
    portfolio: 'https://code5717.github.io',
    linkedin: 'https://linkedin.com/in/code5717',
    email: 'abdussamadf2017@gmail.com'
  } as ContactLinks,
  experience: [
    {
      role: 'AI Engineer',
      company: 'Etlaq.sa',
      companyUrl: 'https://www.etlaq.sa/',
      location: 'Al-Khobar, Saudi Arabia',
      period: 'Feb 2026–Present',
      employmentType: 'Full-time',
      featured: true,
      bullets: [
        'Build agent runtimes and application platforms with LLMs, tool integrations, streaming, and deployment workflows.',
        'Work directly with clients on requirements, architecture, and technical delivery.',
        'Evaluate task success, decision quality, reliability, latency, and cost; improve verification and deployment pipelines.'
      ]
    },
    {
      role: 'Agentic AI Engineer',
      company: 'Traffic Hi Tech Company',
      companyUrl: 'https://thtc.sa/',
      location: 'Al-Khobar, Saudi Arabia',
      period: 'Aug 2025–Feb 2026',
      featured: true,
      bullets: [
        'Shipped production AI for live traffic analysis and optimization across Saudi infrastructure.',
        'Combined computer vision with LLMs for intelligent traffic operations.'
      ]
    },
    {
      role: 'Enterprise AI Specialist',
      company: 'National Center for Vegetation Cover Development and Combating Desertification',
      companyUrl: 'https://ncvc.gov.sa/',
      location: 'Riyadh, Saudi Arabia',
      period: 'Aug 2025–Jan 2026',
      featured: true,
      bullets: [
        'Designed and deployed on-premise AI platforms for project management and land-use analysis.',
        'Built computer-vision and LLM workflows on secure government infrastructure.'
      ]
    },
    {
      role: 'Arabic and Islamic NLP AI Engineer',
      company: 'SDAIA Joint Research Center for Artificial Intelligence, KFUPM',
      companyUrl: 'https://ri.kfupm.edu.sa/JRCAI',
      location: 'Dhahran, Saudi Arabia',
      period: 'Sep 2024–Dec 2024',
      employmentType: 'Part-time',
      featured: true,
      bullets: [
        'Led Arabic NLP work covering LLM pretraining, fine-tuning, and evaluation.',
        'Built a production RAG system with custom retrieval, improving query relevance by 35%.'
      ]
    },
    {
      role: 'Agentic AI Engineer',
      company: 'Etlaq.sa',
      companyUrl: 'https://www.etlaq.sa/',
      location: 'Dhahran, Saudi Arabia',
      period: 'June 2025–Jan 2026',
      employmentType: 'Part-time',
      featured: false,
      bullets: [
        'Built AI agents that automated software-development workflows.',
        'Built autonomous engineering tools using LLMs, RAG, and tool calling.'
      ]
    },
    {
      role: 'Cyber Security AI Researcher',
      company: 'Interdisciplinary Research Center for Intelligent Secure Systems, KFUPM',
      companyUrl: 'https://ri.kfupm.edu.sa/iss',
      location: 'Dhahran, Saudi Arabia',
      period: 'Jan 2025–May 2025',
      employmentType: 'Part-time',
      featured: false,
      bullets: [
        'Conducted security-focused AI research and model evaluation.',
        'Maintained Linux HPC infrastructure for research workflows.'
      ]
    },
    {
      role: 'Cyber Security AI Engineering Intern',
      company: 'Interdisciplinary Research Center for Intelligent Secure Systems, KFUPM',
      companyUrl: 'https://ri.kfupm.edu.sa/iss',
      location: 'Dhahran, Saudi Arabia',
      period: 'Jan 2024–Jun 2024',
      employmentType: 'Internship',
      featured: false,
      bullets: [
        'Built research tooling for model evaluation, dataset preparation, and static code analysis.'
      ]
    }
  ] as ExperienceEntry[],
  professionalWork: {
    name: 'Production Agentic AI Systems',
    period: '2024–Present',
    summary:
      'An autonomous development system that plans changes, edits applications, executes commands, evaluates results, and iterates until the task is complete.',
    bullets: [
      'Long-horizon planning, self-reflection, and goal-driven execution across multiple agents.',
      'RAG with custom embeddings and dynamic context selection, plus long-term and episodic memory across sessions.',
      'Tooling for terminal access, Python execution, and web retrieval.'
    ]
  },
  projects: [
    {
      name: 'Space Debris Detection CubeSat',
      period: '2024',
      group: 'hardware',
      summary:
        'Onboard YOLOv11 debris detection on a Raspberry Pi 5, with C/C++ attitude control under 2° error, RF telemetry, and a complete 2U prototype.',
      bullets: [
        'YOLOv11 debris detection on Raspberry Pi 5.',
        'C/C++ ADCS with gyroscope and magnetometer, under 2° orientation error.',
        'RF telemetry for live data and remote model updates, plus a Flask ground station and Godot orbital simulator.'
      ]
    },
    {
      name: 'Programming Language from Scratch',
      period: '2026',
      group: 'software',
      link: 'https://code5717.github.io/a7-py',
      summary:
        'A language implemented end to end: lexer, parser, AST, semantic analysis, diagnostics, and execution, with a public write-up.',
      bullets: [
        'Lexer and parser through AST construction, semantic analysis, and the execution pipeline.',
        'Runnable examples, pipeline tests, and documented architecture on a public project page.'
      ]
    },
    {
      name: 'High Performance Custom Compiler',
      period: '2021–2022',
      group: 'software',
      link: 'https://code5717.github.io/rotate',
      summary:
        'A C/C++ lexer at 150+ MB/s on i7 and 186 MB/s on i9. Recursive-descent parser, type checking, and code generation remain in development.',
      bullets: [
        '150+ MB/s tokenization on i7 and 186 MB/s on i9.',
        'Syntax error detection with C-style syntax and C standard library compatibility.'
      ]
    },
    {
      name: 'Arraylist for C',
      period: '2024–2026',
      group: 'software',
      link: 'https://code5717.github.io/Arraylist',
      summary:
        'A header-only C11/C17 library for type-safe dynamic arrays, with checked and unchecked APIs, overflow-checked allocation, and a public reference.',
      bullets: [
        'Macro-based type-safe dynamic arrays with checked and unchecked API tiers.',
        'Overflow-checked allocation, bounds-checked access, and a React/Vite documentation site.'
      ]
    },
    {
      name: 'Arcade Gaming Consoles',
      period: '2026',
      group: 'hardware',
      summary: 'A custom Raspberry Pi 5 arcade console running WASM games on the hardware.',
      bullets: [
        'Custom arcade console on Raspberry Pi 5.',
        'WASM games targeting legacy hardware platforms.'
      ]
    }
  ] as ProjectEntry[],
  education: {
    institution: 'King Fahd University of Petroleum and Minerals',
    degree: 'Bachelor of Science in Computer Science',
    location: 'Dhahran, Saudi Arabia',
    period: 'Aug 2019 – Aug 2025',
    coursework:
      'Computer Graphics, Game Programming, Cybersecurity, Artificial Intelligence, Independent Research in AI and Cybersecurity.'
  } as EducationEntry,
  skillGroups: [
    {
      label: 'AI systems',
      items: ['LLMs', 'Agents', 'RAG', 'Tool use', 'Evaluation']
    },
    {
      label: 'Infrastructure',
      items: ['CUDA', 'GPU inference', 'Containers', 'Linux', 'Model serving']
    },
    {
      label: 'Applied AI',
      items: ['Arabic NLP', 'Computer vision', 'Retrieval']
    },
    {
      label: 'Engineering',
      items: ['Python', 'TypeScript', 'C', 'C++', 'Go', 'Zig', 'Compiler design', 'Formal verification']
    }
  ] as SkillGroup[],
  certification: {
    title: 'Fundamentals of Accelerated Computing with CUDA C and C++',
    issuer: 'NVIDIA'
  } as CertificationEntry,
  volunteering: {
    role: 'Program Supervisor',
    organization: 'Mawhibah Summer Program, KFUPM',
    location: 'Dhahran, Saudi Arabia',
    period: 'Summer 2024 and 2025',
    bullets: [
      'Supervised over 160 high school students in intensive STEM programs.',
      'Taught an ESP32-based IoT course.'
    ]
  } as VolunteerEntry,
  languages: [
    { name: 'Arabic', fluency: 'Native' },
    { name: 'English', fluency: 'Native' }
  ] as LanguageEntry[]
};

export const featuredExperience = profile.experience.filter((entry) => entry.featured);
