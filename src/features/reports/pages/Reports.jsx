import StatsCards from "../components/StatsCards";
import TaskChart from "../components/TaskChart";
import ProjectChart from "../components/ProjectChart";
import ActivityTimeline from "../components/ActivityTimeline";
import RecentTasks from "../components/RecentTasks";

import { useReports } from "../hooks/useReports";

const Reports = () => {
  const { loading, stats, taskReport, projectReport, activities, recentTasks } =
    useReports();

  if (loading) {
    return <h2>Loading Reports...</h2>;
  }

  return (
    <div
      style={{
        padding: "20px",
      }}
    >
      <h1
        style={{
          marginBottom: "30px",
        }}
      >
        Dashboard Reports
      </h1>

      <StatsCards stats={stats} />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(400px,1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <TaskChart taskReport={taskReport} />

        <ProjectChart projectReport={projectReport} />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(400px,1fr))",
          gap: "20px",
        }}
      >
        <ActivityTimeline activities={activities} />

        <RecentTasks recentTasks={recentTasks} />
      </div>
    </div>
  );
};

export default Reports;
