import { Link, Outlet } from "react-router-dom";
import Header from "../components/organisms/Header";

function MainLayout() {
  return (
    <div className="app-layout">
      <Header />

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