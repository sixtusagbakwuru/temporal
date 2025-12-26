export const expertise = [
  { 
    id: 'software-engineering',
    icon: 'Code', 
    title: 'Software Engineering', 
    description: 'Full-stack development and architecture',
    details: 'Expert in building scalable applications using modern frameworks and best practices. Specializing in React, Node.js, TypeScript, and microservices architecture.'
  },
  { 
    id: 'data-science',
    icon: 'Database', 
    title: 'Data Science & AI', 
    description: 'Machine learning and analytics',
    details: 'Advanced expertise in machine learning, deep learning, and data analytics. Proficient in Python, TensorFlow, PyTorch, and statistical modeling.'
  },
  { 
    id: 'cybersecurity',
    icon: 'Shield', 
    title: 'Cybersecurity', 
    description: 'Security architecture and best practices',
    details: 'Comprehensive knowledge of security protocols, penetration testing, threat analysis, and secure system design. Certified in ethical hacking and security auditing.'
  },
  { 
    id: 'iot',
    icon: 'Cpu', 
    title: 'IoT', 
    description: 'Connected devices and smart systems',
    details: 'Experience in designing and implementing IoT solutions using Arduino, Raspberry Pi, MQTT protocols, and edge computing.'
  },
  { 
    id: 'web3',
    icon: 'Globe', 
    title: 'Web3', 
    description: 'Blockchain and decentralized tech',
    details: 'Deep understanding of blockchain technology, smart contracts, DeFi, and decentralized applications. Proficient in Solidity and Web3.js.'
  },
  { 
    id: 'devops',
    icon: 'Cloud', 
    title: 'DevOps & Cloud', 
    description: 'Infrastructure and deployment automation',
    details: 'Extensive experience with AWS, Azure, Docker, Kubernetes, CI/CD pipelines, and infrastructure as code using Terraform.'
  }
];

export const projects = [
  {
    slug: 'spradapp-platform',
    title: 'SpradApp Platform',
    description: 'Educational hub connecting students across Nigerian campuses with real-time collaboration features',
    fullDescription: 'SpradApp is a comprehensive educational platform that connects students from different universities across Nigeria. It features real-time chat, resource sharing, study groups, event management, and a job board specifically for students and recent graduates.',
    tech: ['React', 'Node.js', 'MongoDB', 'WebSocket', 'Redis', 'AWS'],
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800',
    link: '#',
    github: '#',
    features: [
      'Real-time messaging and collaboration',
      'Resource sharing across campuses',
      'Event management system',
      'Student job board',
      'Study group formation'
    ],
    impact: '10,000+ active students across 50+ Nigerian universities'
  },
  {
    slug: 'ai-learning-assistant',
    title: 'AI-Powered Learning Assistant',
    description: 'Machine learning model that personalizes educational content based on student performance',
    fullDescription: 'An intelligent tutoring system that uses machine learning to analyze student performance and adapt teaching materials accordingly. The system identifies knowledge gaps and provides personalized learning paths.',
    tech: ['Python', 'TensorFlow', 'Flask', 'PostgreSQL', 'React'],
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
    link: '#',
    github: '#',
    features: [
      'Adaptive learning algorithms',
      'Performance analytics dashboard',
      'Personalized content recommendations',
      'Progress tracking and reporting',
      'Multi-subject support'
    ],
    impact: 'Improved student performance by 35% on average'
  },
  {
    slug: 'iot-campus-security',
    title: 'IoT Campus Security System',
    description: 'Smart security solution for educational institutions using IoT sensors and real-time monitoring',
    fullDescription: 'A comprehensive IoT-based security system designed for educational campuses. Uses multiple sensor types, facial recognition, and real-time alerts to ensure campus safety.',
    tech: ['Arduino', 'MQTT', 'React', 'AWS IoT', 'Python', 'OpenCV'],
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=800',
    link: '#',
    github: '#',
    features: [
      'Motion detection and alerts',
      'Facial recognition access control',
      'Real-time monitoring dashboard',
      'Automated incident reporting',
      'Integration with existing security systems'
    ],
    impact: 'Deployed in 5 institutions, 40% reduction in security incidents'
  },
  {
    slug: 'blockchain-certification',
    title: 'Blockchain Certification Platform',
    description: 'Decentralized platform for issuing and verifying educational certificates',
    fullDescription: 'A blockchain-based certification system that ensures the authenticity and immutability of educational credentials. Eliminates certificate fraud and simplifies verification for employers.',
    tech: ['Solidity', 'Ethereum', 'Web3.js', 'IPFS', 'React', 'Node.js'],
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800',
    link: '#',
    github: '#',
    features: [
      'Immutable certificate storage',
      'One-click verification',
      'QR code integration',
      'Bulk certificate issuance',
      'Employer verification portal'
    ],
    impact: '50,000+ certificates issued, zero fraudulent credentials'
  }
];

