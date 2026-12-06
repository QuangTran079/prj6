import { Link } from "react-router-dom";

import PrimaryButton from "../atoms/PrimaryButton";
import Tag from "../atoms/Tag";
import LevelBadge from "../atoms/LevelBadge";
import TextHeading from "../atoms/TextHeading";
import CourseMeta from "./CourseMeta";
import RatingSummary from "./RatingSummary";
import {
  getCourseImage,
  handleCourseImageError,
} from "../../utils/courseImage";

import "../../styles/CourseCard.css";

function toNumber(value) {
  if (typeof value !== "number" && typeof value !== "string") {
    return null;
  }

  if (typeof value === "string" && value.trim() === "") {
    return null;
  }

  const number = Number(value);

  return Number.isFinite(number) ? number : null;
}

function CourseCard({ course }) {
  const coursePath = `/courses/${course.id}`;

  const price = toNumber(course.price);
  const originalPrice = toNumber(course.originalPrice);
  const rating = toNumber(course.rating);
  const reviewCount = toNumber(course.reviewCount) ?? 0;

  const level = typeof course.level === "string" ? course.level.trim() : "";

  return (
    <article className="course-card">
      <div className="course-card__image-wrapper">
        <Link
          to={coursePath}
          className="course-card__image-link"
          aria-label={`View course: ${course.title}`}
        >
          <img
            key={course.id}
            className="course-card__image"
            src={getCourseImage(course)}
            alt={course.title}
            loading="lazy"
            onError={(event) => handleCourseImageError(event, course.id)}
          />
        </Link>

        {course.category && (
          <div className="course-card__tag">
            <Tag>{course.category}</Tag>
          </div>
        )}
      </div>

      <div className="course-card__body">
        <p className="course-card__instructor">
          by <span>{course.instructor || "Chưa cập nhật"}</span>
        </p>

        <TextHeading as="h2" className="course-card__title">
          <Link to={coursePath}>{course.title}</Link>
        </TextHeading>

        <CourseMeta
          durationWeeks={course.durationWeeks}
          students={course.students}
        />

        {(rating !== null || level) && (
          <div className="course-card__details">
            {rating !== null && (
              <RatingSummary rating={rating} reviewCount={reviewCount} />
            )}

            {level && <LevelBadge level={level} />}
          </div>
        )}

        <div className="course-card__footer">
          <div className="course-card__price">
            {originalPrice !== null &&
              price !== null &&
              originalPrice > price && (
                <del className="course-card__original-price">
                  ${originalPrice.toFixed(2)}
                </del>
              )}

            <span
              className={
                price === 0
                  ? "course-card__current-price course-card__current-price--free"
                  : "course-card__current-price"
              }
            >
              {price === null
                ? "Chưa có giá"
                : price === 0
                  ? "Free"
                  : `$${price.toFixed(2)}`}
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
