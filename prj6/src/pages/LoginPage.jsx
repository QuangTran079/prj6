import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

import PrimaryButton from "../components/atoms/PrimaryButton";
import {
  clearAuthError,
  login,
} from "../features/auth/authSlice";

import "../styles/LoginPage.css";

function validate(form) {
  const errors = {};

  if (!form.email.trim()) {
    errors.email = "Vui lòng nhập email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Email không hợp lệ.";
  }

  if (!form.password.trim()) {
    errors.password = "Vui lòng nhập mật khẩu.";
  }

  return errors;
}

function LoginPage() {
  const dispatch = useDispatch();

  const { token, status, error } = useSelector(
    (state) => state.auth
  );

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [touched, setTouched] = useState({});

  const errors = validate(form);
  const isValid = Object.keys(errors).length === 0;
  const isLoading = status === "loading";

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (error) {
      dispatch(clearAuthError());
    }
  }

  function handleBlur(event) {
    const { name } = event.target;

    setTouched((previous) => ({
      ...previous,
      [name]: true,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    setTouched({
      email: true,
      password: true,
    });

    if (!isValid || isLoading) return;

    dispatch(
      login({
        email: form.email.trim(),
        password: form.password,
      })
    );
  }

  if (token) {
    return <Navigate to="/learning" replace />;
  }

  return (
    <section className="login-page">
      <div className="login-card">
        <p className="login-card__eyebrow">WELCOME TO EDUPRESS</p>

        <h1>Login</h1>

        <p className="login-card__description">
          Đăng nhập để tiếp tục hành trình học tập của bạn.
        </p>

        <form
          className="login-form"
          onSubmit={handleSubmit}
          noValidate
          aria-busy={isLoading}
        >
          <div className="login-form__field">
            <label htmlFor="login-email">Email *</label>

            <input
              id="login-email"
              name="email"
              type="email"
              autoComplete="username"
              placeholder="Email"
              required
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={isLoading}
              aria-invalid={Boolean(touched.email && errors.email)}
              aria-describedby={
                touched.email && errors.email
                  ? "login-email-error"
                  : undefined
              }
            />

            {touched.email && errors.email && (
              <p
                id="login-email-error"
                className="login-form__field-error"
              >
                {errors.email}
              </p>
            )}
          </div>

          <div className="login-form__field">
            <label htmlFor="login-password">Password *</label>

            <input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Password"
              required
              value={form.password}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={isLoading}
              aria-invalid={Boolean(
                touched.password && errors.password
              )}
              aria-describedby={
                touched.password && errors.password
                  ? "login-password-error"
                  : undefined
              }
            />

            {touched.password && errors.password && (
              <p
                id="login-password-error"
                className="login-form__field-error"
              >
                {errors.password}
              </p>
            )}
          </div>

          {error && (
            <p className="login-form__error" role="alert">
              {error}
            </p>
          )}

          <PrimaryButton
            type="submit"
            disabled={!isValid || isLoading}
          >
            {isLoading ? "Đang đăng nhập..." : "Login"}
          </PrimaryButton>

          {isLoading && (
            <p className="login-form__status" role="status">
              Đang xác thực tài khoản...
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default LoginPage;