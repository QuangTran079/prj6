import { Link, useParams } from "react-router-dom";

import { blogsMock } from "../data/blogsMock";
import NotFoundPage from "./NotFoundPage";

import "../styles/BlogDetailPage.css";

function BlogDetailPage() {
  const { blogId } = useParams();

  const blog = blogsMock.find(
    (item) => String(item.id) === blogId
  );

  if (!blog) {
    return <NotFoundPage />;
  }

  const relatedBlogs = blogsMock
    .filter((item) => item.id !== blog.id)
    .slice(0, 3);

  return (
    <div className="blog-detail">
      <nav className="blog-detail__breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Homepage</Link>
        <span aria-hidden="true">›</span>
        <Link to="/blog">Blog</Link>
        <span aria-hidden="true">›</span>
        <span aria-current="page">{blog.title}</span>
      </nav>

      <div className="blog-detail__layout">
        <article className="blog-detail__article">
          <span className="blog-detail__category">
            {blog.category}
          </span>

          <h1>{blog.title}</h1>

          <div className="blog-detail__meta">
            <span>By {blog.author}</span>

            <time dateTime={blog.date}>
              {blog.date.split("-").reverse().join("/")}
            </time>
          </div>

          <img
            className="blog-detail__image"
            src={blog.image}
            alt={blog.title}
          />

          <p className="blog-detail__intro">{blog.excerpt}</p>

          {blog.content.map((section) => (
            <section
              className="blog-detail__section"
              key={section.heading}
            >
              <h2>{section.heading}</h2>
              <p>{section.text}</p>
            </section>
          ))}

          <Link className="blog-detail__back" to="/blog">
            ← Back to articles
          </Link>
        </article>

        <aside className="blog-detail__sidebar">
          <h2>More Articles</h2>

          {relatedBlogs.map((item) => (
            <Link
              className="blog-detail__related"
              key={item.id}
              to={`/blog/${item.id}`}
            >
              <img src={item.image} alt="" loading="lazy" />

              <span>
                <strong>{item.title}</strong>
                <small>{item.category}</small>
              </span>
            </Link>
          ))}
        </aside>
      </div>
    </div>
  );
}

export default BlogDetailPage;