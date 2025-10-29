import React from "react";
import "./App.css";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import TaskContextProvider from "./context/TaskContext";
const App = () => {
  return (
    <TaskContextProvider>
      <h1>Prague itinerary</h1>
      <AddTask />
      <TaskList />
    </TaskContextProvider>
  );
};

export default App;
