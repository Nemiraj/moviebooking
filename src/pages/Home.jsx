import React, { useRef, useState, useEffect } from "react";

/* ─────────────────────────────────────────────
   STYLES  (scoped via class prefix "h-")
───────────────────────────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800;900&family=Outfit:wght@300;400;500;600&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg:        #f7f4ef;
  --bg2:       #eeeae2;
  --ink:       #1a1714;
  --ink2:      #5a5650;
  --ink3:      #9a958e;
  --gold:      #c9a84c;
  --gold-lt:   #f0e0b0;
  --red:       #c0392b;
  --white:     #ffffff;
  --card-bg:   #ffffff;
  --radius:    18px;
  --radius-sm: 10px;
  --shadow:    0 4px 28px rgba(26,23,20,0.09);
  --shadow-lg: 0 12px 48px rgba(26,23,20,0.14);
  --ff-head:   'Playfair Display', Georgia, serif;
  --ff-body:   'Outfit', sans-serif;
  --transition: 0.22s cubic-bezier(.4,0,.2,1);
}

body { background: var(--bg); color: var(--ink); font-family: var(--ff-body); }

/* ── PAGE SHELL ── */
.h-root {
  min-height: 100vh;
  background: var(--bg);
  padding-bottom: 80px;
}

/* ── TOP BAR ── */
.h-topbar {
  background: var(--white);
  padding: 16px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1.5px solid var(--bg2);
  position: sticky; top: 0; z-index: 100;
}
.h-logo {
  font-family: var(--ff-head);
  font-size: 24px;
  font-weight: 900;
  color: var(--ink);
  letter-spacing: -0.5px;
}
.h-logo em { font-style: normal; color: var(--gold); }
.h-loc-btn {
  display: flex; align-items: center; gap: 6px;
  background: var(--bg2);
  border: none;
  border-radius: 100px;
  padding: 8px 14px;
  font-family: var(--ff-body);
  font-size: 13px;
  font-weight: 500;
  color: var(--ink2);
  cursor: pointer;
  transition: background var(--transition);
}
.h-loc-btn:hover { background: var(--gold-lt); }
.h-loc-dot {
  width: 7px; height: 7px;
  background: var(--gold);
  border-radius: 50%;
  animation: blink 2s ease-in-out infinite;
}
@keyframes blink {
  0%,100% { opacity:1; } 50% { opacity:.4; }
}
.h-search {
  flex: 1; max-width: 340px; margin: 0 20px;
  display: flex; align-items: center; gap: 8px;
  background: var(--bg2);
  border-radius: 100px;
  padding: 8px 16px;
  font-size: 13px; color: var(--ink3);
  cursor: pointer;
  transition: background var(--transition);
}
.h-search:hover { background: #e4e0d8; }

/* ── HERO ── */
.h-hero {
  margin: 0;
  background: var(--ink);
  padding: 52px 32px 48px;
  position: relative;
  overflow: hidden;
}
.h-hero::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 55% 100% at 90% 50%, rgba(201,168,76,0.18) 0%, transparent 70%),
    radial-gradient(ellipse 40% 60% at 10% 80%, rgba(192,57,43,0.12) 0%, transparent 70%);
  pointer-events: none;
}
.h-hero-tag {
  display: inline-flex; align-items: center; gap: 6px;
  border: 1px solid rgba(201,168,76,0.5);
  color: var(--gold);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1.8px;
  text-transform: uppercase;
  padding: 5px 14px;
  border-radius: 100px;
  margin-bottom: 20px;
  position: relative; z-index: 1;
}
.h-hero h1 {
  font-family: var(--ff-head);
  font-size: clamp(34px, 6vw, 64px);
  font-weight: 900;
  color: var(--white);
  line-height: 1.08;
  letter-spacing: -2px;
  margin-bottom: 14px;
  position: relative; z-index: 1;
}
.h-hero h1 span { color: var(--gold); }
.h-hero p {
  font-size: 15px;
  color: rgba(255,255,255,0.55);
  max-width: 420px;
  line-height: 1.65;
  margin-bottom: 30px;
  position: relative; z-index: 1;
}
.h-hero-actions { display: flex; gap: 12px; flex-wrap: wrap; position: relative; z-index: 1; }
.h-btn-gold {
  background: var(--gold);
  color: var(--ink);
  border: none;
  padding: 13px 26px;
  border-radius: 100px;
  font-family: var(--ff-body);
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  transition: transform var(--transition), box-shadow var(--transition);
}
.h-btn-gold:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 28px rgba(201,168,76,0.45);
}
.h-btn-ghost {
  background: transparent;
  color: rgba(255,255,255,0.75);
  border: 1px solid rgba(255,255,255,0.2);
  padding: 13px 26px;
  border-radius: 100px;
  font-family: var(--ff-body);
  font-weight: 500;
  font-size: 14px;
  cursor: pointer;
  transition: background var(--transition), color var(--transition);
}
.h-btn-ghost:hover { background: rgba(255,255,255,0.08); color: #fff; }

/* ── QUICK FILTERS ── */
.h-filters {
  padding: 20px 24px;
  display: flex; gap: 10px;
  overflow-x: auto; scrollbar-width: none;
  background: var(--white);
  border-bottom: 1.5px solid var(--bg2);
}
.h-filters::-webkit-scrollbar { display: none; }
.h-filter-pill {
  flex-shrink: 0;
  background: var(--bg2);
  border: none;
  border-radius: 100px;
  padding: 8px 18px;
  font-family: var(--ff-body);
  font-size: 13px;
  font-weight: 500;
  color: var(--ink2);
  cursor: pointer;
  transition: background var(--transition), color var(--transition);
  white-space: nowrap;
}
.h-filter-pill.active,
.h-filter-pill:hover {
  background: var(--ink);
  color: var(--white);
}

/* ── SECTION HEADING ── */
.h-section { padding: 36px 24px 0; }
.h-section-head {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 20px;
}
.h-section-label {
  display: flex; align-items: center; gap: 10px;
}
.h-section-label::before {
  content: '';
  display: block;
  width: 4px; height: 24px;
  background: var(--gold);
  border-radius: 4px;
}
.h-section-title {
  font-family: var(--ff-head);
  font-size: 22px;
  font-weight: 800;
  color: var(--ink);
  letter-spacing: -0.3px;
}
.h-section-sub {
  font-size: 12px;
  color: var(--ink3);
  margin-top: 1px;
  font-weight: 400;
}
.h-see-all {
  font-size: 13px;
  font-weight: 600;
  color: var(--gold);
  background: none;
  border: none;
  cursor: pointer;
  font-family: var(--ff-body);
  letter-spacing: 0.2px;
  transition: color var(--transition);
  padding: 0;
}
.h-see-all:hover { color: var(--ink); }

/* ── SCROLL TRACK ── */
.h-scroll-wrap { position: relative; }
.h-track {
  display: flex; gap: 14px;
  overflow-x: auto; scroll-snap-type: x mandatory;
  scrollbar-width: none;
  padding-bottom: 6px;
}
.h-track::-webkit-scrollbar { display: none; }
.h-track > * { scroll-snap-align: start; flex-shrink: 0; }
.h-arrow {
  position: absolute;
  right: -14px; top: 50%; transform: translateY(-50%);
  width: 38px; height: 38px;
  background: var(--ink);
  color: var(--white);
  border: none; border-radius: 50%;
  font-size: 16px; font-weight: 700;
  cursor: pointer; display: flex; align-items: center; justify-content: center;
  box-shadow: var(--shadow-lg);
  transition: background var(--transition), transform var(--transition);
  z-index: 5;
}
.h-arrow:hover { background: var(--gold); color: var(--ink); transform: translateY(-50%) scale(1.1); }

/* ── EVENT CARD ── */
.h-event-card {
  width: 220px;
  background: var(--card-bg);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow);
  cursor: pointer;
  transition: transform var(--transition), box-shadow var(--transition);
  border: 1.5px solid transparent;
}
.h-event-card:hover {
  transform: translateY(-5px) scale(1.01);
  box-shadow: var(--shadow-lg);
  border-color: var(--gold-lt);
}
.h-card-img-wrap {
  position: relative;
  height: 148px; overflow: hidden;
}
.h-card-img-wrap img {
  width: 100%; height: 100%;
  object-fit: cover; display: block;
  transition: transform 0.4s ease;
}
.h-event-card:hover .h-card-img-wrap img { transform: scale(1.07); }
.h-offer-badge {
  position: absolute; bottom: 8px; left: 8px;
  background: var(--red);
  color: #fff;
  font-size: 10px; font-weight: 700;
  letter-spacing: 0.3px;
  padding: 4px 10px;
  border-radius: 100px;
}
.h-card-body { padding: 12px 14px 14px; }
.h-card-sub {
  font-size: 10px; font-weight: 600;
  text-transform: uppercase; letter-spacing: 1.2px;
  color: var(--ink3); margin-bottom: 4px;
}
.h-card-title {
  font-family: var(--ff-head);
  font-size: 15px; font-weight: 700;
  color: var(--ink); margin-bottom: 6px; line-height: 1.3;
}
.h-card-footer {
  display: flex; align-items: center; justify-content: space-between;
}
.h-card-loc {
  font-size: 11px; color: var(--ink3);
  display: flex; align-items: center; gap: 3px;
}
.h-card-price {
  font-size: 12px; font-weight: 700; color: var(--gold);
  background: rgba(201,168,76,0.1);
  padding: 3px 9px; border-radius: 100px;
}

