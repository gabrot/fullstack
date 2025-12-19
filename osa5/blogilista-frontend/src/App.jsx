import { useState, useEffect, useRef } from 'react'
import Blog from './components/Blog'
import BlogForm from './components/BlogForm'
import BlogView from './components/BlogView'
import Users from './components/Users'
import User from './components/User'
import Notification from './components/Notification'
import Togglable from './components/Togglable'
import blogService from './services/blogs'
import usersService from './services/users'
import loginService from './services/login'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [user, setUser] = useState(null)
  const [message, setMessage] = useState(null)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const blogFormRef = useRef()

  useEffect(() => {
    const fetch = async () => {
      const initial = await blogService.getAll()
      setBlogs(initial)
    }
    fetch()
  }, [])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogAppUser')
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      setUser(user)
      blogService.setToken(user.token)
    }
  }, [])

  const handleLogin = async (event) => {
    event.preventDefault()
    try {
      const user = await loginService.login({ username, password })
      window.localStorage.setItem('loggedBlogAppUser', JSON.stringify(user))
      blogService.setToken(user.token)
      setUser(user)
      setUsername('')
      setPassword('')
    } catch {
      setMessage('wrong credentials')
      setTimeout(() => setMessage(null), 5000)
    }
  }

  const handleLogout = () => {
    window.localStorage.removeItem('loggedBlogAppUser')
    setUser(null)
    blogService.setToken(null)
  }

  const addBlog = async (blogObject) => {
    try {
      blogFormRef.current.toggleVisibility()
      const created = await blogService.create(blogObject)
      setBlogs(blogs.concat(created))
      setMessage(`a new blog ${created.title} by ${created.author} added`)
      setTimeout(() => setMessage(null), 5000)
    } catch {
      setMessage('error creating blog')
      setTimeout(() => setMessage(null), 5000)
    }
  }

  const likeBlog = async (blog) => {
    const updated = { ...blog, likes: (blog.likes || 0) + 1, user: blog.user?.id || blog.user }
    const returned = await blogService.update(blog.id, updated)
    // if backend returns user as id instead of object, preserve original user object for UI
    if (returned.user && typeof returned.user === 'string') {
      returned.user = blog.user
    }
    setBlogs(blogs.map(b => b.id === blog.id ? returned : b))
  }

  const deleteBlog = async (blog) => {
    if (window.confirm(`Remove blog ${blog.title} by ${blog.author}?`)) {
      await blogService.remove(blog.id)
      setBlogs(blogs.filter(b => b.id !== blog.id))
    }
  }

  const sortedBlogs = [...blogs].sort((a, b) => (b.likes || 0) - (a.likes || 0))

  if (user === null) {
    return (
      <div>
        <h2>Log in to application</h2>
        <Notification message={message} />
        <form onSubmit={handleLogin}>
          <div>
            <label>username
              <input type="text" value={username} onChange={({ target }) => setUsername(target.value)} />
            </label>
          </div>
          <div>
            <label>password
              <input type="password" value={password} onChange={({ target }) => setPassword(target.value)} />
            </label>
          </div>
          <button type="submit">login</button>
        </form>
      </div>
    )
  }

  return (
    <Router>
      <div>
        <h1> Anecdotes </h1>
        <div>
          <Link to="/">home</Link> | <Link to="/blogs">blogs</Link> | <Link to="/users">users</Link>
        </div>

        <Notification message={message} />
        <p>{user.name} logged in <button onClick={handleLogout}>logout</button></p>

        <Routes>
          <Route path="/" element={(
            <div>
              <Togglable buttonLabel="create new blog" ref={blogFormRef}>
                <BlogForm createBlog={addBlog} />
              </Togglable>

              {sortedBlogs.map(blog => (
                <Blog key={blog.id} blog={blog} onLike={likeBlog} onDelete={deleteBlog} user={user} />
              ))}
            </div>
          )} />

          <Route path="/blogs" element={(
            <div>
              {sortedBlogs.map(blog => (
                <Blog key={blog.id} blog={blog} onLike={likeBlog} onDelete={deleteBlog} user={user} />
              ))}
            </div>
          )} />

          <Route path="/blogs/:id" element={<BlogView onLike={likeBlog} onDelete={deleteBlog} user={user} />} />

          <Route path="/users" element={<Users />} />
          <Route path="/users/:id" element={<User />} />
        </Routes>

        {/* Dev helper: Send a test error to Sentry */}
        {import.meta.env.DEV && (
          // lazy-load so tests don't need Sentry present
          (function LazySentry() {
            const SentryTestButton = require('./components/SentryTestButton').default
            return <SentryTestButton />
          })()
        )}
      </div>
    </Router>
  )
}

export default App
