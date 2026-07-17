import { useCallback, useEffect, useState } from "react";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../services/taskService";

const initialColumns = {
  todo: [],
  inprogress: [],
  done: [],
};

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [columns, setColumns] = useState(initialColumns);
  const [loading, setLoading] = useState(false);

  const organizeTasks = useCallback((taskList) => {
    const grouped = {
      todo: [],
      inprogress: [],
      done: [],
    };

    taskList.forEach((task) => {
      if (grouped[task.status]) {
        grouped[task.status].push(task);
      }
    });

    setColumns(grouped);
  }, []);

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);

      const data = await getTasks();

      setTasks(data);

      organizeTasks(data);
    } catch (error) {
      console.error("Failed to fetch tasks:", error);
    } finally {
      setLoading(false);
    }
  }, [organizeTasks]);

  const addTask = async (task) => {
    const newTask = await createTask(task);

    const updatedTasks = [...tasks, newTask];

    setTasks(updatedTasks);

    organizeTasks(updatedTasks);
  };

  const editTask = async (id, updatedTask) => {
    const task = await updateTask(id, updatedTask);

    const updatedTasks = tasks.map((item) => (item._id === id ? task : item));

    setTasks(updatedTasks);

    organizeTasks(updatedTasks);
  };

  const removeTask = async (id) => {
    await deleteTask(id);

    const updatedTasks = tasks.filter((task) => task._id !== id);

    setTasks(updatedTasks);

    organizeTasks(updatedTasks);
  };

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  return {
    tasks,
    columns,
    loading,
    fetchTasks,
    addTask,
    editTask,
    removeTask,
    setTasks,
    setColumns,
  };
};
