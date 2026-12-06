import { useState } from "react";
import { Link } from "react-router-dom";

import BlogCard from "../components/molecules/BlogCard";
import { blogsMock } from "../data/blogsMock";

import "../styles/BlogPage.css";

function normalizeText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}

function BlogPage() {
  const [searchText, setSearchText] = useState("");

  const keyword = normalizeText(searchText);

  const filteredBlogs = blogsMock.filter((blog) =>
    normalizeText(blog.title).includes(keyword)
  );

  return (
    <div className="blog-page">
      <nav className="blog-page__breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Homepage</Link>
        <span aria-hidden="true">›</span>
        <span aria-current="page">Blog</span>
      </nav>

      <div className="blog-page__toolbar">
        <div>
          <h1>All Articles</h1>
          <p>Explore our latest stories and learning resources.</p>
        </div>

        <div className="blog-page__search">
          <label htmlFor="blog-search">Search articles</label>

          <input
            id="blog-search"
            type="search"
            placeholder="Search by title..."
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />
        </div>
      </div>

      <p className="blog-page__count" role="status">
        {filteredBlogs.length} articles found
      </p>

      {filteredBlogs.length > 0 ? (
        <div className="blog-page__grid">
          {filteredBlogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      ) : (
        <div className="blog-page__empty">
          Không tìm thấy bài viết phù hợp.
        </div>
      )}
    </div>
  );
}

export default BlogPage;