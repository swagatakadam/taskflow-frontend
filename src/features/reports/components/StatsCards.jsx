const StatsCards = ({ stats }) => {
  const cards = [
    {
      title: "Total Projects",
      value: stats.totalProjects ?? 0,
      color: "#3b82f6",
    },
    {
      title: "Total Tasks",
      value: stats.totalTasks ?? 0,
      color: "#8b5cf6",
    },
    {
      title: "Completed Tasks",
      value: stats.completedTasks ?? 0,
      color: "#22c55e",
    },
    {
      title: "Pending Tasks",
      value: stats.pendingTasks ?? 0,
      color: "#ef4444",
    },
    {
      title: "Team Members",
      value: stats.teamMembers ?? 0,
      color: "#f59e0b",
    },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px,1fr))",
        gap: "20px",
        marginBottom: "30px",
      }}
    >
      {cards.map((card) => (
        <div
          key={card.title}
          style={{
            background: card.color,
            color: "#fff",
            borderRadius: "10px",
            padding: "25px",
          }}
        >
          <h4>{card.title}</h4>

          <h1
            style={{
              marginTop: "15px",
            }}
          >
            {card.value}
          </h1>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
