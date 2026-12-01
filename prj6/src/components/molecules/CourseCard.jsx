import { Link } from "react-router-dom";

import PrimaryButton from "../atoms/PrimaryButton";
import Tag from "../atoms/Tag";
import LevelBadge from "../atoms/LevelBadge";
import TextHeading from "../atoms/TextHeading";
import CourseMeta from "./CourseMeta";
import RatingSummary from "./RatingSummary";

import "../../styles/CourseCard.css";

function CourseCard({ course }) {
  const coursePath = `/courses/${course.id}`;

  return (
    <article className="course-card">
      <div className="course-card__image-wrapper">
        <Link
          to={coursePath}
          className="course-card__image-link"
          aria-label={`View course: ${course.title}`}
        >
          <img
            className="course-card__image"
            src={course.thumbnail}
            alt={course.title}
            loading="lazy"
          />
        </Link>

        <div className="course-card__tag">
          <Tag>{course.category}</Tag>
        </div>
      </div>

      <div className="course-card__body">
        <p className="course-card__instructor">
          by <span>{course.instructor}</span>
        </p>

        <TextHeading as="h2" className="course-card__title">
          <Link to={coursePath}>{course.title}</Link>
        </TextHeading>

        <CourseMeta
          durationWeeks={course.durationWeeks}
          students={course.students}
        />

        <div className="course-card__details">
          <RatingSummary
            rating={course.rating}
            reviewCount={course.reviewCount}
          />

          <LevelBadge level={course.level} />
        </div>

        <div className="course-card__footer">
          <div className="course-card__price">
            {course.originalPrice > course.price && (
              <del className="course-card__original-price">
                ${course.originalPrice.toFixed(2)}
              </del>
            )}

            <span
              className={
                course.price === 0
                  ? "course-card__current-price course-card__current-price--free"
                  : "course-card__current-price"
              }
            >
              {course.price === 0 ? "Free" : `$${course.price.toFixed(2)}`}
            </span>
          </div>

          <PrimaryButton
            to={coursePath}
            variant="text"
            aria-label={`View course: ${course.title}`}
          >
            View course
          </PrimaryButton>
        </div>
      </div>
    </article>
  );
}

export default CourseCard;