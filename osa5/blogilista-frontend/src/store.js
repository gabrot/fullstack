import { configureStore } from '@reduxjs/toolkit'
import blogsReducer from './slices/blogsSlice'
import notificationReducer from './slices/notificationSlice'
import userReducer from './slices/userSlice'

const store = configureStore({
  reducer: {
    blogs: blogsReducer,
    notification: notificationReducer,
    user: userReducer,
  },
})

export default store
