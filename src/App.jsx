import React, { useState } from "react";
import "./App.css";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import { initialTasks } from "./data/tasks";
const App = () => {
  const [tasks, setTasks] = useState(initialTasks);

  return (
    <>
      <h1>Prague itinerary</h1>
      <AddTask />
      <TaskList tasks={tasks} />
    </>
  );
};

export default App;
