/**
 * Single source of truth for all portfolio content.
 * Edit this file to update text, links, skills, experience, or projects.
 *
 * Asset tips:
 * - Add your photo at public/photo.jpg, then set `profile.photo` to "/photo.jpg".
 * - Add your resume at public/resume.pdf (the Download Resume button already links to "/resume.pdf").
 */

export const portfolioData = {
  profile: {
    name: 'Himanshu Soni',
    initials: 'HS',
    title: 'MERN Stack Developer, Indore',
    role: 'MERN Stack Developer',
    location: 'Indore',
    badge: 'Open to work, anywhere in India (open to relocation, also freelance)',
    // Add your photo to public/photo.jpg and change "" to "/photo.jpg"
    photo: '/photo.jpg',
    resumeUrl: '/resume.pdf',
    resumeFileName: 'Himanshu_Soni_Resume.pdf',
    email: 'hs243263@gmail.com',
    phones: ['+91 8964988768', '+91 6267194039'],
    github: 'https://github.com/Him258',
    linkedin: 'https://www.linkedin.com/in/himanshu-soni-595403210',
    whatsappUrl:
      'https://wa.me/916267194039?text=Hello%20Himanshu%2C%20I%20saw%20your%20portfolio.',
  },

  sections: [
    { id: 'hero', label: 'Home' },
    { id: 'services', label: 'What I Do' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ],

  whatIDo: [
    {
      id: 'frontend',
      title: 'Frontend',
      icon: 'code',
      skills: ['React.js', 'HTML', 'CSS', 'Tailwind CSS', 'JavaScript'],
    },
    {
      id: 'backend',
      title: 'Backend and database',
      icon: 'server',
      skills: ['Node.js', 'Express.js', 'REST APIs', 'Socket.IO', 'JWT', 'MongoDB', 'MySQL'],
    },
    {
      id: 'design',
      title: 'UI design',
      icon: 'design',
      skills: ['Figma', 'Canva'],
    },
  ],

  otherSkills: [
    'Java',
    'Python (basic)',
    'Git',
    'GitHub',
    'Postman',
    'ChatGPT',
    'Copilot',
    'Codex',
    'Antigravity',
    'Gemini',
  ],

  experience: [
    {
      role: 'MERN + AI Prompt Developer',
      company: 'Kiaan Technology',
      period: '06/2026 to 08/2026',
      points: [
        'Gym Management System (MERN + Antigravity)',
        'API development and integration',
        'BaaS platform',
      ],
    },
    {
      role: 'MERN Stack Intern',
      company: 'Clump Coder',
      period: '07/2025 to 10/2025',
      points: [
        'ERP project (Produlink module)',
        'REST APIs, CRUD with MongoDB and MySQL',
        'Designed the Mufo page and built the company website',
      ],
    },
  ],

  education: {
    degree: 'B.Tech',
    institution: 'Sagar Institute of Research and Technology, Bhopal',
    period: '2020 to 2024',
  },

  certificate: {
    title: 'Core Java',
    issuer: 'RamaSoft IT Training Center',
  },

  projectCategories: ['All', 'Web', 'Java', 'Design'],

  projects: [
    {
      title: 'TaskNest',
      status: '',
      category: 'Web',
      description:
        'MERN multi-tenant project management app with role-based access, real-time Kanban board (Socket.IO), notifications and audit logs.',
      stack: ['React', 'Node', 'Express', 'MongoDB', 'Socket.IO', 'JWT', 'Tailwind CSS'],
      github: 'https://github.com/Him258/TaskNest',
    },
    {
      title: 'Beej Bhandar',
      status: 'In progress',
      category: 'Web',
      description: 'Seed store with Owner and Farmer logins.',
      stack: ['React', 'Node', 'Express', 'MongoDB'],
      github: '',
    },
    {
      title: 'Rent Tracker',
      status: '',
      category: 'Web',
      description: 'Tenants, rent, electricity bills, receipts.',
      stack: ['Django'],
      github: 'https://github.com/Him258/Rent_Tracker',
    },
    {
      title: 'ShopEase',
      status: '',
      category: 'Web',
      description: 'Shopping project with frontend and backend.',
      stack: ['Frontend', 'Backend'],
      github: 'https://github.com/Him258/Shopease',
    },
    {
      title: 'Hotel Management System',
      status: '',
      category: 'Java',
      description: 'Bookings, customers, employees, billing.',
      stack: ['Java Swing'],
      github: 'https://github.com/Him258/Hotel_Management_System',
    },
    {
      title: 'Online Education Website',
      status: '',
      category: 'Web',
      description: 'Online education website.',
      stack: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/Him258/Online-Education-Web',
    },
    {
      title: 'SKED Group redesign concept',
      status: '',
      category: 'Design',
      description: 'Home page and logo idea.',
      stack: ['Figma'],
      github: '',
    },
  ],

  chatbot: {
    title: 'Ask me',
    subtitle: 'Quick answers about Himanshu',
    welcome:
      "Hi! I'm Himanshu's portfolio assistant. Ask me about his skills, experience, projects, education, location, or contact details.",
    quickReplies: [
      'Skills',
      'Experience',
      'Projects',
      'Education',
      'Location',
      'Contact',
    ],
  },
};
