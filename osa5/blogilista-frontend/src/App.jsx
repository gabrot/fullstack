import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux'
import Blog from './components/Blog';
import BlogForm from './components/BlogForm';
import BlogView from './components/BlogView';
import Users from './components/Users';
import User from './components/User';
import Notification from './components/Notification';
import Togglable from './components/Togglable';
import blogService from './services/blogs';
import usersService from './services/users';
import loginService from './services/login';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { fetchBlogs, createBlog, updateBlog, removeBlog } from './slices/blogsSlice'
import { showNotification } from './slices/notificationSlice'
import { setUser, initUserFromStorage, logout } from './slices/userSlice'

const App = () => {
  const dispatch = useDispatch()
  const blogs = useSelector((state) => state.blogs)
  const user = useSelector((state) => state.user)
  const message = useSelector((state) => state.notification)

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const blogFormRef = useRef();

  useEffect(() => {
    dispatch(fetchBlogs())
    dispatch(initUserFromStorage())
  }, [dispatch])

  const handleLogin = async (event) => {
    event.preventDefault();
    try {
      const user = await loginService.login({ username, password });
      window.localStorage.setItem('loggedBlogAppUser', JSON.stringify(user));
      dispatch(setUser(user));
      blogService.setToken(user.token);
      setUsername('');
      setPassword('');
    } catch {
      dispatch(showNotification('wrong credentials'))
    }
  };

  const handleLogout = () => {
    dispatch(logout())
  };

  const addBlog = async (blogObject) => {
    try {
      blogFormRef.current.toggleVisibility();
      const result = await dispatch(createBlog(blogObject)).unwrap();
      dispatch(showNotification(`a new blog ${result.title} by ${result.author} added`))
    } catch {
      dispatch(showNotification('error creating blog'))
    }
  };

  const likeBlog = async (blog) => {
    try {
      const updated = { ...blog, likes: (blog.likes || 0) + 1, user: blog.user?.id || blog.user };
      const result = await dispatch(updateBlog({ id: blog.id, updated })).unwrap();
      // no-op since state is updated by slice
    } catch {
      dispatch(showNotification('error updating blog'))
    }
  };

  const deleteBlog = async (blog) => {
    if (window.confirm(`Remove blog ${blog.title} by ${blog.author}?`)) {
      await dispatch(removeBlog(blog.id))
    }
  };

  const sortedBlogs = [...blogs].sort((a, b) => (b.likes || 0) - (a.likes || 0));

  if (user === null) {
    return (
      <div>
        <h2>Log in to application</h2>
        <Notification message={message} />
        <form onSubmit={handleLogin}>
          <div>
            <label>
              username
              <input
                type="text"
                value={username}
                onChange={({ target }) => setUsername(target.value)}
              />
            </label>
          </div>
          <div>
            <label>
              password
              <input
                type="password"
                value={password}
                onChange={({ target }) => setPassword(target.value)}
              />
            </label>
          </div>
          <button type="submit">login</button>
        </form>
      </div>
    );
  }

  return (
    <Router>
      <div>
        <h1> Anecdotes </h1>
        <div>
          <Link to="/">home</Link> | <Link to="/blogs">blogs</Link> | <Link to="/users">users</Link>
        </div>

        <Notification message={message} />
        <p>
          {user.name} logged in <button onClick={handleLogout}>logout</button>
        </p>

        <Routes>
          <Route
            path="/"
            element={
              <div>
                <Togglable buttonLabel="create new blog" ref={blogFormRef}>
                  <BlogForm createBlog={addBlog} />
                </Togglable>

                {sortedBlogs.map((blog) => (
                  <Blog
                    key={blog.id}
                    blog={blog}
                    onLike={likeBlog}
                    onDelete={deleteBlog}
                    user={user}
                  />
                ))}
              </div>
            }
          />

          <Route
            path="/blogs"
            element={
              <div>
                {sortedBlogs.map((blog) => (
                  <Blog
                    key={blog.id}
                    blog={blog}
                    onLike={likeBlog}
                    onDelete={deleteBlog}
                    user={user}
                  />
                ))}
              </div>
            }
          />

          <Route
            path="/blogs/:id"
            element={<BlogView onLike={likeBlog} onDelete={deleteBlog} user={user} />}
          />

          <Route path="/users" element={<Users />} />
          <Route path="/users/:id" element={<User />} />
        </Routes>

        {/* Dev helper: Send a test error to Sentry */}
        {import.meta.env.DEV &&
          // lazy-load so tests don't need Sentry present
          (function LazySentry() {
            const SentryTestButton = require('./components/SentryTestButton').default;
            return <SentryTestButton />;
          })()}
      </div>
    </Router>
  );
};

export default App;
