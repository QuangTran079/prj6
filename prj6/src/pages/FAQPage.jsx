import { Link } from "react-router-dom";

import CourseFAQs from "../components/organisms/CourseFAQs";
import PrimaryButton from "../components/atoms/PrimaryButton";

import "../styles/FAQPage.css";

function FAQPage() {
  return (
    <div className="faq-page">
      <nav className="faq-page__breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Homepage</Link>
        <span aria-hidden="true">›</span>
        <span aria-current="page">FAQs</span>
      </nav>

      <header className="faq-page__heading">
        <p>LET US HELP YOU</p>
        <h1>Frequently Asked Questions</h1>

        <span>
          Giải đáp những câu hỏi thường gặp về việc học trên EduPress.
        </span>
      </header>

      <CourseFAQs />

      <section className="faq-page__contact">
        <div>
          <h2>Still Have Questions?</h2>
          <p>Liên hệ với chúng tôi để được hỗ trợ thêm.</p>
        </div>

        <PrimaryButton to="/contact">
          Contact Us
        </PrimaryButton>
      </section>
    </div>
  );
}

export default FAQPage;