import { Link, useParams } from "react-router-dom";

function CourseDetailPage() {
  const { courseId } = useParams();

  return (
    <section className="page-card">
      <h1>Chi tiết khóa học</h1>

      <p>
        Thông tin giới thiệu và danh sách bài học của khóa học sẽ xuất hiện
        tại đây.
      </p>

      <p>
        Mã khóa học: <strong>{courseId}</strong>
      </p>

      <Link to="/courses" className="button">
        Quay lại danh sách
      </Link>
    </section>
  );
}

export default CourseDetailPage;