import { Route, Routes } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import RequireAuth from "./components/auth/RequireAuth";

import HomePage from "./pages/HomePage";
import CourseCatalogPage from "./pages/CourseCatalogPage";
import CourseDetailPage from "./pages/CourseDetailPage";
import MyLearningPage from "./pages/MyLearningPage";
import LessonPlayerPage from "./pages/LessonPlayerPage";
import LoginPage from "./pages/LoginPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";
import BlogPage from "./pages/BlogPage";
import BlogDetailPage from "./pages/BlogDetailPage";
import ContactPage from "./pages/ContactPage";
import FAQPage from "./pages/FAQPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />

        <Route path="courses" element={<CourseCatalogPage />} />

        <Route path="courses/:courseId" element={<CourseDetailPage />} />

        <Route
          path="learning"
          element={
            <RequireAuth>
              <MyLearningPage />
            </RequireAuth>
          }
        />

        <Route
          path="learning/:courseId/lessons/:lessonId"
          element={
            <RequireAuth>
              <LessonPlayerPage />
            </RequireAuth>
          }
        />

        <Route path="login" element={<LoginPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="blog" element={<BlogPage />} />

        <Route path="blog/:blogId" element={<BlogDetailPage />} />

        <Route path="contact" element={<ContactPage />} />

        <Route path="faqs" element={<FAQPage />} />

        <Route path="error" element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
