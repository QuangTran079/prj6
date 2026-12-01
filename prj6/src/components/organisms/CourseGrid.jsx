import CourseCard from "../molecules/CourseCard";
import "../../styles/CourseGrid.css";

function CourseGrid({ courses }) {
  if (courses.length === 0) {
    return (
      <p className="course-grid-empty">
        No courses available.
      </p>
    );
  }

  return (
    <div className="course-grid">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}

export default CourseGrid;