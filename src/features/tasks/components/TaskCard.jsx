import dayjs from "dayjs";

const priorityColors = {
  low: "#22c55e",
  medium: "#f59e0b",
  high: "#ef4444",
};

const TaskCard = ({ task, onEdit, onDelete }) => {
  return (
    <div
      style={{
        background: "#ffffff",
        border: "1px solid #e5e7eb",
        borderRadius: "10px",
        padding: "15px",
        marginBottom: "15px",
        cursor: "pointer",
      }}
    >
      <h3>{task.title}</h3>

      <p>{task.description}</p>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "12px",
        }}
      >
        <span
          style={{
            color: "#fff",
            background: priorityColors[task.priority],
            padding: "4px 10px",
            borderRadius: "20px",
            fontSize: "12px",
          }}
        >
          {task.priority.toUpperCase()}
        </span>

        <span>{dayjs(task.dueDate).format("DD MMM YYYY")}</span>
      </div>

      <div
        style={{
          marginTop: "10px",
          fontSize: "14px",
        }}
      >
        Assigned To:
        <strong> {task.assignedTo}</strong>
      </div>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginTop: "15px",
        }}
      >
        <button onClick={() => onEdit(task)}>Edit</button>

        <button onClick={() => onDelete(task._id)}>Delete</button>
      </div>
    </div>
  );
};

export default TaskCard;
