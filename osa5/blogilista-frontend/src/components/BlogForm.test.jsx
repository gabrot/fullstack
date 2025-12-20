import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BlogForm from './BlogForm';

test('<BlogForm /> calls onSubmit with the right details', async () => {
  const createBlog = vi.fn();
  render(<BlogForm createBlog={createBlog} />);

  const user = userEvent.setup();
  await user.type(screen.getByPlaceholderText('title'), 'Testing title');
  await user.type(screen.getByPlaceholderText('author'), 'Testing author');
  await user.type(screen.getByPlaceholderText('url'), 'http://test.url');

  await user.click(screen.getByText('create'));

  expect(createBlog.mock.calls).toHaveLength(1);
  expect(createBlog.mock.calls[0][0].title).toBe('Testing title');
  expect(createBlog.mock.calls[0][0].author).toBe('Testing author');
  expect(createBlog.mock.calls[0][0].url).toBe('http://test.url');
});
