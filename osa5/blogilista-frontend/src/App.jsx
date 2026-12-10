import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import Blog from './components/Blog';
import BlogForm from './components/BlogForm';
import BlogView from './components/BlogView';
import Users from './components/Users';
import User from './components/User';
import Notification from './components/Notification';
import blogService from './services/blogs';
import loginService from './services/login';
import { fetchBlogs, createBlog, updateBlog, removeBlog } from './slices/blogsSlice';
import { showNotification } from './slices/notificationSlice';
import { setUser, logout } from './slices/userSlice';

const LoginForm = ({ login }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        login({ username, password });
      }}
    >
      <h2>Log in to application</h2>
      <label>
        username
        <input
          required
          autoComplete="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
        />
      </label>
      <label>
        password
        <input
          required
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </label>
      <button type="submit">login</button>
    </form>
  );
};

const App = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const blogs = useSelector((state) => state.blogs);
  const user = useSelector((state) => state.user);
  const message = useSelector((state) => state.notification);

  useEffect(() => {
    dispatch(fetchBlogs())
      .unwrap()
      .catch(() => dispatch(showNotification('Could not load blogs', true)));
  }, [dispatch]);

  const handleLogin = async (credentials) => {
    try {
      const account = await loginService.login(credentials);
      window.localStorage.setItem('loggedBlogAppUser', JSON.stringify(account));
      dispatch(setUser(account));
      blogService.setToken(account.token);
      dispatch(showNotification('Welcome, ' + account.name));
      navigate('/');
    } catch {
      dispatch(showNotification('wrong credentials', true));
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    dispatch(showNotification('Logged out'));
    navigate('/');
  };

  const addBlog = async (blog) => {
    try {
      const result = await dispatch(createBlog(blog)).unwrap();
      dispatch(showNotification('Added ' + result.title));
      navigate('/');
    } catch {
      dispatch(showNotification('Could not create blog', true));
    }
  };

  const likeBlog = async (blog) => {
    try {
      await dispatch(updateBlog({ id: blog.id, updated: { likes: blog.likes + 1 } })).unwrap();
    } catch {
      dispatch(showNotification('Could not update blog', true));
    }
  };

  const deleteBlog = async (blog) => {
    if (!window.confirm('Remove blog ' + blog.title + ' by ' + blog.author + '?')) return;
    try {
      await dispatch(removeBlog(blog.id)).unwrap();
      dispatch(showNotification('Removed ' + blog.title));
      navigate('/');
    } catch {
      dispatch(showNotification('Could not remove blog', true));
    }
  };

  const actions = { onLike: likeBlog, onDelete: deleteBlog, user };
  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes);
  return (
    <main>
      <nav>
        <Link to="/">Blogs</Link>
        {user ? (
          <>
            <Link to="/create">New blog</Link>
            <Link to="/users">Users</Link>
            <span>{user.name} logged in</span>
            <button onClick={handleLogout}>logout</button>
          </>
        ) : (
          <Link to="/login">Log in</Link>
        )}
      </nav>
      <Notification message={message} />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <h1>Reading list</h1>
              {sortedBlogs.map((blog) => (
                <Blog key={blog.id} blog={blog} {...actions} />
              ))}
            </>
          }
        />
        <Route path="/blogs" element={<Navigate to="/" replace />} />
        <Route
          path="/login"
          element={user ? <Navigate to="/" replace /> : <LoginForm login={handleLogin} />}
        />
        <Route
          path="/create"
          element={user ? <BlogForm createBlog={addBlog} /> : <Navigate to="/login" replace />}
        />
        <Route path="/blogs/:id" element={<BlogView blogs={blogs} {...actions} />} />
        <Route path="/users" element={<Users />} />
        <Route path="/users/:id" element={<User />} />
      </Routes>
    </main>
  );
};

export default App;
