import PrimaryButton from "../components/atoms/PrimaryButton";

import "../styles/NotFoundPage.css";

function NotFoundPage() {
  return (
    <section className="error-page">
      <div className="error-page__illustration" aria-hidden="true">
        4<span>0</span>4
      </div>

      <p className="error-page__eyebrow">PAGE NOT FOUND</p>

      <h1>Oops! This Page Could Not Be Found.</h1>

      <p className="error-page__description">
        Trang bạn đang tìm không tồn tại hoặc đường dẫn đã thay đổi.
      </p>

      <div className="error-page__actions">
        <PrimaryButton to="/">Back To Homepage</PrimaryButton>

        <PrimaryButton to="/courses" variant="outline">
          Explore Courses
        </PrimaryButton>
      </div>
    </section>
  );
}

export default NotFoundPage;