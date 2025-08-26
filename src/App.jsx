import React from "react";
import { useState } from "react";


function App() {
  const [tasks,setTask] = useState([]);
  const [input,setInput] = useState("");

  const addTask = () => {
    setTask([...tasks, {text:input, id:Date.now()}]);
  }

  const deleteTask = (id) => {
  setTask(tasks.filter(task => task.id !== id));
};

  return (
    <>
    <h2>Task manager</h2>
    <input type="text" onChange={(e)=>setInput(e.target.value)}/>
    <button onClick={addTask}>Add Task</button>
    <ul>
      {tasks.map((task)=>(
        <li key={task.id}>
          <span>{task.text}</span>
          <button onClick={()=>{deleteTask(task.id)}}>Delete</button>
        </li>
      ))}
    </ul> 
    </>
  )
}
export default App;