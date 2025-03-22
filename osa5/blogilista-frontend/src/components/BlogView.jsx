import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import blogService from '../services/blogs';

const BlogView = ({ onLike, onDelete, user }) => {
  const [blog, setBlog] = useState(null);
  const [comment, setComment] = useState('');
  const id = useParams().id;

  useEffect(() => {
    const fetch = async () => {
      const blogs = await blogService.getAll();
      setBlog(blogs.find((b) => b.id === id));
    };
    fetch();
  }, [id]);

  if (!blog) return <div>blog not found</div>;

  const handleComment = async (e) => {
    e.preventDefault();
    const updated = await blogService.addComment(blog.id, comment);
    setBlog(updated);
    setComment('');
  };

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
      <h3>comments</h3>
      <form onSubmit={handleComment}>
        <input
          value={comment}
          onChange={({ target }) => setComment(target.value)}
          placeholder="write a comment..."
        />
        <button type="submit">add comment</button>
      </form>
      <ul>
        {(blog.comments || []).map((c, i) => (
          <li key={i}>{c}</li>
        ))}
      </ul>
    </div>
  );
};

export default BlogView;
