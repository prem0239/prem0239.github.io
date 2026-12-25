// All personal content lives here. Edit this file to update the website.
import p1 from '../assets/images/p1.jpg';
import p2 from '../assets/images/p2.jpg';
import p3 from '../assets/images/p3.jpg';
import p4 from '../assets/images/p4.jpg';
import p5 from '../assets/images/p5.jpg';

export const profile = {
  name: 'Prem Bhoi',
  fullName: 'Prem Shaileshbhai Bhoi',
  birth: '2006-12-15', // only used to calculate age; the date is never shown
  email: 'prembhoi2006@gmail.com',
  phone: '9558493385',
  location: 'Vallabh Vidyanagar, Anand, Gujarat',
  social: {
    github: 'https://github.com/prem0239',
    linkedin: 'https://www.linkedin.com/in/prem-bhoi-204246393/',
    instagram: 'https://www.instagram.com/prem__0239/',
  },
  githubUser: 'prem0239',
  roles: ['Final-year B.Sc. Computer Science student', 'AI and Machine Learning enthusiast', 'Data Science and GIS learner', 'BAPS volunteer'],
  tagline: 'I build AI systems with Python, from face-recognition attendance to loan prediction and intrusion detection.',
  bio: [
    "I'm Prem, a final-year Computer Science student from Ghunteli, Anand. I work with Python, machine learning, deep learning and computer vision, and I like turning those ideas into projects that solve real problems.",
    'Alongside my studies, I serve as a karyakar (volunteer) with BAPS Swaminarayan Sanstha in the Mehalav zone. Service has taught me teamwork, discipline and humility, and I bring them to every team I lead.',
  ],
  facts: [
    ['Status', 'Final-year B.Sc. student'],
    ['Focus', 'AI, Data Science, GIS'],
    ['Based in', 'Anand, Gujarat'],
    ['Volunteering', 'BAPS Bal-karyakar, Mehalav zone'],
  ],
  education: {
    cgpa: 8.15,
    rows: [
      ['Qualification', 'Bachelor of Science (B.Sc.) in Computer Science'],
      ['College', 'V.P. & R.P.T.P. Science College'],
      ['University', 'Sardar Patel University'],
      ['Location', 'Ghunteli, Anand, Gujarat'],
      ['Status', 'Final-Year B.Sc. Computer Science Student'],
    ],
  },
  skills: {
    Programming: ['Python'],
    'Data Science': ['NumPy', 'Pandas', 'Data Analysis'],
    'Machine and Deep Learning': ['Machine Learning', 'Deep Learning', 'ANN', 'CNN', 'RNN'],
    'Computer Vision': ['Computer Vision', 'YOLO'],
    Databases: ['SQL', 'Database Fundamentals'],
    Geospatial: ['GIS'],
  },
  projects: [
    { title: 'NexaAttend', text: 'An AI-based attendance management system that uses face recognition and voice interaction.', tags: ['Face recognition', 'Voice', 'AI'], link: '' },
    { title: 'LoanGuard AI', text: 'A machine-learning loan prediction system that estimates loan outcomes from applicant data.', tags: ['Machine learning', 'Python'], link: '' },
    { title: 'Perimeter Intrusion Detection', text: 'A computer-vision system that detects intruders at a perimeter in real time using YOLO.', tags: ['Computer vision', 'YOLO'], link: '' },
  ],
  achievements: [
    'Completed a 21-day GIS and Data Science internship at SICART, CVM.',
    'Participated in TechNova 2026.',
    'Won first prize in a technical knowledge discussion poster/e-poster competition.',
    'Led a hackathon team on an AI-based defence project.',
  ],
  heroPhotos: [p5, p3, p2],
  aboutPhoto: p3,
  gallery: [
    { src: p5, alt: 'On campus' },
    { src: p3, alt: 'Among the greenery' },
    { src: p1, alt: 'Festival day in a white kurta' },
    { src: p4, alt: 'Leaning on the tree' },
    { src: p2, alt: 'Standing with arms crossed' },
  ],
};
