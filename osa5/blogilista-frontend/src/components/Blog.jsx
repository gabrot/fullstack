import { useState } from 'react';
import { Link } from 'react-router-dom';

const Blog = ({ blog, onLike, onDelete, user, expanded = false }) => {
  const [visible, setVisible] = useState(false);
  return (
    <article>
      {expanded ? (
        <h1>
          {blog.title} {blog.author}
        </h1>
      ) : (
        <header>
          <Link to={'/blogs/' + blog.id}>
            {blog.title} {blog.author}
          </Link>
          <button aria-expanded={visible} onClick={() => setVisible(!visible)}>
            {visible ? 'hide' : 'view'}
          </button>
        </header>
      )}
      {(expanded || visible) && (
        <div>
          <p>{blog.url}</p>
          <p>Added by {blog.user && <span>{blog.user.name || blog.user.username}</span>}</p>
          <footer>
            <span>likes {blog.likes}</span>
            {user && <button onClick={() => onLike(blog)}>like</button>}
            {user && user.username === blog.user?.username && (
              <button className="remove" onClick={() => onDelete(blog)}>
                remove
              </button>
            )}
          </footer>
        </div>
      )}
    </article>
  );
};

export default Blog;
