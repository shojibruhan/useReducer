import React, { useContext, useState } from "react";
import { TaskContext, TaskDispatchContext } from "../context/TaskContext";
import { getNextId } from "../utils/getNextId";

const AddTask = () => {
  const [text, setText] = useState("");
  const dispatch = useContext(TaskDispatchContext);
  const tasks = useContext(TaskContext);
  return (
    <>
      <input
        placeholder="Add Task"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        onClick={() => {
          setText("");
          dispatch({
            type: "added",
            id: getNextId(tasks),
            text,
          });
        }}
      >
        + Add
      </button>
    </>
  );
};

export default AddTask;
