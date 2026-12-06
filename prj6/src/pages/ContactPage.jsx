import { useState } from "react";
import { Link } from "react-router-dom";

import PrimaryButton from "../components/atoms/PrimaryButton";

import "../styles/ContactPage.css";

const initialForm = {
  name: "",
  email: "",
  message: "",
};

function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [success, setSuccess] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSuccess(false);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.message.trim()
    ) {
      return;
    }

    setSuccess(true);
    setForm({ ...initialForm });
  }

  const isIncomplete =
    !form.name.trim() ||
    !form.email.trim() ||
    !form.message.trim();

  return (
    <div className="contact-page">
      <nav className="contact-page__breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Homepage</Link>
        <span aria-hidden="true">›</span>
        <span aria-current="page">Contact</span>
      </nav>

      <div className="contact-page__layout">
        <section className="contact-page__info">
          <p className="contact-page__eyebrow">GET IN TOUCH</p>

          <h1>Need A Direct Line?</h1>

          <p className="contact-page__intro">
            Bạn có câu hỏi về khóa học? Hãy để lại thông tin và
            nội dung cần hỗ trợ.
          </p>

          <dl className="contact-page__details">
            <div>
              <dt>Address</dt>
              <dd>123 Đường Học Tập, TP. Hồ Chí Minh</dd>
            </div>

            <div>
              <dt>Phone</dt>
              <dd>Chưa cập nhật</dd>
            </div>

            <div>
              <dt>Email</dt>
              <dd>support@example.com</dd>
            </div>
          </dl>

          <p className="contact-page__note">
            Thông tin liên hệ dùng cho giao diện demo.
          </p>
        </section>

        <section className="contact-page__form-panel">
          <h2>Contact Us</h2>

          <p>Điền các trường bên dưới để thử biểu mẫu liên hệ.</p>

          <form onSubmit={handleSubmit} className="contact-page__form">
            <div className="contact-page__row">
              <label>
                Name *
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                />
              </label>

              <label>
                Email *
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  placeholder="Your email"
                  value={form.email}
                  onChange={handleChange}
                />
              </label>
            </div>

            <label>
              Message *
              <textarea
                name="message"
                rows={6}
                required
                placeholder="Your message"
                value={form.message}
                onChange={handleChange}
              />
            </label>

            <PrimaryButton
              type="submit"
              disabled={isIncomplete}
            >
              Send Message
            </PrimaryButton>

            {success && (
              <p className="contact-page__success" role="status">
                Đã tiếp nhận nội dung trong bản demo. Chưa gửi email thật.
              </p>
            )}
          </form>
        </section>
      </div>
    </div>
  );
}

export default ContactPage;