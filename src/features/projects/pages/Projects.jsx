import toast from "react-hot-toast";

import ProjectCard from "../components/ProjectCard";
import ProjectForm from "../components/ProjectForm";

import { useProjects } from "../hooks/useProjects";
import { createProject } from "../services/projectService";

const Projects = () => {
  const { projects, fetchProjects } = useProjects();

  const handleCreate = async (project) => {
    try {
      await createProject(project);

      toast.success("Project Created");

      fetchProjects();
    } catch (error) {
      toast.error("Failed");
    }
  };

  return (
    <div>
      <h1>Projects</h1>

      <ProjectForm onSubmit={handleCreate} />

      <hr />

      {projects.map((project) => (
        <ProjectCard key={project._id} project={project} />
      ))}
    </div>
  );
};

export default Projects;
