import { useState } from 'react';

const BlogForm = ({ createBlog }) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [url, setUrl] = useState('');

  const addBlog = (event) => {
    event.preventDefault();
    createBlog({ title, author, url });
  };

  return (
    <div>
      <h2>Create a new blog</h2>
      <form onSubmit={addBlog}>
        <label>
          title
          <input
            value={title}
            onChange={({ target }) => setTitle(target.value)}
            required
            placeholder="title"
          />
        </label>
        <label>
          author
          <input
            value={author}
            onChange={({ target }) => setAuthor(target.value)}
            placeholder="author"
          />
        </label>
        <label>
          url
          <input
            value={url}
            onChange={({ target }) => setUrl(target.value)}
            required
            placeholder="url"
          />
        </label>
        <button type="submit">create</button>
      </form>
    </div>
  );
};

export default BlogForm;
