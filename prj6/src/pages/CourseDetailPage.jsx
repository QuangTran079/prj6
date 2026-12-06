import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

import PrimaryButton from "../components/atoms/PrimaryButton";
import Tag from "../components/atoms/Tag";
import TextHeading from "../components/atoms/TextHeading";
import LessonList from "../components/organisms/LessonList";

import {
  fetchCourseById,
  fetchLessonsByCourseId,
} from "../store/courseDetailSlice";

import "../styles/CourseDetailPage.css";

function CourseDetailPage() {
  const { courseId } = useParams();
  const dispatch = useDispatch();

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
    !isCurrentDetail ||
    statusDetail === "idle" ||
    statusDetail === "loading";

  const lessonsLoading =
    !isCurrentLessons ||
    statusLessons === "idle" ||
    statusLessons === "loading";

  const course =
    isCurrentDetail && statusDetail === "succeeded"
      ? currentCourse
      : null;

  return (
    <div className="course-detail-page">
      <nav className="detail-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Homepage</Link>
        <span aria-hidden="true">›</span>

        <Link to="/courses">Courses</Link>
        <span aria-hidden="true">›</span>

        <span aria-current="page">
          {course?.title || "Course Detail"}
        </span>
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

            <PrimaryButton
              onClick={() => dispatch(fetchCourseById(courseId))}
            >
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
                <strong>
                  {course.instructor || "Chưa cập nhật"}
                </strong>
              </p>

              <p className="detail-intro">
                Khám phá nội dung và danh sách bài học của khóa học.
              </p>

              <a className="detail-curriculum-link" href="#course-lessons">
                Xem chương trình học ↓
              </a>
            </div>

            {course.thumbnail && (
              <img
                className="detail-hero__image"
                src={course.thumbnail}
                alt={course.title}
              />
            )}
          </div>
        )}
      </section>

      <div className="detail-columns">
        <section
          className="detail-panel"
          aria-labelledby="course-description-title"
        >
          <TextHeading as="h2" id="course-description-title">
            Mô tả khóa học
          </TextHeading>

          {detailLoading && (
            <p className="detail-muted">Đang tải mô tả...</p>
          )}

          {isCurrentDetail && statusDetail === "failed" && (
            <p className="detail-muted">
              Chưa thể hiển thị mô tả khóa học.
            </p>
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
          className="detail-panel"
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
                onClick={() =>
                  dispatch(fetchLessonsByCourseId(courseId))
                }
              >
                Tải lại bài học
              </PrimaryButton>
            </div>
          )}

          {isCurrentLessons && statusLessons === "succeeded" && (
            <LessonList lessons={lessons} courseId={courseId} />
          )}
        </section>
      </div>
    </div>
  );
}

export default CourseDetailPage;