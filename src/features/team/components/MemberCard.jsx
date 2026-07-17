const roleColors = {
  Admin: "#ef4444",
  Manager: "#f59e0b",
  Member: "#22c55e",
};

const MemberCard = ({ member, onEdit, onDelete }) => {
  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid #e5e7eb",
        borderRadius: "10px",
        padding: "20px",
        marginBottom: "20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "center",
        }}
      >
        <img
          src={
            member.avatar ||
            "https://ui-avatars.com/api/?name=" +
              encodeURIComponent(member.name)
          }
          alt={member.name}
          width="70"
          height="70"
          style={{
            borderRadius: "50%",
          }}
        />

        <div>
          <h3>{member.name}</h3>

          <p>{member.email}</p>

          <p>{member.department}</p>

          <span
            style={{
              background: roleColors[member.role],
              color: "#fff",
              padding: "4px 12px",
              borderRadius: "20px",
              fontSize: "13px",
            }}
          >
            {member.role}
          </span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: "10px",
        }}
      >
        <button onClick={() => onEdit(member)}>Edit</button>

        <button onClick={() => onDelete(member._id)}>Delete</button>
      </div>
    </div>
  );
};

export default MemberCard;
