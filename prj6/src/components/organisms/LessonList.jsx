import { Link } from "react-router-dom";

import "../../styles/LessonList.css";

function LessonList({ lessons, courseId }) {
  if (lessons.length === 0) {
    return (
      <p className="lesson-list-empty">
        Khóa học chưa có bài học.
      </p>
    );
  }

  return (
    <ol className="lesson-list">
      {lessons.map((lesson, index) => (
        <li className="lesson-list__item" key={lesson.id}>
          <Link
            className="lesson-list__link"
            to={`/learning/${encodeURIComponent(courseId)}/lessons/${encodeURIComponent(lesson.id)}`}
          >
            <span className="lesson-list__number">
              {String(index + 1).padStart(2, "0")}
            </span>

            <span className="lesson-list__title">
              {lesson.title || `Bài học ${index + 1}`}
            </span>

            <span className="lesson-list__action">
              Xem bài học
              <span aria-hidden="true"> →</span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}

export default LessonList;