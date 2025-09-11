import { useMemo } from 'react';
import { getProjectStats, getRecentProjects } from '../data/projects';

export const useProjectStats = () => {
  const stats = useMemo(() => {
    const projectStats = getProjectStats();
    const recentProjects = getRecentProjects();
    
    return {
      ...projectStats,
      recentProjects,
      recentProjectsCount: recentProjects.length,
    };
  }, []);

  return stats;
};

// Hook for getting filtered project data
export const useFilteredProjects = (category: string = 'all') => {
  const filteredProjects = useMemo(() => {
    const { projects } = getProjectStats();
    
    if (category === 'all') {
      return projects.all;
    }
    
    return projects.all.filter(project => project.category === category);
  }, [category]);

  return filteredProjects;
};