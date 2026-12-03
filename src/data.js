// Single source of truth for all content. Edit here, not in components.
export const profile = {
  name: 'Rinku Rohilla',
  title: 'Full-Stack Developer & AI Specialist',
  location: 'Panipat, Haryana, India',
  email: 'rinku24044@cqst.in',
  github: 'https://github.com/', // TODO: your GitHub profile URL
  linkedin: 'https://linkedin.com/', // TODO: your LinkedIn profile URL
  resume: '/resume.pdf', // put your PDF in /public/resume.pdf
};

export const timeline = [
  {
    type: 'Education',
    title: 'BCA in Artificial Intelligence',
    org: 'CodeQuotient School of Technology',
    date: '2024 – 2027',
    points: [
      'Currently in 5th semester, pairing AI coursework with full-stack engineering.',
      'Student Coordinator for technical workshops and coding events; Class Representative.',
    ],
  },
  {
    type: 'Education',
    title: 'Senior Secondary (Commerce)',
    org: 'Sir Chhotu Ram Heritage School, CBSE',
    date: '2024',
    points: [],
  },
  {
    type: 'Internship',
    title: 'Web Development Intern',
    org: 'CodeQuotient, Panchkula',
    date: 'July 2025 – Aug 2025',
    points: [
      'Designed responsive UI layouts and integrated component state.',
      'Worked with cross-functional teams on clean frontend architecture.',
    ],
  },
  {
    type: 'Education',
    title: 'Secondary School',
    org: 'Gyan Deep Sr. Sec School, HBSE',
    date: '2022',
    points: [],
  },
];

export const projects = [
  {
    title: 'Complete MERN Project',
    icon: 'dashboard',
    blurb:
      'Full-stack MERN application with role-based authentication, student record management, course assignments and teacher analytics.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'REST API'],
    github: 'https://github.com/',
    demo: 'https://s-rent.vercel.app',
  }, // TODO: real links
];

export const skills = [
  {
    group: 'Frontend',
    icon: 'layout',
    items: ['React', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5', 'CSS3', 'Vite'],
  },
  {
    group: 'Backend & Databases',
    icon: 'server',
    items: ['Node.js', 'Express.js', 'MongoDB', 'RESTful APIs'],
  },
  { group: 'QA & Tools', icon: 'wrench', items: ['Git', 'GitHub', 'Postman', 'vercel', 'Render'] },
];
