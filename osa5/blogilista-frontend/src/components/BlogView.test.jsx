import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import BlogView from './BlogView';
import blogService from '../services/blogs';

vi.mock('../services/blogs');

const blog = { id: '1', title: 'test blog', url: 'http://', likes: 2, user: { username: 'root' } };

test('blog view shows blog details', async () => {
  blogService.getAll.mockResolvedValue([blog]);
  render(
    <MemoryRouter initialEntries={['/blogs/1']}>
      <Routes>
        <Route
          path="/blogs/:id"
          element={<BlogView onLike={() => {}} onDelete={() => {}} user={{ username: 'root' }} />}
        />
      </Routes>
    </MemoryRouter>
  );

  await waitFor(() => expect(screen.getByText(/test blog/i)).toBeDefined());
  expect(screen.getByText(/likes 2/i)).toBeDefined();
});
