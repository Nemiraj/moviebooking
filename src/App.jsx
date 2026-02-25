import { Routes, Route, useLocation, Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./Components/Navbar";
import Footer from "./Components/footer";

import Home from "./pages/Home";
import Movies from "./pages/movies";
import MovieBooking from "./pages/MovieBookingPage";
import Bookingpage from "./pages/BookingPage";
import OrderReview from "./pages/OrderReview";
import About from "./pages/About";
import Contact from "./pages/Contact";
import DiningPage from "./pages/dinning";

/* ───────────────── GLOBAL STYLES ───────────────── */
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Outfit:wght@400;500;600;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #f7f4ef;
    --ink: #1a1714;
    --ink3: #9a958e;
    --gold: #c9a84c;
    --border: #e8e4dc;
    --white: #ffffff;
    --ff-body: 'Outfit', sans-serif;
  }

  body { font-family: var(--ff-body); background: var(--bg); }

  .app-wrapper { display: flex; flex-direction: column; min-height: 100vh; }
  .main-content { flex: 1; }

  /* ───── Mobile Bottom Nav ───── */
  .h-bottom-nav {
    display: none;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(247,244,239,0.96);
    backdrop-filter: blur(18px);
    border-top: 1.5px solid var(--border);
    z-index: 300;
    padding: 8px 0 max(10px, env(safe-area-inset-bottom));
  }

  .h-bottom-nav-inner {
    display: flex;
    justify-content: space-around;
    align-items: center;
  }

  .h-nav-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    cursor: pointer;
    color: var(--ink3);
    font-size: 10px;
    font-weight: 500;
    padding: 4px 12px;
    border-radius: 12px;
    transition: 0.2s;
  }

  .h-nav-item.active { color: var(--ink); }

  .h-nav-icon { font-size: 22px; }

  @media (max-width: 640px) {
    .h-bottom-nav { display: block; }
    .main-content { padding-bottom: 80px; }
  }

  /* ───── FOOTER ───── */
  .app-footer {
    background: #1a1714;
    color: #fff;
    padding: 60px 20px 30px;
    margin-top: 60px;
  }

  .footer-container {
    max-width: 1200px;
    margin: auto;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 40px;
  }

  .footer-section h3,
  .footer-section h4 {
    margin-bottom: 16px;
    font-weight: 600;
  }

  .footer-logo { font-size: 22px; }

  .footer-text {
    font-size: 14px;
    opacity: 0.8;
    line-height: 1.6;
  }

  .footer-section ul {
    list-style: none;
    padding: 0;
  }

  .footer-section ul li {
    margin-bottom: 10px;
    font-size: 14px;
    opacity: 0.8;
    transition: 0.2s;
  }

  .footer-section ul li:hover {
    color: var(--gold);
    opacity: 1;
  }

  .footer-section a {
    text-decoration: none;
    color: inherit;
  }

  .footer-bottom {
    border-top: 1px solid rgba(255,255,255,0.1);
    margin-top: 40px;
    padding-top: 20px;
    text-align: center;
    font-size: 13px;
    opacity: 0.6;
  }

  @media (max-width: 640px) {
    .app-footer { padding-bottom: 120px; }
  }

  /* ───── 404 PAGE ───── */
  .nf-root {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
`;

/* ───── Bottom Nav Items ───── */
const NAV_ITEMS = [
  { id: "home", icon: "🏠", label: "Home", path: "/" },
  { id: "dining", icon: "🍽️", label: "Dining", path: "/dining" },
  { id: "movies", icon: "🎬", label: "Movies", path: "/movies" },
  { id: "profile", icon: "👤", label: "Contact", path: "/contact" },
];

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

const NotFound = () => (
  <div className="nf-root">
    <h1>404 - Page Not Found</h1>
    <Link to="/">Go Home</Link>
  </div>
);

function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const hideNavbar =
    location.pathname.startsWith("/book-seats") ||
    location.pathname.startsWith("/order-review");

  const activeTab = NAV_ITEMS.find(
    item =>
      location.pathname === item.path ||
      (item.path !== "/" && location.pathname.startsWith(item.path))
  )?.id;

  return (
    <>
      <style>{GLOBAL_CSS}</style>

      <div className="app-wrapper">
        <ScrollToTop />

        {!hideNavbar && <Navbar />}

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dining" element={<DiningPage />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/movies/:id" element={<MovieBooking />} />
            <Route path="/book-seats/:movieId/:sessionId" element={<Bookingpage />} />
            <Route path="/order-review/:bookingId" element={<OrderReview />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        {!hideNavbar && (
          <>
            <nav className="h-bottom-nav">
              <div className="h-bottom-nav-inner">
                {NAV_ITEMS.map(n => (
                  <div
                    key={n.id}
                    className={`h-nav-item ${activeTab === n.id ? "active" : ""}`}
                    onClick={() => navigate(n.path)}
                  >
                    <span className="h-nav-icon">{n.icon}</span>
                    <span>{n.label}</span>
                  </div>
                ))}
              </div>
            </nav>

            <Footer />
          </>
        )}
      </div>
    </>
  );
}

export default App;