/* ── ARTIST CARD ── */
.h-artist-card {
  width: 100px;
  text-align: center;
  cursor: pointer;
}
.h-artist-ring {
  width: 80px; height: 80px;
  border-radius: 50%;
  overflow: hidden;
  margin: 0 auto 9px;
  border: 2.5px solid var(--bg2);
  transition: border-color var(--transition), transform var(--transition), box-shadow var(--transition);
  position: relative;
}
.h-artist-card:hover .h-artist-ring {
  border-color: var(--gold);
  transform: scale(1.06);
  box-shadow: 0 4px 18px rgba(201,168,76,0.3);
}
.h-artist-ring img {
  width: 100%; height: 100%;
  object-fit: cover; display: block;
}
.h-artist-name {
  font-family: var(--ff-head);
  font-size: 12px; font-weight: 700;
  color: var(--ink); line-height: 1.3;
}

/* ── PROMO BANNER ── */
.h-promo {
  margin: 36px 24px 0;
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow);
  position: relative;
  cursor: pointer;
}
.h-promo img {
  width: 100%; display: block;
  transition: transform 0.4s ease;
}
.h-promo:hover img { transform: scale(1.02); }
.h-promo-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(90deg, rgba(26,23,20,0.5) 0%, transparent 60%);
  display: flex; align-items: center; padding: 0 28px;
  pointer-events: none;
}
.h-promo-text {
  color: #fff;
}
.h-promo-text h3 {
  font-family: var(--ff-head);
  font-size: clamp(16px, 3vw, 28px);
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 6px;
}
.h-promo-text span {
  font-size: 12px;
  opacity: 0.75;
  background: var(--gold);
  color: var(--ink);
  padding: 3px 10px;
  border-radius: 100px;
  font-weight: 700;
}

