import { Link, Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <div className="app-layout">
      <header className="site-header">
        <div className="container header-content">
          <Link to="/" className="brand">
            EduLearn
          </Link>

          <nav className="main-nav" aria-label="Điều hướng chính">
            <Link to="/">Home</Link>
            <Link to="/courses">Courses</Link>
            <Link to="/learning">My Learning</Link>
            <Link to="/about">About</Link>
            <Link to="/login" className="login-link">
              Login
            </Link>
          </nav>
        </div>
      </header>

      <main className="main-content">
        <div className="container">
          <Outlet />
        </div>
      </main>

      <footer className="site-footer">
        <div className="container">
          © {new Date().getFullYear()} EduLearn. Học tập mỗi ngày.
        </div>
      </footer>
    </div>
  );
}

export default MainLayout;