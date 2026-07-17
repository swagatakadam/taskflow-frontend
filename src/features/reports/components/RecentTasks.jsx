const RecentTasks = ({ recentTasks }) => {
  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
      }}
    >
      <h2
        style={{
          marginBottom: "20px",
        }}
      >
        Recent Tasks
      </h2>

      {recentTasks.length === 0 ? (
        <p>No Tasks Found</p>
      ) : (
        recentTasks.map((task) => (
          <div
            key={task._id}
            style={{
              padding: "12px 0",
              borderBottom: "1px solid #eee",
            }}
          >
            <h4>{task.title}</h4>

            <small>
              Status :<strong> {task.status}</strong>
            </small>
          </div>
        ))
      )}
    </div>
  );
};

export default RecentTasks;
