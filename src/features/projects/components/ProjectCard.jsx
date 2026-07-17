const ProjectCard = ({ project }) => {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "20px",
        borderRadius: "8px",
        marginBottom: "15px",
      }}
    >
      <h3>{project.title}</h3>

      <p>{project.description}</p>

      <small>Status: {project.status}</small>
    </div>
  );
};

export default ProjectCard;
