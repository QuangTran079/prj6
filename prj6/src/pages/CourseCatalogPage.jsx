import { Link } from "react-router-dom";

function CourseCatalogPage() {
  return (
    <section className="page-card">
      <h1>Courses — Danh sách khóa học</h1>

      <p>
        Trang này sẽ hiển thị danh sách khóa học cùng chức năng tìm kiếm
        và lọc khóa học.
      </p>

      <Link to="/courses/1" className="button">
        Xem khóa học mẫu
      </Link>
    </section>
  );
}

export default CourseCatalogPage;