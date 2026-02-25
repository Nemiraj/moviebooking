import React, { useRef, useState } from "react";

/* ─── MOCK DATA ─── */
const venues = [
    { id: 1, image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400&q=80", title: "The Grand Arena", sub: "Live Music Venue", loc: "Downtown District", price: "From ₹299" },
    { id: 2, image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80", title: "Skyline Rooftop", sub: "Open Air Events", loc: "Midtown", price: "From ₹199" },
    { id: 3, image: "https://images.unsplash.com/photo-1501386761578-eaa54b8b0e86?w=400&q=80", title: "Neon Underground", sub: "Club & Bar", loc: "East Side", price: "From ₹499" },
    { id: 4, image: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=400&q=80", title: "The Amphitheatre", sub: "Outdoor Stage", loc: "Central Park", price: "From ₹149" },
    { id: 5, image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=80", title: "Jazz Cellar", sub: "Intimate Lounge", loc: "Old Quarter", price: "From ₹349" },
];

const artists = [
    { id: 1, name: "Priya Sharma", genre: "Pop", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80" },
    { id: 2, name: "Arjun Das", genre: "Electronic", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80" },
    { id: 3, name: "Meera Rao", genre: "Classical", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80" },
    { id: 4, name: "Kabir Singh", genre: "Hip-Hop", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80" },
    { id: 5, name: "Zoya Khan", genre: "Jazz", image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=200&q=80" },
    { id: 6, name: "Dev Anand", genre: "Rock", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80" },
];

const movies = [
    { id: 1, title: "Echoes of Dawn", info: "Drama · 2h 14m", image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=300&q=80" },
    { id: 2, title: "Neon Requiem", info: "Thriller · 1h 58m", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=300&q=80" },
    { id: 3, title: "The Last Frontier", info: "Action · 2h 32m", image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=300&q=80" },
    { id: 4, title: "Monsoon Letters", info: "Romance · 2h 5m", image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=300&q=80" },
    { id: 5, title: "Parallel Minds", info: "Sci-Fi · 2h 18m", image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=300&q=80" },
    { id: 6, title: "Wild Monsoon", info: "Adventure · 1h 47m", image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=300&q=80" },
];

const activities = [
    { id: 1, title: "Sunset Kayaking", sub: "Water Sports", loc: "Riverside Ghats", price: "₹799/person", offer: "30% OFF", image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=400&q=80" },
    { id: 2, title: "Heritage Walk", sub: "Cultural Tour", loc: "Old City", price: "₹299/person", offer: "POPULAR", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80" },
    { id: 3, title: "Rock Climbing", sub: "Adventure", loc: "Granite Hills", price: "₹1299/person", offer: "NEW", image: "https://images.unsplash.com/photo-1522163182402-834f871fd851?w=400&q=80" },
    { id: 4, title: "Pottery Workshop", sub: "Arts & Craft", loc: "Studio Quarter", price: "₹599/person", offer: "25% OFF", image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80" },
];

/* ─── STYLES ─── */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0a0a0f;
    --surface: #12121a;
    --surface2: #1a1a26;
    --border: rgba(255,255,255,0.08);
    --text: #f0eff8;
    --muted: #7c7b8e;
    --accent: #e8ff47;
    --accent2: #ff6b6b;
    --accent3: #6be4ff;
    --font-head: 'Syne', sans-serif;
    --font-body: 'DM Sans', sans-serif;
    --radius: 16px;
    --radius-sm: 10px;
  }

  body { background: var(--bg); color: var(--text); font-family: var(--font-body); }

  .dh-root {
    min-height: 100vh;
    background: var(--bg);
    overflow-x: hidden;
  }

  /* ── HERO HEADER ── */
  .dh-header {
    padding: 28px 32px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid var(--border);
  }
  .dh-logo {
    font-family: var(--font-head);
    font-size: 22px;
    font-weight: 800;
    letter-spacing: -0.5px;
    color: var(--text);
  }
  .dh-logo span { color: var(--accent); }
  .dh-district-pill {
    display: flex;
    align-items: center;
    gap: 8px;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 100px;
    padding: 8px 16px;
    font-size: 13px;
    color: var(--muted);
    cursor: pointer;
    transition: border-color 0.2s;
  }
  .dh-district-pill:hover { border-color: var(--accent); color: var(--text); }
  .dh-district-pill .dot {
    width: 8px; height: 8px;
    background: var(--accent);
    border-radius: 50%;
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.6; transform: scale(0.85); }
  }

  /* ── HERO BANNER ── */
  .dh-hero {
    margin: 24px 32px;
    border-radius: 24px;
    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
    padding: 48px 48px;
    position: relative;
    overflow: hidden;
    border: 1px solid var(--border);
  }
  .dh-hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse 60% 80% at 80% 50%, rgba(232,255,71,0.12) 0%, transparent 70%);
  }
  .dh-hero-label {
    display: inline-block;
    background: var(--accent);
    color: #000;
    font-family: var(--font-head);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    padding: 5px 12px;
    border-radius: 100px;
    margin-bottom: 16px;
  }
  .dh-hero h1 {
    font-family: var(--font-head);
    font-size: clamp(32px, 5vw, 52px);
    font-weight: 800;
    line-height: 1.1;
    letter-spacing: -1.5px;
    margin-bottom: 12px;
    position: relative;
    z-index: 1;
  }
  .dh-hero h1 em { font-style: normal; color: var(--accent); }
  .dh-hero p {
    color: rgba(240,239,248,0.6);
    font-size: 15px;
    max-width: 420px;
    line-height: 1.6;
    position: relative;
    z-index: 1;
    margin-bottom: 28px;
  }
  .dh-hero-btns { display: flex; gap: 12px; flex-wrap: wrap; position: relative; z-index: 1; }
  .btn-primary {
    background: var(--accent);
    color: #000;
    border: none;
    padding: 12px 24px;
    border-radius: 100px;
    font-family: var(--font-head);
    font-weight: 700;
    font-size: 14px;
    cursor: pointer;
    transition: transform 0.15s, box-shadow 0.15s;
  }
  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(232,255,71,0.3); }
  .btn-outline {
    background: transparent;
    color: var(--text);
    border: 1px solid var(--border);
    padding: 12px 24px;
    border-radius: 100px;
    font-family: var(--font-head);
    font-weight: 600;
    font-size: 14px;
    cursor: pointer;
    transition: border-color 0.15s, background 0.15s;
  }
  .btn-outline:hover { border-color: var(--accent); background: rgba(232,255,71,0.05); }
  .dh-hero-orb {
    position: absolute;
    right: -60px; top: -60px;
    width: 300px; height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(107,228,255,0.15) 0%, transparent 70%);
    pointer-events: none;
  }

  /* ── SECTION ── */
  .dh-section { padding: 40px 32px 0; }
  .dh-section-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    margin-bottom: 24px;
  }
  .dh-section-title {
    font-family: var(--font-head);
    font-size: 22px;
    font-weight: 800;
    letter-spacing: -0.5px;
  }
  .dh-section-title span {
    display: inline-block;
    width: 8px; height: 8px;
    background: var(--accent);
    border-radius: 50%;
    margin-right: 10px;
    vertical-align: middle;
  }
  .dh-see-all {
    font-size: 13px;
    color: var(--muted);
    cursor: pointer;
    text-decoration: none;
    transition: color 0.2s;
    font-family: var(--font-body);
  }
  .dh-see-all:hover { color: var(--accent); }

  /* ── SCROLL TRACK ── */
  .dh-scroll-wrap { position: relative; }
  .dh-scroll-track {
    display: flex;
    gap: 16px;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;
    padding-bottom: 4px;
  }
  .dh-scroll-track::-webkit-scrollbar { display: none; }
  .dh-scroll-track > * { scroll-snap-align: start; flex-shrink: 0; }
  .dh-scroll-btn {
    position: absolute;
    right: -16px; top: 50%; transform: translateY(-50%);
    width: 40px; height: 40px;
    background: var(--accent);
    color: #000;
    border: none;
    border-radius: 50%;
    font-size: 18px;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 4px 20px rgba(232,255,71,0.4);
    transition: transform 0.15s, box-shadow 0.15s;
    z-index: 10;
  }
  .dh-scroll-btn:hover { transform: translateY(-50%) scale(1.1); box-shadow: 0 6px 28px rgba(232,255,71,0.5); }

  /* ── VENUE CARD ── */
  .venue-card {
    width: 260px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    overflow: hidden;
    cursor: pointer;
    transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
  }
  .venue-card:hover {
    transform: translateY(-4px);
    border-color: rgba(232,255,71,0.3);
    box-shadow: 0 12px 40px rgba(0,0,0,0.4);
  }
  .venue-card-img {
    width: 100%; height: 150px;
    object-fit: cover;
    display: block;
  }
  .venue-card-body { padding: 14px 16px; }
  .venue-card-sub { font-size: 11px; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px; }
  .venue-card-title { font-family: var(--font-head); font-size: 15px; font-weight: 700; margin-bottom: 8px; }
  .venue-card-footer { display: flex; justify-content: space-between; align-items: center; }
  .venue-card-loc { font-size: 12px; color: var(--muted); display: flex; align-items: center; gap: 4px; }
  .venue-card-price { font-size: 12px; font-weight: 600; color: var(--accent); background: rgba(232,255,71,0.1); padding: 3px 10px; border-radius: 100px; }

  /* ── ARTIST CARD ── */
  .artist-card {
    width: 110px;
    text-align: center;
    cursor: pointer;
  }
  .artist-img-wrap {
    width: 88px; height: 88px;
    border-radius: 50%;
    overflow: hidden;
    margin: 0 auto 10px;
    border: 2px solid var(--border);
    transition: border-color 0.2s, transform 0.2s;
    position: relative;
  }
  .artist-card:hover .artist-img-wrap {
    border-color: var(--accent);
    transform: scale(1.05);
  }
  .artist-img-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .artist-name { font-family: var(--font-head); font-size: 13px; font-weight: 700; margin-bottom: 2px; }
  .artist-genre { font-size: 11px; color: var(--muted); }

  /* ── MOVIES GRID ── */
  .dh-movies-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
  }
  .movie-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    overflow: hidden;
    cursor: pointer;
    transition: transform 0.2s, border-color 0.2s;
  }
  .movie-card:hover { transform: translateY(-3px); border-color: rgba(107,228,255,0.3); }
  .movie-card img { width: 100%; height: 160px; object-fit: cover; display: block; }
  .movie-card-info { padding: 10px 12px; }
  .movie-card-title { font-family: var(--font-head); font-size: 13px; font-weight: 700; margin-bottom: 3px; }
  .movie-card-meta { font-size: 11px; color: var(--muted); }

  /* ── PROMO BANNER ── */
  .dh-promo {
    margin: 40px 32px 0;
    border-radius: 20px;
    background: linear-gradient(135deg, #0f0f1a, #1a0f2e);
    border: 1px solid var(--border);
    padding: 32px 36px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    flex-wrap: wrap;
    position: relative;
    overflow: hidden;
  }
  .dh-promo::before {
    content: '';
    position: absolute;
    left: -40px; top: -40px;
    width: 200px; height: 200px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255,107,107,0.15) 0%, transparent 70%);
  }
  .dh-promo-text { position: relative; z-index: 1; }
  .dh-promo-text h2 {
    font-family: var(--font-head);
    font-size: clamp(20px, 3vw, 28px);
    font-weight: 800;
    letter-spacing: -0.5px;
    margin-bottom: 6px;
  }
  .dh-promo-text h2 span { color: var(--accent2); }
  .dh-promo-text p { font-size: 14px; color: var(--muted); }
  .btn-promo {
    background: var(--accent2);
    color: #fff;
    border: none;
    padding: 13px 26px;
    border-radius: 100px;
    font-family: var(--font-head);
    font-weight: 700;
    font-size: 14px;
    cursor: pointer;
    position: relative; z-index: 1;
    transition: transform 0.15s, box-shadow 0.15s;
    flex-shrink: 0;
  }
  .btn-promo:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(255,107,107,0.35); }

  /* ── ACTIVITY CARD ── */
  .activity-card {
    width: 240px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    overflow: hidden;
    cursor: pointer;
    position: relative;
    transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
  }
  .activity-card:hover {
    transform: translateY(-4px);
    border-color: rgba(107,228,255,0.3);
    box-shadow: 0 12px 40px rgba(0,0,0,0.4);
  }
  .activity-card img { width: 100%; height: 140px; object-fit: cover; display: block; }
  .activity-offer {
    position: absolute;
    top: 10px; left: 10px;
    background: var(--accent2);
    color: #fff;
    font-family: var(--font-head);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.5px;
    padding: 4px 10px;
    border-radius: 100px;
  }
  .activity-card-body { padding: 14px 16px; }
  .activity-card-sub { font-size: 11px; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 4px; }
  .activity-card-title { font-family: var(--font-head); font-size: 14px; font-weight: 700; margin-bottom: 8px; }
  .activity-card-footer { display: flex; justify-content: space-between; align-items: center; }
  .activity-card-loc { font-size: 11px; color: var(--muted); }
  .activity-card-price { font-size: 12px; font-weight: 600; color: var(--accent3); }

  /* ── BOTTOM NAV ── */
  .dh-bottom-nav {
    position: sticky; bottom: 0;
    margin-top: 40px;
    background: rgba(10,10,15,0.85);
    backdrop-filter: blur(20px);
    border-top: 1px solid var(--border);
    display: flex;
    justify-content: space-around;
    padding: 12px 0 16px;
  }
  .nav-item {
    display: flex; flex-direction: column; align-items: center; gap: 4px;
    cursor: pointer; color: var(--muted);
    font-size: 10px; font-family: var(--font-body);
    transition: color 0.2s;
    padding: 4px 16px;
    border-radius: 12px;
  }
  .nav-item.active { color: var(--accent); }
  .nav-item:hover { color: var(--text); }
  .nav-icon { font-size: 20px; }
`;

/* ─── SUB-COMPONENTS ─── */
const VenueCard = ({ image, title, sub, loc, price }) => (
    <div className="venue-card">
        <img className="venue-card-img" src={image} alt={title} />
        <div className="venue-card-body">
            <div className="venue-card-sub">{sub}</div>
            <div className="venue-card-title">{title}</div>
            <div className="venue-card-footer">
                <span className="venue-card-loc">📍 {loc}</span>
                <span className="venue-card-price">{price}</span>
            </div>
        </div>
    </div>
);

const ArtistCard = ({ image, name, genre }) => (
    <div className="artist-card">
        <div className="artist-img-wrap">
            <img src={image} alt={name} />
        </div>
        <div className="artist-name">{name}</div>
        <div className="artist-genre">{genre}</div>
    </div>
);

const MovieCard = ({ image, title, info }) => (
    <div className="movie-card">
        <img src={image} alt={title} />
        <div className="movie-card-info">
            <div className="movie-card-title">{title}</div>
            <div className="movie-card-meta">{info}</div>
        </div>
    </div>
);

const ActivityCard = ({ image, title, sub, loc, price, offer }) => (
    <div className="activity-card">
        <img src={image} alt={title} />
        {offer && <div className="activity-offer">{offer}</div>}
        <div className="activity-card-body">
            <div className="activity-card-sub">{sub}</div>
            <div className="activity-card-title">{title}</div>
            <div className="activity-card-footer">
                <span className="activity-card-loc">📍 {loc}</span>
                <span className="activity-card-price">{price}</span>
            </div>
        </div>
    </div>
);

/* ─── MAIN COMPONENT ─── */
const DistrictHome = () => {
    const venueRef = useRef(null);
    const artistRef = useRef(null);
    const activityRef = useRef(null);
    const [activeNav, setActiveNav] = useState("home");

    const scroll = (ref) => {
        ref.current?.scrollBy({ left: 280, behavior: "smooth" });
    };

    const navItems = [
        { id: "home", icon: "🏠", label: "Home" },
        { id: "events", icon: "🎉", label: "Events" },
        { id: "movies", icon: "🎬", label: "Movies" },
        { id: "explore", icon: "🗺️", label: "Explore" },
        { id: "profile", icon: "👤", label: "Profile" },
    ];

    return (
        <>
            <style>{styles}</style>
            <div className="dh-root">
                {/* HEADER */}
                <div className="dh-header">
                    <div className="dh-logo">district<span>.</span></div>
                    <div className="dh-district-pill">
                        <div className="dot" />
                        Mumbai, MH
                    </div>
                </div>

                {/* HERO */}
                <div className="dh-hero">
                    <div className="dh-hero-orb" />
                    <div className="dh-hero-label">🔥 Trending Now</div>
                    <h1>Discover <em>Events</em><br />Near You</h1>
                    <p>From electrifying concerts to hidden pop-ups — find everything happening in your district tonight.</p>
                    <div className="dh-hero-btns">
                        <button className="btn-primary">Explore Events</button>
                        <button className="btn-outline">View on Map</button>
                    </div>
                </div>

                {/* SECTION 1: TOP VENUES */}
                <div className="dh-section">
                    <div className="dh-section-head">
                        <div className="dh-section-title"><span />Top Venues</div>
                        <a className="dh-see-all">See all →</a>
                    </div>
                    <div className="dh-scroll-wrap">
                        <div className="dh-scroll-track" ref={venueRef}>
                            {venues.map(v => <VenueCard key={v.id} {...v} />)}
                        </div>
                        <button className="dh-scroll-btn" onClick={() => scroll(venueRef)}>→</button>
                    </div>
                </div>

                {/* SECTION 2: ARTISTS */}
                <div className="dh-section">
                    <div className="dh-section-head">
                        <div className="dh-section-title"><span />Featured Artists</div>
                        <a className="dh-see-all">See all →</a>
                    </div>
                    <div className="dh-scroll-wrap">
                        <div className="dh-scroll-track" ref={artistRef}>
                            {artists.map(a => <ArtistCard key={a.id} {...a} />)}
                        </div>
                        <button className="dh-scroll-btn" onClick={() => scroll(artistRef)}>→</button>
                    </div>
                </div>

                {/* SECTION 3: TOP MOVIES GRID */}
                <div className="dh-section">
                    <div className="dh-section-head">
                        <div className="dh-section-title"><span />Now Showing</div>
                        <a className="dh-see-all">See all →</a>
                    </div>
                    <div className="dh-movies-grid">
                        {movies.map(m => <MovieCard key={m.id} {...m} />)}
                    </div>
                </div>

                {/* SECTION 4: PROMO BANNER */}
                <div className="dh-promo">
                    <div className="dh-promo-text">
                        <h2>Get <span>50% Off</span> Your<br />First Booking</h2>
                        <p>Use code DISTRICT50 · Valid for new users only</p>
                    </div>
                    <button className="btn-promo">Claim Offer</button>
                </div>

                {/* SECTION 5: ACTIVITIES */}
                <div className="dh-section">
                    <div className="dh-section-head">
                        <div className="dh-section-title"><span />Activities &amp; Offers</div>
                        <a className="dh-see-all">See all →</a>
                    </div>
                    <div className="dh-scroll-wrap">
                        <div className="dh-scroll-track" ref={activityRef}>
                            {activities.map(a => <ActivityCard key={a.id} {...a} />)}
                        </div>
                        <button className="dh-scroll-btn" onClick={() => scroll(activityRef)}>→</button>
                    </div>
                </div>

                {/* BOTTOM NAV */}
                <div className="dh-bottom-nav">
                    {navItems.map(n => (
                        <div
                            key={n.id}
                            className={`nav-item ${activeNav === n.id ? "active" : ""}`}
                            onClick={() => setActiveNav(n.id)}
                        >
                            <span className="nav-icon">{n.icon}</span>
                            {n.label}
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default DistrictHome;