import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import BlogView from './BlogView';

const blog = {
  id: '1',
  title: 'Test blog',
  url: 'https://example.org',
  likes: 2,
  user: { username: 'root' },
};

test.each([
  [null, []],
  [{ username: 'reader' }, ['like']],
  [{ username: 'root' }, ['like', 'remove']],
])('shows the right actions for %j', (user, buttons) => {
  render(
    <MemoryRouter initialEntries={['/blogs/1']}>
      <Routes>
        <Route path="/blogs/:id" element={<BlogView blogs={[blog]} user={user} />} />
      </Routes>
    </MemoryRouter>
  );
  expect(screen.getByText('Test blog')).toBeVisible();
  expect(screen.getByText(blog.url)).toBeVisible();
  expect(screen.getByText('likes 2')).toBeVisible();
  expect(screen.queryAllByRole('button').map((button) => button.textContent)).toEqual(buttons);
});
