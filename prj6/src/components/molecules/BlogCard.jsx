import { Link } from "react-router-dom";

import "../../styles/BlogCard.css";

function BlogCard({ blog }) {
  return (
    <article className="blog-card">
      <Link
        to={`/blog/${blog.id}`}
        className="blog-card__image-link"
        aria-label={`Đọc bài: ${blog.title}`}
      >
        <img
          src={blog.image}
          alt={blog.title}
          className="blog-card__image"
          loading="lazy"
        />
      </Link>

      <div className="blog-card__body">
        <span className="blog-card__category">
          {blog.category}
        </span>

        <h2 className="blog-card__title">
          <Link to={`/blog/${blog.id}`}>{blog.title}</Link>
        </h2>

        <time className="blog-card__date" dateTime={blog.date}>
          {blog.date.split("-").reverse().join("/")}
        </time>

        <p className="blog-card__excerpt">{blog.excerpt}</p>

        <Link
          className="blog-card__read-more"
          to={`/blog/${blog.id}`}
        >
          Read more <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

export default BlogCard;