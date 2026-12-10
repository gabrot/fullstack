import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import store from './store';
import App from './App';
import blogService from './services/blogs';

vi.mock('./services/blogs');

test('login form is shown when no user', async () => {
  blogService.getAll.mockResolvedValue([]);
  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/login']}>
        <App />
      </MemoryRouter>
    </Provider>
  );

  expect(await screen.findByText('Log in to application')).toBeVisible();
});
