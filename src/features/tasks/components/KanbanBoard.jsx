import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

import TaskCard from "./TaskCard";

const columnTitles = {
  todo: "To Do",
  inprogress: "In Progress",
  done: "Done",
};

const KanbanBoard = ({
  columns,
  setColumns,
  onEdit,
  onDelete,
  onStatusChange,
}) => {
  const handleDragEnd = (result) => {
    const { source, destination } = result;

    if (!destination) return;

    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    const sourceColumn = [...columns[source.droppableId]];
    const destinationColumn = [...columns[destination.droppableId]];

    const [movedTask] = sourceColumn.splice(source.index, 1);

    movedTask.status = destination.droppableId;

    destinationColumn.splice(destination.index, 0, movedTask);

    const updatedColumns = {
      ...columns,
      [source.droppableId]: sourceColumn,
      [destination.droppableId]: destinationColumn,
    };

    setColumns(updatedColumns);

    if (onStatusChange) {
      onStatusChange(movedTask);
    }
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        {Object.keys(columns).map((columnId) => (
          <Droppable key={columnId} droppableId={columnId}>
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                style={{
                  background: "#f3f4f6",
                  borderRadius: "10px",
                  padding: "15px",
                  minHeight: "500px",
                }}
              >
                <h2
                  style={{
                    textAlign: "center",
                    marginBottom: "20px",
                  }}
                >
                  {columnTitles[columnId]}
                </h2>

                {columns[columnId].map((task, index) => (
                  <Draggable
                    key={task._id}
                    draggableId={task._id}
                    index={index}
                  >
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                      >
                        <TaskCard
                          task={task}
                          onEdit={onEdit}
                          onDelete={onDelete}
                        />
                      </div>
                    )}
                  </Draggable>
                ))}

                {provided.placeholder}
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
};

export default KanbanBoard;
