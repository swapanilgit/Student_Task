import { useState } from 'react'

function App() {
  const [task, setTask] = useState([]);
  const[title,setTitle] = useState("");
  const[edit,setEdit] = useState(null);

  return (
    <>
      <h1>Student Task Manager</h1>
      <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
      <button onClick={() => {
        if (edit !== null) {
          const updatedTasks = [...task];
          updatedTasks[edit] = title;
          setTask(updatedTasks);
          setEdit(null);
        } else {
          setTask([...task, title]);
        }
        setTitle("");
      }}>
        {edit !== null ? "Update Task" : "Add Task"}
      </button>
      <ul>
        {task.map((t, index) => (
          <li key={index}>
            {t}
            <button onClick={() => {
              setEdit(index);
              setTitle(t);
            }}>Edit</button>
            <button onClick={() => {
              const updatedTasks = task.filter((_, i) => i !== index);
              setTask(updatedTasks);
            }}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  )
}

export default App
