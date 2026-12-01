import { Link, useParams } from "react-router-dom";

function LessonPlayerPage() {
  const { courseId, lessonId } = useParams();

  return (
    <section className="page-card">
      <h1>Lesson Player — Học bài</h1>

      <p>
        Khu vực phát video, hiển thị nội dung bài học và cập nhật tiến độ.
      </p>

      <p>
        Mã khóa học: <strong>{courseId}</strong>
      </p>

      <p>
        Mã bài học: <strong>{lessonId}</strong>
      </p>

      <Link to="/learning" className="button">
        Về khóa học của tôi
      </Link>
    </section>
  );
}

export default LessonPlayerPage;