/* ── DIVIDER ── */
.h-divider {
  margin: 36px 24px 0;
  display: flex; align-items: center; gap: 14px;
}
.h-divider-line {
  flex: 1; height: 1px;
  background: linear-gradient(90deg, transparent, var(--bg2), transparent);
}
.h-divider-icon {
  font-size: 16px; opacity: 0.5;
}

/* ── BOTTOM NAV ── */
.h-bottom-nav {
  position: fixed; bottom: 0; left: 0; right: 0;
  background: rgba(247,244,239,0.92);
  backdrop-filter: blur(20px);
  border-top: 1.5px solid var(--bg2);
  display: flex; justify-content: space-around;
  padding: 10px 0 14px;
  z-index: 100;
}
.h-nav-item {
  display: flex; flex-direction: column; align-items: center; gap: 3px;
  cursor: pointer;
  font-size: 10px; font-weight: 600;
  color: var(--ink3);
  font-family: var(--ff-body);
  transition: color var(--transition);
  padding: 2px 20px;
  letter-spacing: 0.3px;
}
.h-nav-item.active { color: var(--ink); }
.h-nav-item .h-nav-icon { font-size: 20px; }
.h-nav-item.active .h-nav-icon {
  filter: drop-shadow(0 2px 4px rgba(201,168,76,0.4));
}

