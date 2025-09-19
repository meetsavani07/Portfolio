import react from '../assets/Image/react.png';
import js from '../assets/Image/javascript.png';
import ts from '../assets/Image/typescript.png';
import nodejs from '../assets/Image/nodejs.png';
import UIUX from '../assets/Image/figma.png';
import materialui from '../assets/Image/material-ui.png';
import restAPI from '../assets/Image/rest-api.png';
import supabase from '../assets/Image/supabase.png';
import tailwind from '../assets/Image/tailwind.png';
import wix from '../assets/Image/wix.png';

export const skills = [
  { name: 'JavaScript', icon: js, color: 'from-yellow-400 to-yellow-600' },
  { name: 'TypeScript', icon: ts, color: 'from-blue-400 to-blue-600' },
  { name: 'React.JS', icon: react, color: 'from-cyan-400 to-cyan-600' },
  { name: 'Node.js', icon: nodejs, color: 'from-green-400 to-green-600' },
  { name: 'UI/UX Design', icon: UIUX, color: 'from-pink-400 to-pink-600' },
  { name: 'MaterialUI', icon: materialui, color: 'from-indigo-400 to-indigo-600' },
  { name: 'Rest-API', icon: restAPI, color: 'from-orange-400 to-orange-600' },
  { name: 'Supabase', icon: supabase, color: 'from-emerald-400 to-emerald-600' },
  { name: 'TailWind CSS', icon: tailwind, color: 'from-sky-400 to-sky-600' },
  { name: 'Wix Studio', icon: wix, color: 'from-purple-400 to-purple-600' },
];
export const getSkillsCount = () => skills.length;

export const experience = [
  {
    title: 'Freelancer',
    company: 'Self-Employed',
    period: '2025 - Present',
    location: 'Remote',
    description:
      'Offering freelance services specializing in Frontend Development, UI/UX Design, API Development, and AI Agent integration for modern web applications.',
    achievements: [
      'Delivered custom web solutions for diverse industries',
      'Transformed UI/UX designs into functional interfaces',
      'Integrated APIs and built intelligent frontend experiences',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Git'],
  },
  {
    title: 'Frontend Developer',
    company: 'REJOICE Inc.',
    period: '2023 - 2025',
    location: 'OnSite',
    description:
      'Led the frontend development team in creating modern web applications using React and TypeScript.',
    achievements: [
      'Developed responsive web applications',
      'Collaborated with design team',
      'Implemented modern UI/UX practices',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Git'],
  },
];

export const education = [
  {
    degree: 'Bachelor of Computer Application',
    school: 'Bhagawan Mahavir University',
    period: '2022 - 2025',
    description: 'Major in Computer Application with focus on modern web technologies.',
    gpa: '8.3/10',
    courses: ['Data Structures', 'Web Development', 'Database Management', 'Ui/UX Design'],
  },
];

export const certifications = [
  {
    name: 'React JS',
    issuer: 'REJOICE Inc.',
    date: '2024',
    icon: '🏆',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    name: 'UI/UX Design',
    issuer: 'Udemy',
    date: '2024',
    icon: '🎨',
    color: 'from-pink-500 to-purple-500',
  },
];

export const personalInfo = {
  name: 'Meet Savani',
  title: 'Frontend Developer & UI/UX Designer',
  email: 'savanimeet11@gmail.com',
  phone: '+91 98243 57565',
  location: 'Surat, Gujarat, India',
  summary:
    'Passionate frontend developer with a creative mindset and dedication to crafting exceptional user experiences. Skilled in modern web technologies and design principles.',
};
