import { Route, Routes } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import HomePage from "./pages/HomePage";
import CourseCatalogPage from "./pages/CourseCatalogPage";
import CourseDetailPage from "./pages/CourseDetailPage";
import MyLearningPage from "./pages/MyLearningPage";
import LessonPlayerPage from "./pages/LessonPlayerPage";
import LoginPage from "./pages/LoginPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />

        <Route path="courses" element={<CourseCatalogPage />} />

        <Route path="courses/:courseId" element={<CourseDetailPage />} />

        <Route path="learning" element={<MyLearningPage />} />

        <Route
          path="learning/:courseId/lessons/:lessonId"
          element={<LessonPlayerPage />}
        />

        <Route path="login" element={<LoginPage />} />

        <Route path="about" element={<AboutPage />} />

        <Route
          path="learning/:courseId/lessons/:lessonId"
          element={<LessonPlayerPage />}
        />

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