/* ── FADE-IN ANIMATIONS ── */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}
.h-hero { animation: fadeUp 0.5s ease both; }
.h-section { animation: fadeUp 0.5s ease both; }
.h-section:nth-child(2) { animation-delay: 0.05s; }
.h-section:nth-child(3) { animation-delay: 0.1s; }
.h-section:nth-child(4) { animation-delay: 0.15s; }
`;

/* ─────────────────────────────────────────────
   DATA  (real images from the uploaded file)
───────────────────────────────────────────── */
const venueData = [
    { id: 1, image: "https://media.insider.in/image/upload/c_crop,g_custom/v1769069655/uh7wxbx3ber0pir6guca.png", title: "Qutub Minar", sub: "Multiple slots", loc: "Delhi/NCR", price: "₹35 Onwards" },
    { id: 2, image: "https://media.insider.in/image/upload/c_crop,g_custom/v1769064241/zboe4y1vian0uv6pwfjp.png", title: "Humayun's Tomb", sub: "Multiple slots", loc: "Delhi/NCR", price: "₹35 Onwards" },
    { id: 3, image: "https://media.insider.in/image/upload/c_crop,g_custom/v1769070792/twsnifmpf76rrhd1wwec.png", title: "Red Fort", sub: "Multiple slots", loc: "Delhi/NCR", price: "₹35 Onwards" },
    { id: 4, image: "https://media.insider.in/image/upload/c_crop,g_custom/v1767873676/ljmq5ykczuii1ovvcofp.png", title: "Agra Fort", sub: "Multiple slots", loc: "Agra", price: "₹35 Onwards" },
];

const artistData = [
    { id: 1, name: "Yo Yo Honey Singh", image: "https://media.insider.in/image/upload/c_crop,g_custom/v1736247838/fxx5ryeh7k9wtak2edxw.jpg" },
    { id: 2, name: "Karan Aujla", image: "https://media.insider.in/image/upload/c_crop,g_custom/v1756999925/m6gmdpmfdnpsrri6synm.png" },
    { id: 3, name: "Satinder Sartaaj", image: "https://media.insider.in/image/upload/c_crop,g_custom/v1755518929/on2luh3dqh1x7bevoylq.jpg" },
    { id: 4, name: "Jasmine Sandlas", image: "https://media.insider.in/image/upload/c_crop,g_custom/v1769146369/nua0uovqosdkfuk7fi4l.jpg" },
];

const activityData = [
    { id: 1, image: "https://media.insider.in/image/upload/c_crop,g_custom/v1769171459/ji5tng0iujye12w3yiwm.png", title: "F9 Go Karting", sub: "Daily, Multiple slots", loc: "Gurugram", price: "₹675 onwards", offer: "Buy 2 Get 1" },
    { id: 2, image: "https://media.insider.in/image/upload/c_crop,g_custom/v1753722146/ob5gbxbrrnqb3odttnd8.jpg", title: "Chokhi Dhani", sub: "Daily, 6 PM onwards", loc: "Sonipat", price: "₹700 onwards", offer: "Flat 20% off" },
    { id: 3, image: "https://media.insider.in/image/upload/c_crop,g_custom/v1769069655/uh7wxbx3ber0pir6guca.png", title: "Smaaash", sub: "Gaming & Bowling", loc: "Gurugram", price: "₹500 onwards" },
];

const filters = ["All", "Tonight", "This Weekend", "Music", "Heritage", "Activities", "Food"];
// const navItems = [
//     { id: "home", icon: "🏠", label: "Home" },
//     { id: "events", icon: "🎉", label: "Events" },
//     { id: "movies", icon: "🎬", label: "Movies" },
//     { id: "explore", icon: "🗺️", label: "Explore" },
//     { id: "profile", icon: "👤", label: "You" },
// ];

/* ─────────────────────────────────────────────
   SUB-COMPONENTS
───────────────────────────────────────────── */
const EventCard = ({ image, title, sub, loc, price, offer }) => (
    <div className="h-event-card">
        <div className="h-card-img-wrap">
            <img src={image} alt={title} loading="lazy" />
            {offer && <div className="h-offer-badge">{offer}</div>}
        </div>
        <div className="h-card-body">
            <div className="h-card-sub">{sub}</div>
            <div className="h-card-title">{title}</div>
            <div className="h-card-footer">
                <span className="h-card-loc">📍 {loc}</span>
                <span className="h-card-price">{price}</span>
            </div>
        </div>
    </div>
);

const ArtistCard = ({ image, name }) => (
    <div className="h-artist-card">
        <div className="h-artist-ring">
            <img src={image} alt={name} loading="lazy" />
        </div>
        <div className="h-artist-name">{name}</div>
    </div>
);

const SectionHead = ({ title, sub, onScroll }) => (
    <div className="h-section-head">
        <div>
            <div className="h-section-label">
                <div className="h-section-title">{title}</div>
            </div>
            {sub && <div className="h-section-sub">{sub}</div>}
        </div>
        <button className="h-see-all" onClick={onScroll}>See all →</button>
    </div>
);

/* ─────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────── */
const Home = () => {
    const venueRef = useRef(null);
    const artistRef = useRef(null);
    const activityRef = useRef(null);
    const [activeFilter, setActiveFilter] = useState("All");
    const [activeNav, setActiveNav] = useState("home");

    const scroll = (ref) => {
        ref.current?.scrollBy({ left: 280, behavior: "smooth" });
    };

    return (
        <>
            <style>{CSS}</style>
            <div className="h-root">

                {/* TOP BAR */}
                <header className="h-topbar">
                    <div className="h-logo">district<em>.</em></div>
                    <div className="h-search">🔍&nbsp; Search events, venues…</div>
                    <button className="h-loc-btn">
                        <span className="h-loc-dot" />
                        Delhi/NCR
                    </button>
                </header>

                {/* HERO */}
                <div className="h-hero">
                    <div className="h-hero-tag">🔥 What's Hot This Week</div>
                    <h1>Your City,<br /><span>Alive Tonight.</span></h1>
                    <p>Concerts, heritage walks, food trails & more — handpicked for your district every single day.</p>
                    <div className="h-hero-actions">
                        <button className="h-btn-gold">Explore Now</button>
                        <button className="h-btn-ghost">View on Map</button>
                    </div>
                </div>

                {/* FILTERS */}
                <div className="h-filters">
                    {filters.map(f => (
                        <button
                            key={f}
                            className={`h-filter-pill${activeFilter === f ? " active" : ""}`}
                            onClick={() => setActiveFilter(f)}
                        >
                            {f}
                        </button>
                    ))}
                </div>

                {/* SECTION 1: TOP VENUES */}
                <section className="h-section">
                    <SectionHead
                        title="Explore Venues"
                        sub="Iconic spots near you"
                        onScroll={() => scroll(venueRef)}
                    />
                    <div className="h-scroll-wrap">
                        <div className="h-track" ref={venueRef}>
                            {venueData.map(v => <EventCard key={v.id} {...v} />)}
                        </div>
                        <button className="h-arrow" onClick={() => scroll(venueRef)} aria-label="scroll right">›</button>
                    </div>
                </section>

                {/* SECTION 2: ARTISTS */}
                <section className="h-section">
                    <SectionHead
                        title="Artists in Your District"
                        sub="Performing live near you"
                        onScroll={() => scroll(artistRef)}
                    />
                    <div className="h-scroll-wrap">
                        <div className="h-track" ref={artistRef}>
                            {artistData.map(a => <ArtistCard key={a.id} {...a} />)}
                        </div>
                        <button className="h-arrow" onClick={() => scroll(artistRef)} aria-label="scroll right">›</button>
                    </div>
                </section>

                {/* PROMO BANNER */}
                <div className="h-promo">
                    <img
                        src="https://b.zmtcdn.com/data/edition_assets/17650003473112.png"
                        alt="District Pass — exclusive deals"
                    />
                    <div className="h-promo-overlay">
                        <div className="h-promo-text">
                            <h3>District Pass<br />is here.</h3>
                            <span>Exclusive member deals</span>
                        </div>
                    </div>
                </div>

                {/* DIVIDER */}
                <div className="h-divider">
                    <div className="h-divider-line" />
                    <span className="h-divider-icon">✦</span>
                    <div className="h-divider-line" />
                </div>

                {/* SECTION 3: ACTIVITIES */}
                <section className="h-section">
                    <SectionHead
                        title="Crowd Favourite Activities"
                        sub="Trending experiences this week"
                        onScroll={() => scroll(activityRef)}
                    />
                    <div className="h-scroll-wrap">
                        <div className="h-track" ref={activityRef}>
                            {activityData.map(a => <EventCard key={a.id} {...a} />)}
                        </div>
                        <button className="h-arrow" onClick={() => scroll(activityRef)} aria-label="scroll right">›</button>
                    </div>
                </section>

                {/* BOTTOM NAV */}
                {/* <nav className="h-bottom-nav">
                    {navItems.map(n => (
                        <div
                            key={n.id}
                            className={`h-nav-item${activeNav === n.id ? " active" : ""}`}
                            onClick={() => setActiveNav(n.id)}
                        >
                            <span className="h-nav-icon">{n.icon}</span>
                            {n.label}
                        </div>
                    ))}
                </nav> */}

            </div>
        </>
    );
};

export default Home;