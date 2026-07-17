import { useForm } from "react-hook-form";

const ProjectForm = ({ onSubmit }) => {
  const { register, handleSubmit, reset } = useForm();

  const submitHandler = (data) => {
    onSubmit(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)}>
      <input
        placeholder="Project Title"
        {...register("title", { required: true })}
      />

      <br />
      <br />

      <textarea placeholder="Description" {...register("description")} />

      <br />
      <br />

      <select {...register("status")}>
        <option value="Planning">Planning</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>

      <br />
      <br />

      <button type="submit">Save Project</button>
    </form>
  );
};

export default ProjectForm;
