import { createSlice } from '@reduxjs/toolkit';
import blogService from '../services/blogs';

const userSlice = createSlice({
  name: 'user',
  initialState: null,
  reducers: {
    setUser(state, action) {
      return action.payload;
    },
    clearUser() {
      return null;
    },
  },
});

export const { setUser } = userSlice.actions;

export const initUserFromStorage = () => (dispatch) => {
  let user;
  try {
    user = JSON.parse(window.localStorage.getItem('loggedBlogAppUser'));
  } catch {
    return;
  }
  if (!user?.token || !user.username) return;
  dispatch(setUser(user));
  blogService.setToken(user.token);
};

export const logout = () => (dispatch) => {
  window.localStorage.removeItem('loggedBlogAppUser');
  blogService.setToken(null);
  dispatch(userSlice.actions.clearUser());
};

export default userSlice.reducer;
