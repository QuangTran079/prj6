import { configureStore } from "@reduxjs/toolkit";

import coursesReducer from "./coursesSlice";
import courseDetailReducer from "./courseDetailSlice";
import authReducer from "../features/auth/authSlice";

export const store = configureStore({
  reducer: {
    courses: coursesReducer,
    courseDetail: courseDetailReducer,
    auth: authReducer,
  },
});