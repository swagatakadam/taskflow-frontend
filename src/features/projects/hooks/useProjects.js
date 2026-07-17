import { useEffect, useState } from "react";
import { getProjects } from "../services/projectService";

export const useProjects = () => {
  const [projects, setProjects] = useState([]);

  const fetchProjects = async () => {
    try {
      const data = await getProjects();
      setProjects(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return {
    projects,
    setProjects,
    fetchProjects,
  };
};
