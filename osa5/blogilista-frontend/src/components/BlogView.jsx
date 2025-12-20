import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import blogService from '../services/blogs';

const BlogView = ({ onLike, onDelete, user }) => {
  const [blog, setBlog] = useState(null);
  const id = useParams().id;

  useEffect(() => {
    const fetch = async () => {
      const blogs = await blogService.getAll();
      setBlog(blogs.find((b) => b.id === id));
    };
    fetch();
  }, [id]);

  if (!blog) return <div>blog not found</div>;

  return (
    <div>
      <h2>{blog.title}</h2>
      <div>{blog.url}</div>
      <div>
        likes {blog.likes} <button onClick={() => onLike(blog)}>like</button>
      </div>
      <div>{blog.user && (blog.user.name || blog.user.username)}</div>
      {user && blog.user && user.username === blog.user.username && (
        <button onClick={() => onDelete(blog)}>remove</button>
      )}
    </div>
  );
};

export default BlogView;
