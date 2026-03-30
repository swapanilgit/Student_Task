import { useState } from 'react'
import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [editIndex, setEditIndex] = useState(null)

  const handleAddOrUpdate = () => {
    if (title.trim() === '') {
      return
    }

    if (editIndex !== null) {
      const updatedTasks = [...tasks]
      updatedTasks[editIndex] = title
      setTasks(updatedTasks)
      setEditIndex(null)
    } else {
      setTasks([...tasks, title])
    }

    setTitle('')
  }

  const handleEdit = (index) => {
    setEditIndex(index)
    setTitle(tasks[index])
  }

  const handleDelete = (index) => {
    const updatedTasks = tasks.filter((_, taskIndex) => taskIndex !== index)
    setTasks(updatedTasks)
  }

  return (
    <>
      <h1>Student Task</h1>

      <TaskInput
        title={title}
        setTitle={setTitle}
        onSubmit={handleAddOrUpdate}
        isEditing={editIndex !== null}
      />

      <TaskList tasks={tasks} onEdit={handleEdit} onDelete={handleDelete} />
    </>
  )
}

export default App
