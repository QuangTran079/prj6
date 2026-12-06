export function getRandomCourseImage(courseId) {
  const seed = encodeURIComponent(`edupress-course-${courseId}`);

  return `https://picsum.photos/seed/${seed}/800/480`;
}

export function getCourseImage(course) {
  const thumbnail = course.thumbnail;

  if (
    typeof thumbnail === "string" &&
    thumbnail.trim()
  ) {
    return thumbnail.trim();
  }

  return getRandomCourseImage(course.id);
}

export function handleCourseImageError(event, courseId) {
  const image = event.currentTarget;

  if (image.dataset.fallbackApplied === "true") return;

  image.dataset.fallbackApplied = "true";
  image.src = getRandomCourseImage(courseId);
}