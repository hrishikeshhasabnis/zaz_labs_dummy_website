import { useState } from 'react'
import './App.css'

// Header Component
function Header() {
  return (
    <header className="header">
      <div className="container">
        <h1>React Demo App</h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  )
}

// Hero Section Component
function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <h2>Welcome to React Demo</h2>
        <p>A simple, clean React application template</p>
        <button className="btn btn-primary">Get Started</button>
      </div>
    </section>
  )
}

// Counter Component
function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div className="card">
      <h3>Interactive Counter</h3>
      <div className="counter-display">
        <span className="count">{count}</span>
      </div>
      <div className="button-group">
        <button onClick={() => setCount(count - 1)} className="btn btn-secondary">
          -
        </button>
        <button onClick={() => setCount(0)} className="btn btn-outline">
          Reset
        </button>
        <button onClick={() => setCount(count + 1)} className="btn btn-secondary">
          +
        </button>
      </div>
    </div>
  )
}

// Todo List Component
function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build an app', completed: false },
    { id: 3, text: 'Deploy to production', completed: false }
  ])
  const [newTodo, setNewTodo] = useState('')

  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([...todos, { id: Date.now(), text: newTodo, completed: false }])
      setNewTodo('')
    }
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  return (
    <div className="card">
      <h3>Todo List</h3>
      <div className="todo-input">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add a new todo..."
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
        />
        <button onClick={addTodo} className="btn btn-primary">Add</button>
      </div>
      <ul className="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <span onClick={() => toggleTodo(todo.id)} className="todo-text">
              {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)} className="btn btn-danger">
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

// Feature Cards Component
function FeatureCards() {
  const features = [
    {
      title: "Fast Development",
      description: "Built with Vite for lightning-fast development experience",
      icon: "⚡"
    },
    {
      title: "Modern React",
      description: "Uses the latest React features and best practices",
      icon: "⚛️"
    },
    {
      title: "Responsive Design",
      description: "Mobile-first design that works on all devices",
      icon: "📱"
    }
  ]

  return (
    <section className="features">
      <div className="container">
        <h2>Features</h2>
        <div className="feature-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Footer Component
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; 2024 React Demo App. Built with ❤️ using React + Vite.</p>
      </div>
    </footer>
  )
}

// Main App Component
function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <div className="container">
          <div className="demo-section">
            <Counter />
            <TodoList />
          </div>
        </div>
        <FeatureCards />
      </main>
      <Footer />
    </div>
  )
}

export default App