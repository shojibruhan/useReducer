import React, { useContext, useState } from "react";
import { TaskDispatchContext } from "../context/TaskContext";

const Task = ({ task }) => {
  const [isEditing, setIsEditting] = useState(false);
  const dispatch = useContext(TaskDispatchContext);

  let taskContent;
  if (isEditing) {
    taskContent = (
      <>
        <input
          value={task.text}
          onChange={(e) =>
            dispatch({
              type: "changed",
              task: {
                ...task,
                text: e.target.value,
              },
            })
          }
        />

        <button onClick={() => setIsEditting(false)}>Save</button>
      </>
    );
  } else {
    taskContent = (
      <>
        {task.text}
        <button onClick={() => setIsEditting(true)}>Edit</button>
      </>
    );
  }
  return (
    <li>
      <label htmlFor="">
        <input
          type="checkbox"
          checked={task.done}
          onChange={(e) =>
            dispatch({
              type: "changed",
              task: {
                ...task,
                done: e.target.checked,
              },
            })
          }
        />
        {taskContent}
        <button
          onClick={() => {
            dispatch({
              type: "deleted",
              id: task.id,
            });
          }}
        >
          Delete
        </button>
      </label>
    </li>
  );
};

export default Task;
