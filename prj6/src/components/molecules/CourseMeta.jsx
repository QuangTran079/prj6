import "../../styles/CourseMeta.css";

function CourseMeta({ durationWeeks, students }) {
  return (
    <div className="course-meta">
      <span className="course-meta__item">
        <span className="course-meta__icon" aria-hidden="true">
          ◷
        </span>
        {durationWeeks} Weeks
      </span>

      <span className="course-meta__item">
        <svg
          className="course-meta__icon"
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <circle cx="12" cy="7" r="4" />
          <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
        </svg>
        {students} Students
      </span>
    </div>
  );
}

export default CourseMeta;