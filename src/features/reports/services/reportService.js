import api from "../../../services/api";

export const getDashboardStats = async () => {
  const { data } = await api.get("/reports/dashboard");
  return data;
};

export const getTaskReport = async () => {
  const { data } = await api.get("/reports/tasks");
  return data;
};

export const getProjectReport = async () => {
  const { data } = await api.get("/reports/projects");
  return data;
};

export const getRecentActivity = async () => {
  const { data } = await api.get("/reports/activity");
  return data;
};

export const getRecentTasks = async () => {
  const { data } = await api.get("/reports/recent-tasks");
  return data;
};
