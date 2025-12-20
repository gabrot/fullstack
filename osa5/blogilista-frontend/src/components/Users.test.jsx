import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Users from './Users';
import usersService from '../services/users';

vi.mock('../services/users');

test('users are shown', async () => {
  usersService.getAll.mockResolvedValue([
    { id: '1', username: 'root', blogs: [{ id: 'b1', title: 'a' }] },
    { id: '2', username: 'user', blogs: [] },
  ]);

  render(
    <MemoryRouter>
      <Users />
    </MemoryRouter>
  );

  await waitFor(() => expect(screen.getByText('Users')).toBeDefined());
  expect(screen.getByText('root')).toBeDefined();
  expect(screen.getByText('user')).toBeDefined();
});
