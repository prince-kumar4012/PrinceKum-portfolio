const profileData = {
  slug: 'prince-kumar',
  name: 'Prince Kumar',
  firstName: 'Prince',
  lastName: 'Kumar',
  country: 'India',
  brandPrefix: 'P',
  brandAccent: 'rince_',
  badgeText: 'NEXT.JS & MERN DEVELOPER',
  heroBio:
    'Results-driven Full Stack Web Developer with 1+ year of industry experience building secure, scalable MERN & Next.js applications with Redis caching and payment gateways.',
  heroImageUrl: '/images/prince-hero.jpg',
  aboutImageUrl: '/images/prince-about.jpg',
  footerTagline: 'FULL STACK DEVELOPER • MERN & NEXT.JS',
  email: 'pk8645595@gmail.com',
  phone: '+91 8340424012',
  whatsappUrl: 'https://wa.me/918340424012',
  githubUrl: 'https://github.com/prince-kumar4012/',
  linkedinUrl: 'https://www.linkedin.com/in/princekumar4012/',
  resumeUrl: '/Prince_Kumar_Resume.pdf',
  aboutParagraphs: [
    "Hi, I'm Prince Kumar, a results-driven Full Stack Web Developer with 1+ year of hands-on industry experience developing and deploying production-ready MERN stack applications. I specialize in React.js, Next.js, Node.js, Express.js, and MongoDB.",
    'Currently working as a Full Stack Web Developer at Superwebs360 (Delhi) and previously a Full Stack Web Developer Intern at Omnexia Technology (Bangalore), I architect JWT & RBAC authentication, Redis caching layers, and Razorpay & Stripe payment workflows with clean, maintainable code.',
  ],
  skills: [
    {
      category: 'FRONTEND',
      items:
        'React.js, Next.js, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Redux, Context API, Lazy Loading, Code Splitting, Responsive Design',
    },
    {
      category: 'BACKEND & DATABASES',
      items:
        'Node.js, Express.js, MongoDB (Mongoose), PostgreSQL, Redis Caching, RESTful APIs, Database Query Optimization',
    },
    {
      category: 'SECURITY & INTEGRATIONS',
      items:
        'JWT Authentication, Role-Based Access Control (RBAC), API Rate Limiting, Razorpay, Stripe, Nodemailer, WebSockets (Socket.io)',
    },
    {
      category: 'TOOLS & LANGUAGES',
      items:
        'Git, GitHub, VS Code, Postman, Vercel, API Testing, Production Deployment, Java (Basic)',
    },
  ],
  experience: [
    {
      period: 'May 2026 – Present',
      role: 'Full Stack Web Developer',
      company: 'Superwebs360',
      location: 'Delhi, India',
      highlights: [
        'Developing and maintaining production-level web applications using React.js, Node.js, Express.js, and MongoDB in a MERN stack environment.',
        'Building and integrating robust RESTful APIs, optimizing database queries, and implementing backend error handling, validation, and logging.',
        'Developing responsive UI components with React.js and Tailwind CSS, using code splitting & lazy loading to improve frontend performance and initial page load.',
      ],
    },
    {
      period: 'April 2026 – July 2026',
      role: 'Full Stack Web Developer Intern',
      company: 'Omnexia Technology',
      location: 'Bangalore, India',
      highlights: [
        'Implemented secure JWT-based authentication and Role-Based Access Control (RBAC) across client and admin modules, strengthening application authorization and access management.',
        'Integrated Razorpay & Stripe payment gateways and automated transactional email notifications using Nodemailer with RESTful backend services.',
        'Applied Redis in-memory caching to optimize high-traffic API endpoints, reducing database query load and improving backend response performance by 30%.',
      ],
    },
  ],
  education: [
    {
      period: 'Aug. 2021 – June 2025',
      degree: 'Bachelor of Technology in Computer Science',
      institution: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya',
      location: 'Bhopal, Madhya Pradesh',
    },
  ],
  achievements: [
    {
      label: 'Problem Solving',
      detail: 'Solved 100+ LeetCode problems; completed 250+ coding challenges across multiple platforms.',
    },
    {
      label: 'Languages',
      detail: 'English, Hindi',
    },
  ],
};

