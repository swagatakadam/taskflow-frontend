import dayjs from "dayjs";

const ActivityTimeline = ({ activities }) => {
  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "30px",
      }}
    >
      <h2
        style={{
          marginBottom: "20px",
        }}
      >
        Recent Activity
      </h2>

      {activities.length === 0 ? (
        <p>No Recent Activity</p>
      ) : (
        activities.map((activity) => (
          <div
            key={activity._id}
            style={{
              borderLeft: "4px solid #3b82f6",
              paddingLeft: "15px",
              marginBottom: "20px",
            }}
          >
            <h4>{activity.message}</h4>

            <small>
              {dayjs(activity.createdAt).format("DD MMM YYYY hh:mm A")}
            </small>
          </div>
        ))
      )}
    </div>
  );
};

export default ActivityTimeline;
