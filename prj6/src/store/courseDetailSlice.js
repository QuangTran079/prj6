import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const API_BASE_URL = "https://course365-api.onschoolbootcamp.edu.vn";

const initialState = {
  currentCourse: null,
  lessons: [],

  statusDetail: "idle",
  statusLessons: "idle",

  errorDetail: null,
  errorLessons: null,

  courseIdDetail: null,
  courseIdLessons: null,

  requestIdDetail: null,
  requestIdLessons: null,
};

async function getJson(path, signal) {
  const response = await fetch(`${API_BASE_URL}${path}`, { signal });

  if (!response.ok) {
    throw new Error(`Không thể tải dữ liệu. Mã lỗi: ${response.status}`);
  }

  return response.json();
}

export const fetchCourseById = createAsyncThunk(
  "courseDetail/fetchCourseById",
  async (courseId, { signal }) => {
    const result = await getJson(
      `/courses/${encodeURIComponent(courseId)}`,
      signal
    );

    const course = [
      result?.data?.course,
      result?.course,
      result?.data,
      result,
    ].find(
      (item) =>
        item &&
        typeof item === "object" &&
        !Array.isArray(item) &&
        item.id != null
    );

    if (!course) {
      throw new Error("API không trả về thông tin khóa học hợp lệ.");
    }

    if (String(course.id) !== String(courseId)) {
      throw new Error("Mã khóa học trả về không khớp đường dẫn.");
    }

    return course;
  },
  {
    condition: (courseId, { getState }) => {
      const state = getState().courseDetail;

      const sameCourse = state.courseIdDetail === String(courseId);
      const alreadyLoaded =
        state.statusDetail === "loading" ||
        state.statusDetail === "succeeded";

      return !(sameCourse && alreadyLoaded);
    },
  }
);

export const fetchLessonsByCourseId = createAsyncThunk(
  "courseDetail/fetchLessonsByCourseId",
  async (courseId, { signal }) => {
    const result = await getJson(
      `/courses/${encodeURIComponent(courseId)}/lessons`,
      signal
    );

    const lessons = [
      result,
      result?.data,
      result?.lessons,
      result?.data?.lessons,
      result?.content,
    ].find(Array.isArray);

    if (!lessons) {
      throw new Error("API không trả về danh sách bài học hợp lệ.");
    }

    const ids = lessons.map((lesson) => {
      if (!lesson || typeof lesson !== "object") {
        return null;
      }

      return lesson.id == null ? null : String(lesson.id);
    });

    if (ids.includes(null) || new Set(ids).size !== ids.length) {
      throw new Error("Danh sách bài học thiếu ID hoặc có ID bị trùng.");
    }

    return lessons;
  },
  {
    condition: (courseId, { getState }) => {
      const state = getState().courseDetail;

      const sameCourse = state.courseIdLessons === String(courseId);
      const alreadyLoaded =
        state.statusLessons === "loading" ||
        state.statusLessons === "succeeded";

      return !(sameCourse && alreadyLoaded);
    },
  }
);

const courseDetailSlice = createSlice({
  name: "courseDetail",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourseById.pending, (state, action) => {
        state.statusDetail = "loading";
        state.errorDetail = null;
        state.currentCourse = null;

        state.courseIdDetail = String(action.meta.arg);
        state.requestIdDetail = action.meta.requestId;
      })
      .addCase(fetchCourseById.fulfilled, (state, action) => {
        if (state.requestIdDetail !== action.meta.requestId) return;

        state.statusDetail = "succeeded";
        state.currentCourse = action.payload;
        state.errorDetail = null;
      })
      .addCase(fetchCourseById.rejected, (state, action) => {
        if (state.requestIdDetail !== action.meta.requestId) return;

        state.statusDetail = "failed";
        state.errorDetail =
          action.error.message || "Không thể tải thông tin khóa học.";
      })

      // Danh sách bài học
      .addCase(fetchLessonsByCourseId.pending, (state, action) => {
        state.statusLessons = "loading";
        state.errorLessons = null;
        state.lessons = [];

        state.courseIdLessons = String(action.meta.arg);
        state.requestIdLessons = action.meta.requestId;
      })
      .addCase(fetchLessonsByCourseId.fulfilled, (state, action) => {
        if (state.requestIdLessons !== action.meta.requestId) return;

        state.statusLessons = "succeeded";
        state.lessons = action.payload;
        state.errorLessons = null;
      })
      .addCase(fetchLessonsByCourseId.rejected, (state, action) => {
        if (state.requestIdLessons !== action.meta.requestId) return;

        state.statusLessons = "failed";
        state.errorLessons =
          action.error.message || "Không thể tải danh sách bài học.";
      });
  },
});

export default courseDetailSlice.reducer;