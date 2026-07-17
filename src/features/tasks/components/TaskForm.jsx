import { useEffect } from "react";
import { useForm } from "react-hook-form";

const TaskForm = ({ onSubmit, editingTask, projects }) => {
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    if (editingTask) {
      reset(editingTask);
    }
  }, [editingTask, reset]);

  const submitHandler = (data) => {
    onSubmit(data);

    reset();
  };

  return (
    <form onSubmit={handleSubmit(submitHandler)}>
      <input
        placeholder="Task Title"
        {...register("title", {
          required: true,
        })}
      />

      <br />
      <br />

      <textarea placeholder="Description" {...register("description")} />

      <br />
      <br />

      <select {...register("status")}>
        <option value="todo">To Do</option>

        <option value="inprogress">In Progress</option>

        <option value="done">Done</option>
      </select>

      <br />
      <br />

      <select {...register("priority")}>
        <option value="low">Low</option>

        <option value="medium">Medium</option>

        <option value="high">High</option>
      </select>

      <br />
      <br />

      <input type="date" {...register("dueDate")} />

      <br />
      <br />
      <select {...register("project", { required: true })}>
        <option value="">Select Project</option>

        {projects?.map((project) => (
          <option key={project._id} value={project._id}>
            {project.title}
          </option>
        ))}
      </select>
      <br />
      <br />
      <button type="submit">
        {editingTask ? "Update Task" : "Create Task"}
      </button>
    </form>
  );
};

export default TaskForm;
