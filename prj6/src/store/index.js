import { configureStore } from "@reduxjs/toolkit";
import coursesReducer from "./coursesSlice";
import courseDetailReducer from "./courseDetailSlice";

export const store = configureStore({
  reducer: {
    courses: coursesReducer,
    courseDetail: courseDetailReducer,
  },
});