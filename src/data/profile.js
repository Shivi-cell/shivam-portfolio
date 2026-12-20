export const profile = {
  name: 'Shivam Chaubey',
  initials: 'SC',
  role: 'Java Backend Developer',
  headline: 'Building reliable backend systems for real-world business problems.',
  location: 'Noida, India',
  availability: 'Open to Java Backend Developer / SDE-2 opportunities',
  email: 'shivamchaubey.official21@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shivam-chaubey-9ba228245/',
  github: 'https://github.com/Shivi-cell',
  resume: `${import.meta.env.BASE_URL}Shivam_Chaubey_Resume.pdf`,
  about: [
    'I am a backend-focused software engineer working primarily with Java, Spring Boot, REST APIs and MongoDB.',
    'My work includes building enterprise application capabilities, integrating services, designing backend workflows and improving data-access performance.',
    'I enjoy understanding business problems deeply and translating them into maintainable, production-oriented software.'
  ],
  skills: [
    { title: 'Languages', items: ['Java 8/11/17', 'SQL'] },
    { title: 'Backend Frameworks & Messaging', items: ['Spring Boot', 'Spring MVC', 'Spring Data', 'Spring Security', 'REST APIs', 'Microservices', 'Apache Kafka'] },
    { title: 'Core Java', items: ['OOP', 'Collections', 'Multithreading', 'Concurrency', 'Streams', 'Lambda Expressions', 'Exception Handling', 'JVM Fundamentals'] },
    { title: 'Databases', items: ['MongoDB', 'MySQL', 'Redis', 'Query Optimization', 'Indexing'] },
    { title: 'Design, Testing & Performance Engineering', items: ['JUnit', 'System Design', 'JVM Internals', 'Eclipse Mat', 'Heap/Thread Dump Analysis'] },
    { title: 'Cloud & Services', items: ['AWS', 'AWS S3', 'AWS SES', 'Firebase', 'Push Notifications']},
    { title: 'DevOps & Developer Tools', items: ['Docker', 'Git', 'Gradle', 'Maven', 'Swagger / OpenAPI', 'Postman', 'Jira', 'AI Assisted Development'] }
  ],
  experience: [
    {
      role: 'Software Development Engineer',
      company: 'InsightGeeks Solutions Pvt. Ltd.',
      period: 'Apr 2024 — Present',
      location: 'India',
      points: [
        'Develop and maintain backend capabilities for enterprise applications using Java, Spring Boot and MongoDB.',
        'Work across REST APIs, service-layer implementation, database operations and integrations between application modules.',
        'Contribute to performance-focused backend changes involving query design, indexing and high-volume data access.'
      ]
    }
  ],

projects: [
  {
    number: '01',
    name: 'TrackoField – Enterprise Field Operations Platform',
    type: 'Enterprise SaaS · Multi-module platform',
    summary: 'Contributed to an enterprise platform supporting field operations, workforce management, sales execution, distribution and business process automation.',
    details: [
      'Worked on backend development using Java, Spring Boot and MongoDB across multiple enterprise business modules.',
      'Contributed to REST APIs, service-layer workflows, database operations and integrations between business modules.',
      'Worked on configurable business workflows, operational data management and scalable backend functionality.',
      'Designed and built an end-to-end Wallet & Payroll Engine integrating attendance logs, leave rules, statutory salary benefits, and payment distribution, adopted across nearly the entire enterprise client base.'
    ],
    stack: ['Java', 'Spring Boot', 'MongoDB', 'REST APIs', 'Spring Security', 'Gradle'],
    note: 'TrackoField is an employer-owned product. Describe your contributions without exposing proprietary implementation details.'
  },
  {
    number: '02',
    name: 'LMS – Lead Management System',
    type: 'CRM · Lead lifecycle management',
    summary: 'Enterprise lead management capabilities for managing leads, contacts, accounts and configurable sales pipelines.',
    details: [
      'Worked on backend functionality for lead lifecycle management and associated business workflows.',
      'Contributed to APIs supporting leads, contacts, accounts, ownership and pipeline-stage management.',
      'Worked with configurable module schemas and custom-field-oriented data handling.',
      'Supported hierarchy-aware access and business data retrieval workflows.'
    ],
    stack: ['Java', 'Spring Boot', 'MongoDB', 'REST APIs', 'Data Modeling'],
    note: 'Describe only the modules and backend capabilities you personally worked on.'
  },
  {
    number: '03',
    name: 'FSA – Field Service Automation',
    type: 'Field service management · Operational workflows',
    summary: 'Backend capabilities supporting field-service operations, work orders and scheduled maintenance workflows.',
    details: [
      'Contributed to backend services supporting field-service business operations.',
      'Worked on workflows involving work orders and scheduled maintenance.',
      'Contributed to service-layer logic and MongoDB persistence for operational workflows.',
      'Supported integration between related field-service business processes.'
    ],
    stack: ['Java', 'Spring Boot', 'MongoDB', 'REST APIs', 'Gradle'],
    note: 'Keep descriptions aligned with your actual implementation responsibilities.'
  },
  {
    number: '04',
    name: 'SFA – Sales Force Automation',
    type: 'Sales automation · Distribution workflows',
    summary: 'Enterprise sales execution capabilities supporting sales representatives, distributor operations and business workflows.',
    details: [
      'Contributed to backend functionality supporting sales-force and field-sales operations.',
      'Worked on business workflows involving distributor hierarchy and sales operations.',
      'Participated in designing and implementing APIs for enterprise sales-related functionality.',
      'Worked on integration requirements connecting sales processes with other platform modules.'
    ],
    stack: ['Java', 'Spring Boot', 'MongoDB', 'REST APIs', 'Microservices'],
    note: 'Use only features you have personally implemented or materially contributed to.'
  },
  {
    number: '05',
    name: 'DMS – Distributor Management System',
    type: 'Distribution management · Enterprise business workflows',
    summary: 'Distribution management capabilities supporting distributor operations, product catalogues and business transactions.',
    details: [
      'Contributed to backend workflows supporting distributor-oriented business operations.',
      'Worked around distributor hierarchy and related business data management.',
      'Participated in integration requirements involving sales, inventory and invoice-related workflows.',
      'Explored integration considerations for external accounting systems such as Tally.'
    ],
    stack: ['Java', 'Spring Boot', 'MongoDB', 'REST APIs', 'System Integration'],
    note: 'Mention external integrations as implemented only if they were actually delivered.'
  },
  {
    number: '06',
    name: 'AI-Powered Business Data Assistant',
    type: 'AI integration · Enterprise application',
    summary: 'Natural-language access to business reports and application data through an AI-assisted experience.',
    details: [
      'Integrated a Python-based AI service powered by OpenAI GPT with a Java Spring Boot backend.',
      'Personally implemented backend communication and integration flows supporting natural-language business-data requests.',
      'Supported conversation-history capabilities as part of the assistant experience.'
    ],
    stack: ['Java', 'Spring Boot', 'Python', 'OpenAI GPT', 'REST APIs'],
    note: 'Describe only the backend integration you personally implemented. Keep internal endpoints, prompts, customer data and proprietary architecture private.'
  },
  {
    number: '07',
    name: 'High-Volume Task Management',
    type: 'Backend engineering · Data performance',
    summary: 'Backend workflows for task operations over large MongoDB datasets.',
    details: [
      'Worked on task retrieval and data-access paths designed for high-volume enterprise usage.',
      'Focused on MongoDB query patterns, compound indexes and reducing unnecessary database work.',
      'Worked on hierarchy-aware filtering and pagination/batch-processing approaches for scalable data access.'
    ],
    stack: ['Java', 'Spring Boot', 'MongoDB', 'Indexing', 'REST APIs'],
    note: 'Add measured before/after latency, document volume and workload details only after verifying that they are safe to disclose.'
  }
],
  achievements: [
    { title: 'Star Performer / Star Developer', detail: 'Recognized at the June 2025 company townhall for software development contribution.' }
  ]
}

export const socialLinks = [
  { label: 'GitHub', href: profile.github, kind: 'github' },
  { label: 'LinkedIn', href: profile.linkedin, kind: 'linkedin' },
  { label: 'Email', href: `mailto:${profile.email}`, kind: 'mail' }
]