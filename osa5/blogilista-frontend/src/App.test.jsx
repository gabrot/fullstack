import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux'
import store from './store'
import App from './App';
import blogService from './services/blogs';

vi.mock('./services/blogs');

test('login form is shown when no user', async () => {
  blogService.getAll.mockResolvedValue([]);
  render(
    <Provider store={store}>
      <App />
    </Provider>
  );

  expect(screen.getByText('Log in to application')).toBeDefined();
});
