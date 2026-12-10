import { createSlice } from '@reduxjs/toolkit';

let timeoutId = null;

const notificationSlice = createSlice({
  name: 'notification',
  initialState: null,
  reducers: {
    setNotification(state, action) {
      return action.payload;
    },
    clearNotification() {
      return null;
    },
  },
});

const { setNotification, clearNotification } = notificationSlice.actions;

export function showNotification(text, error = false) {
  return (dispatch) => {
    dispatch(setNotification({ text, error }));
    if (timeoutId) clearTimeout(timeoutId);
    timeoutId = setTimeout(() => dispatch(clearNotification()), 5000);
  };
}

export default notificationSlice.reducer;
