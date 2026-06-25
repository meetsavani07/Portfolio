import { useMemo } from "react";
import { getProjectCount } from "../constants/portfolio";

export const useProjectCount = () => {
  const stats = useMemo(() => {
    const projectCount = getProjectCount();
    const recentProjects = projectCount.projects ?? [];

    return {
      ...projectCount,
      recentProjects,
      recentProjectsCount: recentProjects.length,
    };
  }, []);

  return stats;
};

// Hook for getting filtered project data
export const useFilteredProjects = (category: string = "all") => {
  const filteredProjects = useMemo(() => {
    const { projects } = getProjectCount();

    if (category === "all") {
      return projects.all;
    }

    return projects.all.filter(
      (project: { category: string }) => project.category === category,
    );
  }, [category]);

  return filteredProjects;
};