export const courses = [
  {
    slug: 'full-stack-web-development',
    title: 'Full-Stack Web Development Masterclass',
    students: '2,500+',
    duration: '12 weeks',
    level: 'Beginner to Advanced',
    price: '₦150,000',
    rating: 4.9,
    topics: ['React', 'Node.js', 'Database Design', 'Cloud Deployment'],
    description: 'Comprehensive course covering modern web development from frontend to backend',
    fullDescription: 'This intensive 12-week bootcamp takes you from zero to full-stack developer. Learn industry-standard tools and frameworks, build real-world projects, and gain the skills needed for high-paying tech jobs.',
    curriculum: [
      'HTML, CSS, JavaScript Fundamentals',
      'React and Modern Frontend Development',
      'Node.js and Express Backend',
      'Database Design (SQL & NoSQL)',
      'RESTful APIs and GraphQL',
      'Authentication & Authorization',
      'Cloud Deployment (AWS/Heroku)',
      'Final Capstone Project'
    ],
    prerequisites: 'Basic computer skills, no prior coding experience required',
    outcomes: [
      'Build full-stack web applications',
      'Deploy production-ready apps',
      'Work with modern development tools',
      'Prepare for developer interviews'
    ]
  },
  {
    slug: 'data-science-machine-learning',
    title: 'Data Science & Machine Learning',
    students: '1,800+',
    duration: '10 weeks',
    level: 'Intermediate',
    price: '₦180,000',
    rating: 4.8,
    topics: ['Python', 'TensorFlow', 'Data Analysis', 'ML Algorithms'],
    description: 'Master data science and machine learning with hands-on projects',
    fullDescription: 'Deep dive into data science and machine learning. Learn to analyze data, build predictive models, and deploy ML solutions. Perfect for those looking to transition into data-driven roles.',
    curriculum: [
      'Python for Data Science',
      'Data Analysis with Pandas & NumPy',
      'Data Visualization',
      'Statistical Analysis',
      'Machine Learning Algorithms',
      'Deep Learning with TensorFlow',
      'Model Deployment',
      'Real-world ML Projects'
    ],
    prerequisites: 'Basic Python knowledge recommended',
    outcomes: [
      'Analyze complex datasets',
      'Build and deploy ML models',
      'Make data-driven decisions',
      'Work as a Data Scientist'
    ]
  },
  {
    slug: 'cybersecurity-fundamentals',
    title: 'Cybersecurity Fundamentals',
    students: '1,200+',
    duration: '8 weeks',
    level: 'Beginner',
    price: '₦120,000',
    rating: 4.7,
    topics: ['Network Security', 'Ethical Hacking', 'Threat Analysis', 'Security Tools'],
    description: 'Learn to protect systems and networks from cyber threats',
    fullDescription: 'Comprehensive introduction to cybersecurity covering both defensive and offensive security techniques. Gain practical skills in identifying vulnerabilities and securing systems.',
    curriculum: [
      'Cybersecurity Fundamentals',
      'Network Security Basics',
      'Ethical Hacking Techniques',
      'Vulnerability Assessment',
      'Security Tools & Technologies',
      'Incident Response',
      'Security Best Practices',
      'Hands-on Labs & Challenges'
    ],
    prerequisites: 'Basic IT knowledge helpful but not required',
    outcomes: [
      'Identify security vulnerabilities',
      'Implement security measures',
      'Conduct security audits',
      'Start career in cybersecurity'
    ]
  },
  {
    slug: 'cloud-devops',
    title: 'Cloud Architecture & DevOps',
    students: '1,500+',
    duration: '10 weeks',
    level: 'Intermediate to Advanced',
    price: '₦200,000',
    rating: 4.9,
    topics: ['AWS/Azure', 'Docker', 'Kubernetes', 'CI/CD Pipelines'],
    description: 'Master cloud infrastructure and DevOps practices',
    fullDescription: 'Learn to design, deploy, and manage cloud infrastructure. Master containerization, orchestration, and CI/CD pipelines. Become a sought-after DevOps engineer.',
    curriculum: [
      'Cloud Computing Fundamentals',
      'AWS/Azure Services',
      'Infrastructure as Code (Terraform)',
      'Docker & Containerization',
      'Kubernetes Orchestration',
      'CI/CD Pipeline Development',
      'Monitoring & Logging',
      'Production Deployment Projects'
    ],
    prerequisites: 'Linux basics and some programming experience',
    outcomes: [
      'Design cloud architectures',
      'Automate infrastructure deployment',
      'Implement CI/CD pipelines',
      'Work as DevOps Engineer'
    ]
  }
];