const servicesData = [
  {
    slug: 'full-stack-web-development',
    title: 'Full Stack Web Development',
    description:
      'Architecting complete, production-ready web applications using MERN Stack & Next.js — from responsive client UIs to scalable APIs and database modeling.',
    iconKey: 'fullstack',
    isDefaultActive: false,
    order: 1,
  },
  {
    slug: 'frontend-development',
    title: 'Frontend Development',
    description:
      'Crafting fast, responsive interfaces with React.js, Next.js, Tailwind CSS, Redux, code splitting, and lazy loading for smooth user experiences.',
    iconKey: 'frontend',
    isDefaultActive: false,
    order: 2,
  },
  {
    slug: 'backend-api-development',
    title: 'Backend & API Development',
    description:
      'Building secure Node.js & Express REST APIs with JWT, RBAC, Redis caching, rate limiting, Razorpay/Stripe payments, and MongoDB/PostgreSQL.',
    iconKey: 'backend',
    isDefaultActive: true,
    order: 3,
  },
];

const projectsData = [
  {
    slug: 'ambikaweds-marketplace',
    category: 'ENTERPRISE MARKETPLACE • 4-APP ECOSYSTEM',
    title: 'AmbikaWeds – Wedding & Event Services Marketplace',
    status: 'Production Architecture',
    techStack: ['React.js', 'Tailwind CSS', 'Redux', 'Node.js', 'Express.js', 'MongoDB', 'Redis', 'Socket.io'],
    description:
      'Architected a 4-application ecosystem (Customer Marketplace, Vendor Portal, Admin/Superadmin Dashboard, and Node.js Backend) with JWT & RBAC auth, advance payment booking workflows, Redux state, Redis caching, and API rate limiting.',
    highlights: [
      '4-application ecosystem supporting multiple wedding and event service categories.',
      'Scalable Node.js RESTful APIs with JWT, RBAC, vendor & dynamic category management, product orders, and advance payment verification.',
      'Redux centralized state, Redis caching, React Lazy Loading, and API Rate Limiting.',
    ],
    imageUrl: '/images/project-ambikaweds.jpg',
    liveUrl: 'https://github.com/prince-kumar4012/',
    githubUrl: 'https://github.com/prince-kumar4012/',
    featured: true,
    order: 1,
  },
  {
    slug: 'avorix-realty',
    category: 'LIVE PLATFORM • REAL ESTATE',
    title: 'Avorix Realty – Full Stack Real Estate Platform',
    status: 'Live',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    description:
      'Built a scalable real estate platform featuring multi-criteria filter options (locality, price range, property layout) for buying and renting properties, optimized with React Lazy Loading for smooth desktop and mobile browsing.',
    highlights: [
      'Multi-criteria property filtering by locality, price range, and property layout.',
      'Optimized frontend media rendering and route loading using React Lazy Loading.',
    ],
    imageUrl: '/images/project-avorix.jpg',
    liveUrl: 'https://github.com/prince-kumar4012/',
    githubUrl: 'https://github.com/prince-kumar4012/',
    featured: false,
    order: 2,
  },
  {
    slug: 'forever-ecommerce',
    category: 'LIVE PLATFORM • E-COMMERCE & PAYMENTS',
    title: 'Forever – Full Stack E-Commerce Platform',
    status: 'Live',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Stripe', 'Razorpay'],
    description:
      'Architected an end-to-end e-commerce store with product upload controls, admin dashboard, cart state management, and user authentication, deployed full-stack on Vercel with Stripe & Razorpay checkout.',
    highlights: [
      'End-to-end store with product upload controls, admin dashboard, cart state, and auth.',
      'Connected backend REST APIs and deployed on Vercel with Stripe & Razorpay checkout.',
    ],
    imageUrl: '/images/project-forever.jpg',
    liveUrl: 'https://github.com/prince-kumar4012/',
    githubUrl: 'https://github.com/prince-kumar4012/',
    featured: true,
    order: 3,
  },
];

const marqueeIconsData = [
  { name: 'Next.js', iconUrl: '/uploads/icons/next.svg', order: 1 },
  { name: 'JavaScript', iconUrl: '/uploads/icons/js.svg', order: 2 },
  { name: 'React.js', iconUrl: '/uploads/icons/react.svg', order: 3 },
  { name: 'Node.js', iconUrl: '/uploads/icons/node.svg', order: 4 },
  { name: 'Express.js', iconUrl: '/uploads/icons/express.svg', order: 5 },
  { name: 'MongoDB', iconUrl: '/uploads/icons/mongo.svg', order: 6 },
  { name: 'PostgreSQL', iconUrl: '/uploads/icons/postgres.svg', order: 7 },
  { name: 'Redux', iconUrl: '/uploads/icons/redux.svg', order: 8 },
  { name: 'Redis', iconUrl: '/uploads/icons/redis.svg', order: 9 },
  { name: 'Tailwind CSS', iconUrl: '/uploads/icons/tailwind.svg', order: 10 },
];

module.exports = {
  profileData,
  servicesData,
  projectsData,
  marqueeIconsData,
};
