import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";

import { logout } from "../../features/auth/authSlice";
import { useUI } from "../../hooks/useUI";

import "../../styles/Header.css";

function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, token } = useSelector((state) => state.auth);

  const { state: uiState, dispatch: uiDispatch } = useUI();

  const isDark = uiState.theme === "dark";

  const displayName =
    [user?.name, user?.fullName, user?.email].find(
      (value) => typeof value === "string" && value.trim()
    ) || "Học viên";

  function handleToggleTheme() {
    uiDispatch({ type: "TOGGLE_THEME" });
  }

  function handleLogout() {
    dispatch(logout());
    navigate("/login", { replace: true });
  }

  return (
    <header className="edupress-header">
      <div className="container edupress-header__content">
        <Link to="/" className="edupress-header__brand">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M12 5c-3-2-7-2-10-1v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1Z" />
            <path d="M12 5v15" />
          </svg>

          <span>EduPress</span>
        </Link>

        <nav
          className="edupress-header__nav"
          aria-label="Điều hướng chính"
        >
          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/courses">Courses</NavLink>
          <NavLink to="/blog">Blog</NavLink>
          <NavLink to="/faqs">FAQs</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/learning">My Learning</NavLink>
        </nav>

        <div className="edupress-header__account">
          <button
            type="button"
            className="edupress-header__theme"
            onClick={handleToggleTheme}
            aria-label="Chế độ tối"
            aria-pressed={isDark}
            title={
              isDark ? "Chuyển sang Light" : "Chuyển sang Dark"
            }
          >
            <span aria-hidden="true">{isDark ? "☾" : "☀"}</span>
            {isDark ? "Dark" : "Light"}
          </button>

          {token ? (
            <>
              <span className="edupress-header__user">
                {displayName}
              </span>

              <button
                type="button"
                className="edupress-header__logout"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="edupress-header__login">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;