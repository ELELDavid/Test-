import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/common/Header";
import Footer from "./components/common/Footer";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import CoursesPage from "./pages/CoursesPage";
import CourseDetailPage from "./pages/CourseDetailPage";
import LearnPage from "./pages/LearnPage";
import ProgressPage from "./pages/ProgressPage";
import ProfilePage from "./pages/ProfilePage";
import CommunityPage from "./pages/CommunityPage";

const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  return children;
};

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  return children;
};

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Routes>
          <Route
            path="/login"
            element={
              <PublicRoute>
                <LoginPage />
              </PublicRoute>
            }
          />
          <Route
            path="/register"
            element={
              <PublicRoute>
                <RegisterPage />
              </PublicRoute>
            }
          />
          <Route
            path="/"
            element={
              <>
                <Header />
                <main className="flex-1">
                  <HomePage />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/courses"
            element={
              <>
                <Header />
                <main className="flex-1">
                  <CoursesPage />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/courses/:id"
            element={
              <>
                <Header />
                <main className="flex-1">
                  <CourseDetailPage />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/learn/:courseId/:moduleId"
            element={
              <>
                <Header />
                <main className="flex-1">
                  <LearnPage />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/progress"
            element={
              <>
                <Header />
                <main className="flex-1">
                  <ProgressPage />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/profile"
            element={
              <>
                <Header />
                <main className="flex-1">
                  <ProfilePage />
                </main>
                <Footer />
              </>
            }
          />
          <Route
            path="/community"
            element={
              <>
                <Header />
                <main className="flex-1">
                  <CommunityPage />
                </main>
                <Footer />
              </>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}
