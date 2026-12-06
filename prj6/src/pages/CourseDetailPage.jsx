import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

import PrimaryButton from "../components/atoms/PrimaryButton";
import Tag from "../components/atoms/Tag";
import TextHeading from "../components/atoms/TextHeading";
import LessonList from "../components/organisms/LessonList";
import CourseFAQs from "../components/organisms/CourseFAQs";
import CommentForm from "../components/organisms/CommentForm";
import { getCourseImage, handleCourseImageError } from "../utils/courseImage";

import {
  fetchCourseById,
  fetchLessonsByCourseId,
} from "../store/courseDetailSlice";

import "../styles/CourseDetailPage.css";

function CourseDetailPage() {
  const { courseId } = useParams();
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState("overview");

  const {
    currentCourse,
    lessons,
    statusDetail,
    statusLessons,
    errorDetail,
    errorLessons,
    courseIdDetail,
    courseIdLessons,
  } = useSelector((state) => state.courseDetail);

  useEffect(() => {
    if (!courseId) return;

    if (courseIdDetail !== courseId || statusDetail === "idle") {
      dispatch(fetchCourseById(courseId));
    }

    if (courseIdLessons !== courseId || statusLessons === "idle") {
      dispatch(fetchLessonsByCourseId(courseId));
    }
  }, [
    courseId,
    courseIdDetail,
    courseIdLessons,
    statusDetail,
    statusLessons,
    dispatch,
  ]);

  const isCurrentDetail = courseIdDetail === courseId;
  const isCurrentLessons = courseIdLessons === courseId;

  const detailLoading =
    !isCurrentDetail || statusDetail === "idle" || statusDetail === "loading";

  const lessonsLoading =
    !isCurrentLessons ||
    statusLessons === "idle" ||
    statusLessons === "loading";

  const course =
    isCurrentDetail && statusDetail === "succeeded" ? currentCourse : null;

  return (
    <div className="course-detail-page">
      <nav className="detail-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Homepage</Link>
        <span aria-hidden="true">›</span>

        <Link to="/courses">Courses</Link>
        <span aria-hidden="true">›</span>

        <span aria-current="page">{course?.title || "Course Detail"}</span>
      </nav>

      <section
        className="detail-overview"
        aria-label="Thông tin khóa học"
        aria-busy={detailLoading}
      >
        {detailLoading && (
          <p className="detail-state" role="status">
            Đang tải thông tin khóa học...
          </p>
        )}

        {isCurrentDetail && statusDetail === "failed" && (
          <div className="detail-state detail-state--error">
            <p role="alert">{errorDetail}</p>

            <PrimaryButton onClick={() => dispatch(fetchCourseById(courseId))}>
              Thử lại
            </PrimaryButton>
          </div>
        )}

        {course && (
          <div className="detail-hero">
            <div className="detail-hero__content">
              {course.category && <Tag>{course.category}</Tag>}

              <TextHeading as="h1">{course.title}</TextHeading>

              <p className="detail-instructor">
                Giảng viên:{" "}
                <strong>{course.instructor || "Chưa cập nhật"}</strong>
              </p>

              <p className="detail-intro">
                Khám phá nội dung và danh sách bài học của khóa học.
              </p>

              <a
                className="detail-curriculum-link"
                href="#course-lessons"
                onClick={() => setActiveTab("curriculum")}
              >
                Xem chương trình học ↓
              </a>
            </div>

            <img
              key={course.id}
              className="detail-hero__image"
              src={getCourseImage(course)}
              alt={course.title}
              onError={(event) => handleCourseImageError(event, course.id)}
            />
          </div>
        )}
      </section>

      <div className="detail-columns">
        <section className="detail-panel">
          <div className="detail-tabs" aria-label="Nội dung chi tiết khóa học">
            <button
              type="button"
              className="detail-tabs__button"
              aria-pressed={activeTab === "overview"}
              onClick={() => setActiveTab("overview")}
            >
              Overview
            </button>

            <button
              type="button"
              className="detail-tabs__button"
              aria-pressed={activeTab === "curriculum"}
              onClick={() => setActiveTab("curriculum")}
            >
              Curriculum
            </button>

            <button
              type="button"
              className="detail-tabs__button"
              aria-pressed={activeTab === "faqs"}
              onClick={() => setActiveTab("faqs")}
            >
              FAQs
            </button>
          </div>

          <section
            className="detail-tab-content"
            hidden={activeTab !== "overview"}
            aria-labelledby="course-description-title"
          >
            <TextHeading as="h2" id="course-description-title">
              Mô tả khóa học
            </TextHeading>

            {detailLoading && <p className="detail-muted">Đang tải mô tả...</p>}

            {isCurrentDetail && statusDetail === "failed" && (
              <p className="detail-muted">Chưa thể hiển thị mô tả khóa học.</p>
            )}

            {course && (
              <p className="detail-description">
                {typeof course.description === "string" &&
                course.description.trim()
                  ? course.description
                  : "Khóa học chưa có mô tả."}
              </p>
            )}
          </section>

          <section
            id="course-lessons"
            className="detail-tab-content"
            hidden={activeTab !== "curriculum"}
            aria-labelledby="course-lessons-title"
            aria-busy={lessonsLoading}
          >
            <div className="detail-panel__heading">
              <TextHeading as="h2" id="course-lessons-title">
                Nội dung khóa học
              </TextHeading>

              {isCurrentLessons && statusLessons === "succeeded" && (
                <span className="detail-lesson-count">
                  {lessons.length} bài học
                </span>
              )}
            </div>

            {lessonsLoading && (
              <p className="detail-state" role="status">
                Đang tải danh sách bài học...
              </p>
            )}

            {isCurrentLessons && statusLessons === "failed" && (
              <div className="detail-state detail-state--error">
                <p role="alert">{errorLessons}</p>

                <PrimaryButton
                  onClick={() => dispatch(fetchLessonsByCourseId(courseId))}
                >
                  Tải lại bài học
                </PrimaryButton>
              </div>
            )}

            {isCurrentLessons && statusLessons === "succeeded" && (
              <LessonList lessons={lessons} courseId={courseId} />
            )}
          </section>

          <section
            className="detail-tab-content"
            hidden={activeTab !== "faqs"}
            aria-labelledby="course-faqs-title"
          >
            <TextHeading as="h2" id="course-faqs-title">
              FAQs
            </TextHeading>

            <CourseFAQs />
          </section>
        </section>
      </div>

      {course && <CommentForm key={courseId} courseId={courseId} />}
    </div>
  );
}

export default CourseDetailPage;