export const blogPosts = [
  {
    slug: 'future-of-tech-education-africa',
    title: 'The Future of Tech Education in Africa',
    date: 'Dec 15, 2024',
    author: 'Sixtus Agbakwuru',
    category: 'Education',
    excerpt: 'Exploring how technology is transforming education across African universities and the opportunities ahead...',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800',
    content: `
      <p>The landscape of technology education in Africa is undergoing a remarkable transformation. As someone deeply invested in tech education across Nigerian campuses, I've witnessed firsthand the incredible potential and challenges facing our continent's next generation of technologists.</p>

      <h2>The Current State</h2>
      <p>African universities are increasingly recognizing the need to modernize their tech curricula. However, there's still a significant gap between what's taught in classrooms and what the industry demands.</p>

      <h2>Opportunities Ahead</h2>
      <p>The rise of online learning platforms, coding bootcamps, and tech communities is bridging this gap. Platforms like SpradApp are connecting students across institutions, fostering collaboration and knowledge sharing.</p>

      <h2>The Way Forward</h2>
      <p>To truly unlock Africa's tech potential, we need to focus on practical, project-based learning, industry partnerships, and creating more accessible learning resources.</p>
    `
  },
  {
    slug: 'building-scalable-microservices',
    title: 'Building Scalable Applications with Microservices',
    date: 'Dec 10, 2024',
    author: 'Sixtus Agbakwuru',
    category: 'Software Architecture',
    excerpt: 'A deep dive into microservices architecture patterns and best practices for modern applications...',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800',
    content: `
      <p>Microservices architecture has become the gold standard for building scalable, maintainable applications. In this article, I'll share insights from years of implementing microservices in production environments.</p>

      <h2>Why Microservices?</h2>
      <p>Microservices allow teams to work independently, deploy faster, and scale specific components as needed. However, they also introduce complexity that must be carefully managed.</p>

      <h2>Key Patterns</h2>
      <p>Some essential patterns include API Gateway, Service Discovery, Circuit Breaker, and Event-Driven Architecture. Each plays a crucial role in building resilient systems.</p>

      <h2>Common Pitfalls</h2>
      <p>Many teams jump into microservices too early or over-engineer their solutions. Start with a modular monolith and evolve to microservices as your needs grow.</p>
    `
  },
  {
    slug: 'ai-ml-practical-applications',
    title: 'AI and Machine Learning: Practical Applications',
    date: 'Dec 5, 2024',
    author: 'Sixtus Agbakwuru',
    category: 'AI/ML',
    excerpt: 'Real-world use cases of AI and machine learning in solving everyday problems in African contexts...',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
    content: `
      <p>Artificial Intelligence and Machine Learning are no longer just buzzwords—they're solving real problems in African communities. Here are some practical applications I've worked on.</p>

      <h2>Education</h2>
      <p>AI-powered learning assistants can personalize education for millions of students, adapting to individual learning styles and paces.</p>

      <h2>Agriculture</h2>
      <p>ML models can predict crop yields, detect diseases early, and optimize farming practices, helping farmers increase productivity.</p>

      <h2>Healthcare</h2>
      <p>From diagnostic assistance to patient monitoring, AI is making quality healthcare more accessible in remote areas.</p>

      <h2>Getting Started</h2>
      <p>You don't need a PhD to apply AI. Start with understanding the basics, work on small projects, and gradually tackle more complex problems.</p>
    `
  }
];

