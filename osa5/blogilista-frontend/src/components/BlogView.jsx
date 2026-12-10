import { useParams } from 'react-router-dom';
import Blog from './Blog';

const BlogView = ({ blogs, ...actions }) => {
  const { id } = useParams();
  const blog = blogs.find((item) => item.id === id);
  if (!blog) return <p>Blog not found</p>;
  return <Blog blog={blog} expanded {...actions} />;
};

export default BlogView;
