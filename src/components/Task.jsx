import React, { useState } from "react";

const Task = ({ task }) => {
  const [isEditing, setIsEditting] = useState(false);

  let taskContent;
  if (isEditing) {
    taskContent = (
      <>
        <input value={task.text} />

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
        <input type="checkbox" />
        {taskContent}
        <button>Delete</button>
      </label>
    </li>
  );
};

export default Task;