export const testimonials = [
  {
    name: 'Chioma Okonkwo',
    role: 'Software Engineer at Andela',
    company: 'Andela',
    text: 'Sixtus\'s mentorship and courses transformed my career. His practical approach to teaching complex concepts made all the difference. I went from knowing nothing about coding to landing a job at Andela.',
    avatar: 'CO',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400'
  },
  {
    name: 'Ibrahim Mohammed',
    role: 'Data Scientist at Kuda Bank',
    company: 'Kuda Bank',
    text: 'The Data Science course was exceptional. Sixtus has a unique ability to break down complex algorithms into understandable concepts. The hands-on projects prepared me perfectly for my current role.',
    avatar: 'IM',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400'
  },
  {
    name: 'Ngozi Eze',
    role: 'Cybersecurity Analyst',
    company: 'MTN Nigeria',
    text: 'SpradApp connected me with opportunities I never knew existed. The platform is a game-changer for Nigerian students. Through the community, I found my first internship which led to my current position.',
    avatar: 'NE',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400'
  },
  {
    name: 'David Adeleke',
    role: 'Full-Stack Developer',
    company: 'Paystack',
    text: 'Sixtus doesn\'t just teach technology; he inspires innovation. His courses are practical, relevant, and industry-focused. The capstone project I built during the course became part of my portfolio that got me hired.',
    avatar: 'DA',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400'
  }
];

