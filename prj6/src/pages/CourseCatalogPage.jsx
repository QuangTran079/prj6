import { Link } from "react-router-dom";

import TextHeading from "../components/atoms/TextHeading";
import CourseGrid from "../components/organisms/CourseGrid";
import { coursesMock } from "../data/coursesMock";

import "../styles/CourseCatalogPage.css";

function CourseCatalogPage() {
  return (
    <div className="catalog-page">
      <nav className="catalog-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Homepage</Link>
        <span aria-hidden="true">›</span>
        <span aria-current="page">Courses</span>
      </nav>

      <section
        className="catalog-section"
        aria-labelledby="catalog-title"
      >
        <div className="catalog-toolbar">
          <div className="catalog-heading">
            <TextHeading as="h1" id="catalog-title">
              All Courses
            </TextHeading>

            <p>Explore our courses and start learning today.</p>
          </div>

          <div className="catalog-filters">
            <div className="catalog-search">
              <label className="catalog-label" htmlFor="course-search">
                Search courses
              </label>

              <div className="catalog-search__field">
                <input
                  id="course-search"
                  type="search"
                  placeholder="Search courses..."
                />

                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <circle cx="10.5" cy="10.5" r="6.5" />
                  <path d="m16 16 5 5" />
                </svg>
              </div>
            </div>

            <div className="catalog-sort">
              <label className="catalog-label" htmlFor="course-sort">
                Sort courses
              </label>

              <select id="course-sort" defaultValue="default">
                <option value="default">Default sorting</option>
                <option value="newest">Newest</option>
                <option value="rating">Highest rated</option>
                <option value="price">Price: low to high</option>
              </select>
            </div>
          </div>
        </div>

        <p className="catalog-result-count">
          Showing all {coursesMock.length} courses
        </p>

        <CourseGrid courses={coursesMock} />
      </section>
    </div>
  );
}

export default CourseCatalogPage;