
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('taskflow-tasks')
    return savedTasks ? JSON.parse(savedTasks) : []
  })
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    localStorage.setItem('taskflow-tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = () => {
    if (!task.trim()) return

    const newTask = {
      id: Date.now(),
      text: task.trim(),
      completed: false
    }

    setTasks([...tasks, newTask])
    setTask('')
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(item =>
      item.id === id
        ? { ...item, completed: !item.completed }
        : item
    ))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(item => item.id !== id))
  }

  const filteredTasks = tasks.filter(item => {
    if (filter === 'Pending') return !item.completed
    if (filter === 'Completed') return item.completed
    return true
  })

  const completedCount = tasks.filter(item => item.completed).length

  return (
    <div className="app">
      <div className="container">

        <header>
          <h1>TaskFlow</h1>
          <p>Manage your tasks. Stay productive.</p>
        </header>

        <div className="stats">
          <div className="stat-card">
            <h2>{tasks.length}</h2>
            <p>Total Tasks</p>
          </div>

          <div className="stat-card">
            <h2>{completedCount}</h2>
            <p>Completed</p>
          </div>

          <div className="stat-card">
            <h2>{tasks.length - completedCount}</h2>
            <p>Pending</p>
          </div>
        </div>

        <div className="task-container">
          <input
            type="text"
            placeholder="What needs to be done?"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTask()}
          />

          <button onClick={addTask}>+ Add Task</button>
        </div>

        <div className="filters">
          {['All', 'Pending', 'Completed'].map(option => (
            <button
              key={option}
              className={filter === option ? 'active' : ''}
              onClick={() => setFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="task-list">
          {filteredTasks.length === 0 ? (
            <div className="empty">
              <h3>No tasks found!</h3>
              <p>Add a task to get started.</p>
            </div>
          ) : (
            filteredTasks.map(item => (
              <div className="task-item" key={item.id}>
                <div className="task-info">
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => toggleTask(item.id)}
                  />

                  <span className={item.completed ? 'completed' : ''}>
                    {item.text}
                  </span>
                </div>

                <button
                  className="delete-btn"
                  onClick={() => deleteTask(item.id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>

        <footer>
          <p>Made with React ❤️ | TaskFlow</p>
        </footer>

      </div>
    </div>
  )
}

export default App
