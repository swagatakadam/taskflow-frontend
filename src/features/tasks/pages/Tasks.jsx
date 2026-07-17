import { useState } from "react";
import toast from "react-hot-toast";

import TaskForm from "../components/TaskForm";
import KanbanBoard from "../components/KanbanBoard";

import { useTasks } from "../hooks/useTasks";
import { updateTask } from "../services/taskService";
import { useProjects } from "../../projects/hooks/useProjects";

const Tasks = () => {
  const { projects } = useProjects();
  console.log("Projects:", projects);
  const { columns, setColumns, addTask, editTask, removeTask } = useTasks();

  const [editingTask, setEditingTask] = useState(null);

  const handleSubmit = async (taskData) => {
    try {
      if (editingTask) {
        await editTask(editingTask._id, taskData);

        toast.success("Task Updated");

        setEditingTask(null);
      } else {
        await addTask(taskData);

        toast.success("Task Created");
      }
    } catch (error) {
      console.error(error);

      console.log(error.response?.data);

      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
  };

  const handleDelete = async (id) => {
    try {
      await removeTask(id);

      toast.success("Task Deleted");

      if (editingTask?._id === id) {
        setEditingTask(null);
      }
    } catch (error) {
      console.error(error);

      toast.error("Delete Failed");
    }
  };

  const handleStatusChange = async (task) => {
    try {
      await updateTask(task._id, task);

      toast.success("Task Moved");
    } catch (error) {
      console.error(error);

      toast.error("Unable to update status");
    }
  };

  return (
    <div
      style={{
        padding: "20px",
      }}
    >
      <h1>Task Management</h1>

      <TaskForm
        onSubmit={handleSubmit}
        editingTask={editingTask}
        projects={projects}
      />

      <KanbanBoard
        columns={columns}
        setColumns={setColumns}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onStatusChange={handleStatusChange}
      />
    </div>
  );
};

export default Tasks;
