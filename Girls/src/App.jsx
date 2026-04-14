import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import {
  HomePage,
  AboutPage,
  ImpactPage,
  EducationPage,
  DonatePage,
  DashboardPage,
  NotFoundPage,
} from './pages/Pages';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* ── Public routes with Navbar/Footer ─────────────────────────── */}
        <Route
          path="/*"
          element={
            <>
              <Navbar />
              <Routes>
                <Route index element={<HomePage />} />
                <Route path="about" element={<AboutPage />} />
                <Route path="impact" element={<ImpactPage />} />
                <Route path="education" element={<EducationPage />} />
                <Route path="donate" element={<DonatePage />} />
                <Route path="dashboard" element={<DashboardPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
              <Footer />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}