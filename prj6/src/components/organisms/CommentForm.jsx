import { useId, useRef, useState } from "react";

import PrimaryButton from "../atoms/PrimaryButton";
import { postComment } from "../../services/courseExtrasApi";

import "../../styles/CommentForm.css";

const STORAGE_KEY = "edupress-comment-profile";

function readSavedProfile() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

    return {
      name: typeof saved?.name === "string" ? saved.name : "",
      email: typeof saved?.email === "string" ? saved.email : "",
      rememberMe:
        typeof saved?.name === "string" &&
        typeof saved?.email === "string",
    };
  } catch {
    return {
      name: "",
      email: "",
      rememberMe: false,
    };
  }
}

function validate(form) {
  const errors = {};

  if (!form.name.trim()) {
    errors.name = "Vui lòng nhập tên.";
  }

  if (!form.email.trim()) {
    errors.email = "Vui lòng nhập email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Email không hợp lệ.";
  }

  if (!form.comment.trim()) {
    errors.comment = "Vui lòng nhập bình luận.";
  }

  return errors;
}

function CommentForm({ courseId }) {
  const id = useId();
  const submittingRef = useRef(false);

  const [profile] = useState(readSavedProfile);

  const [form, setForm] = useState({
    name: profile.name,
    email: profile.email,
    comment: "",
  });

  const [rememberMe, setRememberMe] = useState(profile.rememberMe);
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [success, setSuccess] = useState("");

  const errors = validate(form);
  const isValid = Object.keys(errors).length === 0;

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSuccess("");
    setSubmitError("");
  }

  function handleBlur(event) {
    const { name } = event.target;

    setTouched((previous) => ({
      ...previous,
      [name]: true,
    }));
  }

  function handleRememberChange(event) {
    const checked = event.target.checked;

    setRememberMe(checked);

    if (!checked) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
      }
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setTouched({
      name: true,
      email: true,
      comment: true,
    });

    if (!isValid || submittingRef.current) return;

    submittingRef.current = true;
    setSubmitting(true);
    setSubmitError("");
    setSuccess("");

    try {
      await postComment({
        courseId,
        name: form.name.trim(),
        email: form.email.trim(),
        comment: form.comment.trim(),
      });

      try {
        if (rememberMe) {
          localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({
              name: form.name.trim(),
              email: form.email.trim(),
            })
          );
        } else {
          localStorage.removeItem(STORAGE_KEY);
        }
      } catch {
      }

      setForm((previous) => ({
        ...previous,
        comment: "",
      }));

      setTouched({});
      setSuccess("Bình luận đã được gửi thành công.");
    } catch (error) {
      setSubmitError(error.message || "Không thể gửi bình luận.");
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  function hasError(field) {
    return Boolean(touched[field] && errors[field]);
  }

  return (
    <form
      className="comment-form"
      onSubmit={handleSubmit}
      noValidate
      aria-busy={submitting}
    >
      <h2 className="comment-form__title">Leave A Comment</h2>

      <p className="comment-form__intro">
        Your email address will not be published. Required fields are marked *.
      </p>

      <fieldset className="comment-form__fieldset" disabled={submitting}>
        <legend className="comment-form__legend">
          Thông tin bình luận
        </legend>

        <div className="comment-form__row">
          <div className="comment-form__field">
            <label htmlFor={`${id}-name`}>Name *</label>

            <input
              id={`${id}-name`}
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Name"
              required
              value={form.name}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={hasError("name")}
              aria-describedby={
                hasError("name") ? `${id}-name-error` : undefined
              }
            />

            {hasError("name") && (
              <p
                id={`${id}-name-error`}
                className="comment-form__field-error"
              >
                {errors.name}
              </p>
            )}
          </div>

          <div className="comment-form__field">
            <label htmlFor={`${id}-email`}>Email *</label>

            <input
              id={`${id}-email`}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Email"
              required
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={hasError("email")}
              aria-describedby={
                hasError("email") ? `${id}-email-error` : undefined
              }
            />

            {hasError("email") && (
              <p
                id={`${id}-email-error`}
                className="comment-form__field-error"
              >
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="comment-form__field">
          <label htmlFor={`${id}-comment`}>Comment *</label>

          <textarea
            id={`${id}-comment`}
            name="comment"
            rows={6}
            placeholder="Comment"
            required
            value={form.comment}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={hasError("comment")}
            aria-describedby={
              hasError("comment") ? `${id}-comment-error` : undefined
            }
          />

          {hasError("comment") && (
            <p
              id={`${id}-comment-error`}
              className="comment-form__field-error"
            >
              {errors.comment}
            </p>
          )}
        </div>

        <label className="comment-form__remember">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={handleRememberChange}
          />

          <span>
            Save my name and email in this browser for the next time I comment.
          </span>
        </label>

        <PrimaryButton type="submit" disabled={!isValid || submitting}>
          {submitting ? "Posting..." : "Post Comment"}
        </PrimaryButton>
      </fieldset>

      {submitError && (
        <p className="comment-form__submit-error" role="alert">
          {submitError}
        </p>
      )}

      {success && (
        <p className="comment-form__success" role="status">
          {success}
        </p>
      )}
    </form>
  );
}

export default CommentForm;