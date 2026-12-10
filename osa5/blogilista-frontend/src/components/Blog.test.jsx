import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Blog from './Blog';

test('renders title and author but not url or likes by default', () => {
  const blog = {
    title: 'Test Title',
    author: 'Author Name',
    url: 'http://test.url',
    likes: 5,
    user: { username: 'mluukkai', name: 'Matti Luukkainen' },
  };

  render(
    <MemoryRouter>
      <Blog blog={blog} />
    </MemoryRouter>
  );

  expect(screen.getByText('Test Title Author Name')).toBeDefined();
  expect(screen.queryByText('http://test.url')).toBeNull();
  expect(screen.queryByText('likes 5')).toBeNull();
});

test('url and likes are shown when view button is clicked', async () => {
  const blog = {
    title: 'Test Title',
    author: 'Author Name',
    url: 'http://test.url',
    likes: 5,
    user: { username: 'mluukkai', name: 'Matti Luukkainen' },
  };

  render(
    <MemoryRouter>
      <Blog blog={blog} />
    </MemoryRouter>
  );
  const user = userEvent.setup();
  const button = screen.getByText('view');
  await user.click(button);

  expect(screen.getByText('http://test.url')).toBeDefined();
  expect(screen.getByText('likes 5')).toBeDefined();
  expect(screen.getByText('Matti Luukkainen')).toBeDefined();
});

test('clicking like twice calls event handler twice', async () => {
  const blog = {
    id: '123',
    title: 'Test Title',
    author: 'Author Name',
    url: 'http://test.url',
    likes: 5,
    user: { username: 'mluukkai', name: 'Matti Luukkainen' },
  };

  const mockHandler = vi.fn();

  render(
    <MemoryRouter>
      <Blog blog={blog} user={{ username: 'reader' }} onLike={mockHandler} />
    </MemoryRouter>
  );

  const user = userEvent.setup();
  await user.click(screen.getByText('view'));
  const likeButton = screen.getByText('like');
  await user.click(likeButton);
  await user.click(likeButton);

  expect(mockHandler.mock.calls).toHaveLength(2);
});
