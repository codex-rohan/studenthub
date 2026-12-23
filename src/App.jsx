
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import StudentLogin from "./pages/StudentLogin";
import StaffLogin from "./pages/StaffLogin";
import StaffDashboard from "./pages/StaffDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import "./App.css";

function Home() {
  return (
    <div className="homepage">

      <header className="navbar">
        <h2 className="logo">
          Campus<span>Hub</span>
        </h2>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#portals">Login Portals</a>
          <a href="#about">About</a>
        </nav>

        <a href="#portals" className="nav-button">
          Get Started
        </a>
      </header>

      <main>

        <section className="hero" id="home">
          <p className="tagline">YOUR CAMPUS, ONE PLATFORM</p>

          <h1>
            Manage Your Campus.
            <br />
            <span>Connect Your Community.</span>
          </h1>

          <p className="hero-description">
            Welcome to CampusHub — one platform for students,
            faculty, administrators and hostel wardens.
          </p>

          <a href="#portals" className="hero-button">
            Explore Portals →
          </a>
        </section>

        <section className="portal-section" id="portals">

          <p className="tagline">GET STARTED</p>

          <h2>Choose Your Portal</h2>

          <p className="section-description">
            Select your login portal to continue.
          </p>

          <div className="portal-container">

            <div className="portal-card">
              <div className="portal-icon">🎓</div>

              <h3>Student Portal</h3>

              <p>
                Access your profile, attendance, results
                and hostel services.
              </p>

              <Link to="/student-login" className="portal-button">
                Student Login →
              </Link>
            </div>

            <div className="portal-card">
              <div className="portal-icon">🏢</div>

              <h3>Staff Portal</h3>

              <p>
                Access management tools for Admin,
                Faculty and Warden.
              </p>

              <Link to="/staff-login" className="portal-button">
                Staff Login →
              </Link>
            </div>

          </div>
        </section>

        <section className="about-section" id="about">
          <h2>Everything Your Campus Needs</h2>

          <p>
            Academic management and hostel administration
            together in one organized platform.
          </p>
        </section>

      </main>

      <footer className="footer">
        <p>
          © 2026 CampusHub | Campus Management System
        </p>
      </footer>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/student-login"
          element={<StudentLogin />}
        />

        <Route
          path="/staff-login"
          element={<StaffLogin />}
        />

        <Route
          path="/student-dashboard"
          element={<StudentDashboard />}
        />

        <Route
          path="/staff-dashboard"
          element={<StaffDashboard />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