export const services = [
  {
    id: 'consulting',
    title: 'Technical Consulting',
    slug: 'technical-consulting',
    icon: 'Briefcase',
    shortDescription: 'Strategic technology guidance for businesses looking to scale',
    description: 'Expert technical consulting services to help your organization make informed technology decisions, optimize systems, and build scalable solutions.',
    features: [
      'Technology stack assessment and recommendations',
      'System architecture design and review',
      'Code quality audits and improvements',
      'Performance optimization strategies',
      'Security assessments and hardening',
      'Technical team training and mentorship'
    ],
    pricing: 'Starting at ₦500,000/project',
    duration: 'Flexible engagement models',
    deliverables: [
      'Comprehensive technical assessment report',
      'Detailed recommendations and roadmap',
      'Architecture diagrams and documentation',
      'Implementation support and guidance',
      'Ongoing technical advisory (optional)'
    ],
    idealFor: [
      'Startups building their first product',
      'Companies scaling their infrastructure',
      'Organizations modernizing legacy systems',
      'Teams needing technical leadership'
    ]
  },
  {
    id: 'training',
    title: 'Corporate Training',
    slug: 'corporate-training',
    icon: 'Users',
    shortDescription: 'Customized training programs for teams and organizations',
    description: 'Tailored training programs designed to upskill your team in the latest technologies and best practices, delivered on-site or remotely.',
    features: [
      'Customized curriculum based on team needs',
      'Hands-on practical workshops',
      'Real-world project-based learning',
      'Post-training support and resources',
      'Progress tracking and assessments',
      'Certification upon completion'
    ],
    pricing: 'Starting at ₦300,000/day',
    duration: '1-5 days (customizable)',
    deliverables: [
      'Comprehensive training materials',
      'Hands-on lab exercises and projects',
      'Video recordings of sessions',
      'Completion certificates',
      '30-day post-training support',
      'Access to learning resources'
    ],
    idealFor: [
      'Companies upskilling development teams',
      'Organizations adopting new technologies',
      'Teams transitioning to modern practices',
      'Enterprises building internal capabilities'
    ]
  },
  {
    id: 'mentorship',
    title: 'One-on-One Mentorship',
    slug: 'one-on-one-mentorship',
    icon: 'Users',
    shortDescription: 'Personalized guidance for your tech career journey',
    description: 'Individualized mentorship program providing career guidance, technical skill development, and professional growth strategies.',
    features: [
      'Weekly one-on-one video sessions',
      'Personalized learning roadmap',
      'Code reviews and project feedback',
      'Career planning and goal setting',
      'Interview preparation and resume review',
      'Access to exclusive resources and community'
    ],
    pricing: '₦150,000/month',
    duration: '3-12 months commitment',
    deliverables: [
      'Personal development plan',
      'Weekly mentorship sessions (1 hour)',
      'Unlimited email/chat support',
      'Monthly progress reports',
      'Portfolio project guidance',
      'Career transition support'
    ],
    idealFor: [
      'Career switchers entering tech',
      'Junior developers seeking advancement',
      'Students preparing for industry',
      'Professionals learning new domains'
    ]
  },
  {
    id: 'development',
    title: 'Custom Development',
    slug: 'custom-development',
    icon: 'Code',
    shortDescription: 'End-to-end software development for your unique needs',
    description: 'Full-cycle software development services from concept to deployment, building robust and scalable solutions tailored to your business requirements.',
    features: [
      'Full-stack web and mobile development',
      'Cloud-native application architecture',
      'API design and development',
      'Database design and optimization',
      'DevOps and CI/CD implementation',
      'Maintenance and support packages'
    ],
    pricing: 'Starting at ₦1,000,000/project',
    duration: '4-12 weeks (project dependent)',
    deliverables: [
      'Production-ready application',
      'Complete source code and documentation',
      'Deployment and hosting setup',
      'User and technical documentation',
      'Training for your team',
      '3-month warranty and support'
    ],
    idealFor: [
      'Businesses needing custom software',
      'Startups building MVP products',
      'Companies automating processes',
      'Organizations with unique requirements'
    ]
  },
  {
    id: 'speaking',
    title: 'Speaking Engagements',
    slug: 'speaking-engagements',
    icon: 'Mic',
    shortDescription: 'Inspiring talks on technology, education, and innovation',
    description: 'Dynamic keynote presentations and technical workshops for conferences, corporate events, and educational institutions.',
    features: [
      'Keynote presentations',
      'Technical workshops and demos',
      'Panel discussions and fireside chats',
      'University and bootcamp lectures',
      'Virtual and in-person options',
      'Custom content for your audience'
    ],
    pricing: 'Starting at ₦200,000/event',
    duration: '1-3 hours',
    deliverables: [
      'Professionally prepared presentation',
      'Interactive Q&A session',
      'Slides and materials for attendees',
      'Social media promotion (optional)',
      'Post-event follow-up resources',
      'Photos and testimonials'
    ],
    idealFor: [
      'Tech conferences and summits',
      'Corporate innovation events',
      'University tech events',
      'Developer community meetups'
    ]
  },
  {
    id: 'audit',
    title: 'Technical Audit',
    slug: 'technical-audit',
    icon: 'Shield',
    shortDescription: 'Comprehensive evaluation of your tech infrastructure',
    description: 'In-depth technical audits covering code quality, security, performance, and architecture to identify issues and optimization opportunities.',
    features: [
      'Codebase review and analysis',
      'Security vulnerability assessment',
      'Performance and scalability analysis',
      'Architecture evaluation',
      'Best practices compliance check',
      'Prioritized recommendations'
    ],
    pricing: 'Starting at ₦400,000',
    duration: '1-2 weeks',
    deliverables: [
      'Detailed audit report (50+ pages)',
      'Executive summary presentation',
      'Prioritized action items',
      'Risk assessment matrix',
      'Implementation roadmap',
      'Follow-up consultation session'
    ],
    idealFor: [
      'Companies preparing for investment',
      'Organizations concerned about security',
      'Teams experiencing performance issues',
      'Businesses planning major upgrades'
    ]
  }
];