import { Link } from "react-router-dom";

function MyLearningPage() {
  return (
    <section className="page-card">
      <h1>My Learning — Khóa học của tôi</h1>

      <p>
        Quản lý các khóa học đã đăng ký và theo dõi tiến độ học tập
        của bạn.
      </p>

      <Link to="/learning/1/lessons/1" className="button">
        Mở bài học mẫu
      </Link>
    </section>
  );
}

export default MyLearningPage;