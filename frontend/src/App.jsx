import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const API_BASE_URL = 'http://localhost:8000/api'

function App() {
  const [tasks, setTasks] = useState([])
  const [stats, setStats] = useState({})
  const [loading, setLoading] = useState(true)
  const [editingTask, setEditingTask] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    status: 'pending',
    due_date: ''
  })

  useEffect(() => {
    fetchTasks()
    fetchStats()
  }, [])

  const fetchTasks = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/tasks/`)
      setTasks(response.data.results || response.data)
    } catch (error) {
      console.error('Error fetching tasks:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/tasks/stats/`)
      setStats(response.data)
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingTask) {
        await axios.put(`${API_BASE_URL}/tasks/${editingTask.id}/`, formData)
      } else {
        await axios.post(`${API_BASE_URL}/tasks/`, formData)
      }
      setFormData({
        title: '',
        description: '',
        priority: 'medium',
        status: 'pending',
        due_date: ''
      })
      setEditingTask(null)
      fetchTasks()
      fetchStats()
    } catch (error) {
      console.error('Error saving task:', error)
    }
  }

  const handleEdit = (task) => {
    setEditingTask(task)
    setFormData({
      title: task.title,
      description: task.description,
      priority: task.priority,
      status: task.status,
      due_date: task.due_date ? task.due_date.slice(0, 16) : ''
    })
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await axios.delete(`${API_BASE_URL}/tasks/${id}/`)
        fetchTasks()
        fetchStats()
      } catch (error) {
        console.error('Error deleting task:', error)
      }
    }
  }

  const handleCancel = () => {
    setEditingTask(null)
    setFormData({
      title: '',
      description: '',
      priority: 'medium',
      status: 'pending',
      due_date: ''
    })
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'red'
      case 'medium': return 'orange'
      case 'low': return 'green'
      default: return 'gray'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'green'
      case 'in_progress': return 'blue'
      case 'cancelled': return 'red'
      default: return 'gray'
    }
  }

  if (loading) {
    return <div className="loading">Loading...</div>
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Task Manager</h1>
        <div className="stats">
          <div className="stat">
            <span className="stat-number">{stats.total_tasks || 0}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat">
            <span className="stat-number">{stats.pending_tasks || 0}</span>
            <span className="stat-label">Pending</span>
          </div>
          <div className="stat">
            <span className="stat-number">{stats.in_progress_tasks || 0}</span>
            <span className="stat-label">In Progress</span>
          </div>
          <div className="stat">
            <span className="stat-number">{stats.completed_tasks || 0}</span>
            <span className="stat-label">Completed</span>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="form-section">
          <h2>{editingTask ? 'Edit Task' : 'Add New Task'}</h2>
          <form onSubmit={handleSubmit} className="task-form">
            <div className="form-group">
              <label htmlFor="title">Title:</label>
              <input
                type="text"
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="description">Description:</label>
              <textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                rows="3"
              />
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="priority">Priority:</label>
                <select
                  id="priority"
                  value={formData.priority}
                  onChange={(e) => setFormData({...formData, priority: e.target.value})}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="status">Status:</label>
                <select
                  id="status"
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                >
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="due_date">Due Date:</label>
                <input
                  type="datetime-local"
                  id="due_date"
                  value={formData.due_date}
                  onChange={(e) => setFormData({...formData, due_date: e.target.value})}
                />
              </div>
            </div>
            
            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {editingTask ? 'Update Task' : 'Add Task'}
              </button>
              {editingTask && (
                <button type="button" onClick={handleCancel} className="btn btn-secondary">
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="tasks-section">
          <h2>Tasks ({tasks.length})</h2>
          <div className="tasks-grid">
            {tasks.map((task) => (
              <div key={task.id} className="task-card">
                <div className="task-header">
                  <h3 className="task-title">{task.title}</h3>
                  <div className="task-badges">
                    <span 
                      className="badge priority" 
                      style={{backgroundColor: getPriorityColor(task.priority)}}
                    >
                      {task.priority}
                    </span>
                    <span 
                      className="badge status" 
                      style={{backgroundColor: getStatusColor(task.status)}}
                    >
                      {task.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>
                
                {task.description && (
                  <p className="task-description">{task.description}</p>
                )}
                
                <div className="task-meta">
                  {task.due_date && (
                    <p className="task-due-date">
                      Due: {new Date(task.due_date).toLocaleString()}
                    </p>
                  )}
                  <p className="task-created">
                    Created: {new Date(task.created_at).toLocaleDateString()}
                  </p>
                </div>
                
                <div className="task-actions">
                  <button 
                    onClick={() => handleEdit(task)} 
                    className="btn btn-small btn-edit"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(task.id)} 
                    className="btn btn-small btn-delete"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          {tasks.length === 0 && (
            <div className="no-tasks">
              <p>No tasks found. Create your first task above!</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
