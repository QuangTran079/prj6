import { Link } from "react-router-dom";

function HomePage() {
  return (
    <section className="page-card">
      <p className="eyebrow">NỀN TẢNG HỌC TRỰC TUYẾN</p>

      <h1>Home — Chào mừng đến với EduLearn</h1>

      <p>
        Khám phá khóa học, phát triển kỹ năng và theo dõi hành trình
        học tập của bạn.
      </p>

      <Link to="/courses" className="button">
        Khám phá khóa học
      </Link>
    </section>
  );
}

export default HomePage;