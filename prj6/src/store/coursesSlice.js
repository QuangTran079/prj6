import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  status: "idle",
  error: null,
};
const VITE_API_BASE_URL = "https://course365-api.onschoolbootcamp.edu.vn";

export const fetchCourses = createAsyncThunk(
  "courses/fetchCourses",
  async () => {
    const baseUrl = VITE_API_BASE_URL.replace(/\/+$/, "");

    const response = await fetch(`${baseUrl}/courses`);

    if (!response.ok) {
      throw new Error(`Không thể tải khóa học. Mã lỗi: ${response.status}`);
    }

    const result = await response.json();

    const courses = [
      result,
      result?.data,
      result?.courses,
      result?.data?.courses,
      result?.content,
    ].find(Array.isArray);

    if (!courses) {
      throw new Error("Dữ liệu API không chứa danh sách khóa học hợp lệ.");
    }

    return courses;
  },
  {
    condition: (_, { getState }) => {
      const { status } = getState().courses;
      return status === "idle" || status === "failed";
    },
  },
);

const coursesSlice = createSlice({
  name: "courses",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourses.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
        state.error = null;
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Đã xảy ra lỗi khi tải khóa học.";
      });
  },
});

export default coursesSlice.reducer;
