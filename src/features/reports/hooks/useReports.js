import { useCallback, useEffect, useState } from "react";

import {
  getDashboardStats,
  getTaskReport,
  getProjectReport,
  getRecentActivity,
  getRecentTasks,
} from "../services/reportService";

export const useReports = () => {
  const [stats, setStats] = useState({});
  const [taskReport, setTaskReport] = useState([]);
  const [projectReport, setProjectReport] = useState([]);
  const [activities, setActivities] = useState([]);
  const [recentTasks, setRecentTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchReports = useCallback(async () => {
    try {
      setLoading(true);

      const [statsData, taskData, projectData, activityData, recentTaskData] =
        await Promise.all([
          getDashboardStats(),
          getTaskReport(),
          getProjectReport(),
          getRecentActivity(),
          getRecentTasks(),
        ]);

      setStats(statsData);
      setTaskReport(taskData);
      setProjectReport(projectData);
      setActivities(activityData);
      setRecentTasks(recentTaskData);
    } catch (error) {
      console.error("Failed to load reports:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  return {
    loading,
    stats,
    taskReport,
    projectReport,
    activities,
    recentTasks,
    fetchReports,
  };
};
