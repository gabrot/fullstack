import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import blogService from '../services/blogs';

export const fetchBlogs = createAsyncThunk('blogs/fetchAll', async () => {
  const response = await blogService.getAll();
  return response;
});

export const createBlog = createAsyncThunk('blogs/create', async (blog) => {
  const response = await blogService.create(blog);
  return response;
});

export const updateBlog = createAsyncThunk('blogs/update', async ({ id, updated }) => {
  const response = await blogService.update(id, updated);
  return response;
});

export const removeBlog = createAsyncThunk('blogs/remove', async (id) => {
  await blogService.remove(id);
  return id;
});

const blogsSlice = createSlice({
  name: 'blogs',
  initialState: [],
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBlogs.fulfilled, (state, action) => action.payload)
      .addCase(createBlog.fulfilled, (state, action) => state.concat(action.payload))
      .addCase(updateBlog.fulfilled, (state, action) =>
        state.map((b) => (b.id === action.payload.id ? action.payload : b))
      )
      .addCase(removeBlog.fulfilled, (state, action) =>
        state.filter((b) => b.id !== action.payload)
      );
  },
});

export default blogsSlice.reducer;
