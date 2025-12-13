// import { Code, Palette, Brain, Zap, Target, Heart } from "lucide-react";
import { getProjectStats } from './portfolio';
import { skills } from './journey';

const projectStats = getProjectStats();


// export const skill = [
//   {
//     icon: Code,
//     title: "Development",
//     description: "Expert in modern web technologies and frameworks",
//     color: "from-blue-500 to-cyan-500",
//   },
//   {
//     icon: Palette,
//     title: "Design",
//     description: "Creating beautiful and intuitive user interfaces",
//     color: "from-pink-500 to-rose-500",
//   },
//   {
//     icon: Brain,
//     title: "Problem Solving",
//     description: "Analytical approach to complex challenges",
//     color: "from-purple-500 to-indigo-500",
//   },
//   {
//     icon: Zap,
//     title: "Performance",
//     description: "Optimizing applications for speed and efficiency",
//     color: "from-yellow-500 to-orange-500",
//   },
//   {
//     icon: Target,
//     title: "Goal-Oriented",
//     description: "Focused on delivering results that matter",
//     color: "from-green-500 to-emerald-500",
//   },
//   {
//     icon: Heart,
//     title: "Passion",
//     description: "Genuine love for creating digital experiences",
//     color: "from-red-500 to-pink-500",
//   },
// ];



// Dynamic achievements based on project data
export const achievements = [
    { 
      number: `${projectStats.completedProjects}+`, 
      label: "Projects Completed", 
      description: "Successfully Completed web applications",
      detail: `${projectStats.inProgressProjects} currently in progress`
    },
    { 
      // number: `${projectStats.technologiesCount}+`, 
      number: `${skills.length}+`, 
      label: "Technologies", 
      description: "Contemporary frameworks and instruments the user",
      detail: `Across ${projectStats.categoriesCount} different categories`
    },
    { 
      number: "100%", 
      label: "Dedication", 
      description: "Committed to excellence in every project",
      detail: "Quality-focused development approach"
    },
    { 
      number: "24/7", 
      label: "Learning", 
      description: "Continuously improving and growing",
      detail: "Always exploring new technologies"
    }
  ];