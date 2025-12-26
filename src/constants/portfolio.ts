  import Portfolio from '../assets/Gallery/Meet-Savani.png';
  import ClearTask from '../assets/Gallery/ClearTask.png';
  import ClimaCast from '../assets/Gallery/ClimaCast.jpg';
  // import GrosryStore from '../assets/Gallery/Fresh-Mart.png';
  import MindMap from '../assets/Gallery/Mind-Map.png';
  import WorldWatch from '../assets/Gallery/WorldWatch.png';
  import HospitalManagementSystem from '../assets/Gallery/HMS-Medicare.png';
  import VeggieBite from '../assets/Gallery/VeggieBite.png';
  import WebsiteChatBot from '../assets/Gallery/Webchat-Bot.png';
  // import none from '../assets/Gallery/none.png';

  export interface Project {
    id: string;
    title: string;
    category: string;
    image: string;
    technologies: string[];
    link: string;
    description: string;
    detailedDescription: string;
    features: string[];
    duration: string;
    teamSize: string;
    challenges: string;
    learnings: string;
    status: 'completed' | 'in-progress' | 'planned';
    completedDate?: string;
  }

  export const projects: Project[] = [
    {
      id: 'portfolio-website',
      title: 'Personal Portfolio Website',
      category: 'Branding & Web Design',
      image: Portfolio,
      link: 'https://meet-savani.netlify.app/',
      description: 'A personal brand-focused portfolio designed to present my work, style, and creative direction with clarity and impact.',
      detailedDescription: 'This project focused on building a strong personal brand through clean typography, dark premium aesthetics, and structured content. The goal was to create a professional digital presence that communicates credibility, creativity, and attention to detail.',
      duration: '2 weeks',
      challenges: 'Balancing minimal aesthetics with strong visual hierarchy and ensuring consistency across all sections.',
      technologies: ['Figma', 'React', 'Tailwind CSS', 'Framer Motion'],
      features: [],
      teamSize: '',
      learnings: '',
      status: 'completed'
    },

    {
      id: 'cleartask',
      title: 'ClearTask',
      category: 'Frontend Development',
      image: ClearTask,
      technologies: ['React', 'Tailwind', 'Framer Motion'],
      link: 'https://cleartask-todo.netlify.app/',
      description: 'The Simple To-Do App is a lightweight, user-friendly task management tool designed to help users stay organized and productive.',
      detailedDescription: 'The Simple To-Do App is a lightweight, user-friendly task management tool designed to help users stay organized and productive. With an intuitive interface, users can easily add, edit, mark as completed, and delete tasks. The app ensures smooth interaction and quick updates, making it ideal for personal daily planning or basic project tracking.',
      features: [
        'Responsive design for both desktop and mobile.',
        'Persistent storage using local storage.',
        'Smooth animations using Framer Motion',
        'User Login with google and email Store Data.',
        'Filter Option with count task.',
      ],
      duration: '4 Day',
      teamSize: '1 (Solo Project)',
      challenges: 'Load task data two page in same time with using local storage.',
      learnings: 'How Store Data In Local Storage and how get data from local storage.',
      status: 'completed',
      completedDate: '2024-02-10'
    },
    {
      id: 'climacast',
      title: 'ClimaCast Weather App',
      category: 'UI/UX Design',
      image: ClimaCast,
      technologies: ['Figma'],
      link: 'https://climacast-weather.netlify.app/',
      description: 'A weather app with a clean UI, smooth interactions, and user-centered design for real-time forecasts.',
      detailedDescription: 'ClimaCast is designed with a focus on simplicity and usability. The app provides real-time weather updates in a visually engaging way, using intuitive navigation and minimalistic design principles. Every element, from the icons to the animations, was carefully crafted to enhance the user experience and deliver accurate weather data seamlessly.',
      features: [
        'Minimal and modern interface',
        'City-based weather search',
        'Real-time weather dashboard',
        '7-day forecast with icons and graphs',
        'Micro-interactions and smooth transitions',
        'Mobile-first responsive design',
      ],
      duration: '2 weeks',
      teamSize: '1 (Solo Project)',
      challenges: 'Designing a balance between aesthetics and clarity, ensuring accessibility while keeping the UI modern and engaging',
      learnings: 'UI/UX principles, wireframing, prototyping in Figma, interaction design, accessibility best practices',
      status: 'completed',
      completedDate: '2024-02-15'
    },
    // {
    //   id: 'freshmart',
    //   title: 'Grosry Store',
    //   category: 'Frontend Development',
    //   image: GrosryStore,
    //   technologies: ['Vite.js', 'framer-motion'],
    //   link: 'https://freshmart-ms.netlify.app/',
    //   description: 'An e-commerce platform for grocery shopping with a modern UI, smooth animations, and an intuitive shopping experience.',
    //   detailedDescription: 'Fresh Mart is a modern e-commerce platform designed specifically for grocery shopping. It features a clean, intuitive interface that makes online grocery shopping as easy as visiting a physical store.',
    //   features: [
    //     'Product catalog with categories',
    //     'Shopping cart functionality',
    //     'Product search and filtering',
    //     'Smooth animations and transitions',
    //     'Mobile-first responsive design',
    //     'Modern checkout process',
    //   ],
    //   duration: '2.5 weeks',
    //   teamSize: '1 (Solo Project)',
    //   challenges: 'Implementing smooth animations without affecting performance, creating an intuitive shopping experience',
    //   learnings: 'E-commerce UX patterns, performance optimization, advanced Framer Motion techniques',
    //   status: 'completed',
    //   completedDate: '2024-03-05'
    // },
    {
      id: 'worldwatch',
      title: 'World Watch',
      category: 'API',
      image: WorldWatch,
      technologies: ['React.js', 'Prisma', 'zustand', 'react-leaflet'],
      link: 'https://worldwatch-news.netlify.app/',
      description: 'A global news aggregator with interactive maps showing news coverage and events from around the world.',
      detailedDescription: 'World Watch is a comprehensive news aggregation platform that combines global news coverage with interactive geographical visualization. Users can explore news from different regions through an intuitive map interface.',
      features: [
        'Interactive world map with news markers',
        'Real-time news aggregation',
        'Category-based news filtering',
        'Geolocation-based news discovery',
        'Responsive design for all devices',
        'News bookmarking and sharing',
      ],
      duration: '5 weeks',
      teamSize: '1 (Solo Project)',
      challenges: 'Integrating multiple news APIs, optimizing map performance with large datasets, creating intuitive navigation',
      learnings: 'API integration, geospatial data handling, state management with Zustand, Next.js optimization',
      status: 'completed',
      completedDate: '2024-05-15'
    },
    {
      id: 'hms-medicare',
      title: 'Hospital-Management-System',
      category: 'Frontend Development',
      image: HospitalManagementSystem,
      technologies: ['Figma', 'Vite', 'Tailwind CSS'],
      link: 'https://hospital-medicare.netlify.app/',
      description: 'A comprehensive hospital management system with patient records, appointment scheduling, and medical staff management features.',
      detailedDescription: 'HMS Medicare is a comprehensive hospital management system designed to streamline healthcare operations. The system provides an intuitive interface for managing patient records, scheduling appointments, and coordinating medical staff activities.HMS Medicare is a comprehensive hospital management system designed to streamline healthcare operations. The system provides an intuitive interface for managing patient records, scheduling appointments, and coordinating medical staff activities.HMS Medicare is a comprehensive hospital management system designed to streamline healthcare operations. The system provides an intuitive interface for managing patient records, scheduling appointments, and coordinating medical staff activities.HMS Medicare is a comprehensive hospital management system designed to streamline healthcare operations. The system provides an intuitive interface for managing patient records, scheduling appointments, and coordinating medical staff activities.HMS Medicare is a comprehensive hospital management system designed to streamline healthcare operations. The system provides an intuitive interface for managing patient records, scheduling appointments, and coordinating medical staff activities.',
      features: [
        'Patient registration and record management',
        'Appointment scheduling system',
        'Medical staff management',
        'Dashboard with analytics',
        'Responsive design for tablets and mobile',
        'Real-time data updates',
      ],
      duration: '3 weeks',
      teamSize: '1 (Solo Project)',
      challenges: 'Managing complex state for multiple user roles, creating an intuitive interface for healthcare workers',
      learnings: 'Complex state management, healthcare domain knowledge, user experience design for professional applications',
      status: 'completed',
      completedDate: '2024-06-10'
    },
    {
      id: 'veggiebite',
      title: 'VeggieBite',
      category: 'API',
      image: VeggieBite,
      technologies: ['Node JS', 'Express', 'MongoDB'],
      link: 'https://veggiebite.netlify.app/',
      description: 'A RESTful API backend for a vegetarian recipe sharing platform with user authentication and recipe management.',
      detailedDescription: 'VeggieBite is a robust backend API designed for a vegetarian recipe sharing platform. It provides comprehensive endpoints for user management, recipe operations, and community features, built with modern Node.js technologies.',
      features: [
        'RESTful API architecture',
        'User authentication and authorization',
        'Recipe CRUD operations',
        'Image upload and processing',
        'Search and filtering capabilities',
        'Rating and review system',
      ],
      duration: '3 weeks',
      teamSize: '1 (Solo Project)',
      challenges: 'Designing scalable API architecture, implementing secure authentication, optimizing database queries',
      learnings: 'Backend development, API design patterns, database optimization, security best practices',
      status: 'completed',
      completedDate: '2024-07-05'
    },
    {
      id: 'webchat-bot',
      title: 'Website Chat Bot',
      category: 'AI Agents',
      image: WebsiteChatBot,
      technologies: ['OpenAI', 'Botpress'],
      link: 'https://cdn.botpress.cloud/webchat/v3.3/shareable.html?configUrl=https://files.bpcontent.cloud/2025/09/15/12/20250915125608-URIC6SOT.json',
      description: 'An AI-powered chatbot platform that enables businesses to create intelligent virtual assistants for customer support and engagement.',
      detailedDescription: 'AI Agents is an advanced chatbot platform that leverages artificial intelligence to create intelligent virtual assistants. These AI agents can handle customer inquiries, provide support, and engage users in natural conversations, enhancing the overall customer experience.',
      features: [
        'Natural language understanding',
        'Multi-channel support (web, mobile, social media)',
        'Customizable conversation flows',
        'Integration with third-party services',
        'Analytics and performance tracking',
        'User feedback and learning capabilities',
      ],
      duration: 'Ongoing',
      teamSize: '1 (Solo Project)',
      challenges: 'Training AI models for accurate responses, designing intuitive conversation flows, ensuring seamless integration with existing systems',
      learnings: 'AI and machine learning concepts, chatbot design principles, integration techniques with various platforms',
      status: 'completed',
      completedDate: undefined
    },
    {
      id: 'mindmap',
      title: 'Mind Map',
      category: 'Frontend Development',
      image: MindMap,
      technologies: ['@reactflow/node-resizer', 'Prisma', 'y-websocket'],
      link: 'https://mind-map-generator.netlify.app/',
      description: 'A collaborative mind mapping tool that allows users to create, share, and edit mind maps in real-time.',
      detailedDescription: 'Mind Map Creator is an innovative collaborative tool that enables users to visualize their thoughts and ideas through interactive mind maps. Built with real-time collaboration features, it allows multiple users to work together seamlessly.',
      features: [
        'Real-time collaborative editing',
        'Drag and drop node creation',
        'Multiple mind map templates',
        'Export functionality (PDF, PNG)',
        'User authentication and sharing',
        'Responsive canvas interface',
      ],
      duration: '4 weeks',
      teamSize: '1 (Solo Project)',
      challenges: 'Implementing real-time collaboration, managing complex node relationships, optimizing canvas performance',
      learnings: 'Real-time technologies, complex data structures, collaborative software patterns',
      status: 'in-progress',
      completedDate: '2024-04-20'
    },
  ];

  // Helper functions to get project statistics
  export const getProjectStats = () => {
    const completedProjects = projects.filter(p => p.status === 'completed');
    const inProgressProjects = projects.filter(p => p.status === 'in-progress');
    const totalProjects = projects.length;
    
    // Get unique technologies
    const allTechnologies = projects.flatMap(p => p.technologies);
    const uniqueTechnologies = [...new Set(allTechnologies)];
    
    // Get categories
    const categories = [...new Set(projects.map(p => p.category))];
    
    return {
      totalProjects,
      completedProjects: completedProjects.length,
      inProgressProjects: inProgressProjects.length,
      technologiesCount: uniqueTechnologies.length,
      categoriesCount: categories.length,
      technologies: uniqueTechnologies,
      categories,
      projects: {
        all: projects,
        completed: completedProjects,
        inProgress: inProgressProjects
      }
    };
  };

  // Get projects by category
  export const getProjectsByCategory = (category: string) => {
    return projects.filter(p => p.category === category);
  };

  // Get recent projects (last 6 months)
  export const getRecentProjects = () => {
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    
    return projects.filter(p => {
      if (!p.completedDate) return false;
      return new Date(p.completedDate) >= sixMonthsAgo;
    });
  };