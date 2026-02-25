import React, { useState, useEffect, useCallback, memo } from "react";
import { useNavigate } from "react-router-dom";
import { Play, Star, ChevronRight, Info, Zap, Clock, ShieldCheck, Crown } from "lucide-react";

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=DM+Mono:wght@300;400;500&display=swap');

  :root {
    --gold: #C9A84C;
    --gold-light: #E8C97A;
    --gold-dim: rgba(201,168,76,0.12);
    --bg: #0A0805;
    --surface: #110E09;
    --surface2: #1A1610;
    --border: rgba(201,168,76,0.18);
    --text: #F0E6D0;
    --text-dim: rgba(240,230,208,0.45);
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  .movies-page {
    background: var(--bg);
    color: var(--text);
    font-family: 'DM Mono', monospace;
    min-height: 100vh;
    overflow-x: hidden;
  }

  /* 1. CINEMATIC HERO SLIDER */
  .hero-slider {
    position: relative;
    height: 85vh;
    width: 100%;
    overflow: hidden;
    background: #000;
  }

  .hero-slide {
    position: absolute;
    inset: 0;
    opacity: 0;
    transition: all 1s cubic-bezier(0.4, 0, 0.2, 1);
    display: flex;
    align-items: center;
    visibility: hidden;
  }

  .hero-slide.active {
    opacity: 1;
    visibility: visible;
    z-index: 10;
  }

  .hero-bg {
    position: absolute;
    inset: 0;
    z-index: 1;
  }

  .hero-bg img {
    width: 100%; height: 100%;
    object-fit: cover;
    filter: brightness(0.4) scale(1.05);
    transition: transform 10s linear;
  }
  .hero-slide.active .hero-bg img { transform: scale(1.15); }

  .overlay-gradient {
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 70% 50%, transparent, var(--bg) 90%),
                linear-gradient(to top, var(--bg) 5%, transparent 40%);
  }

  .hero-container {
    position: relative;
    z-index: 2;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 40px;
    display: flex;
    align-items: center;
    gap: 60px;
  }

  .hero-content { flex: 1; animation: slideIn 1s ease-out; }
  
  @keyframes slideIn {
    from { opacity: 0; transform: translateX(-40px); }
    to { opacity: 1; transform: translateX(0); }
  }

  .badge-trending {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: var(--gold-dim);
    border: 1px solid var(--gold);
    color: var(--gold-light);
    padding: 6px 14px;
    border-radius: 20px;
    font-size: 11px;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    margin-bottom: 24px;
  }

  .hero-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(40px, 6vw, 72px);
    font-weight: 500;
    line-height: 1.1;
    color: #fff;
    margin-bottom: 20px;
  }

  .hero-meta {
    display: flex;
    gap: 20px;
    align-items: center;
    font-size: 13px;
    color: var(--text-dim);
    margin-bottom: 32px;
  }

  .rating-pill {
    display: flex; align-items: center; gap: 6px;
    color: var(--gold); font-weight: 600; font-size: 15px;
  }

  .hero-desc {
    max-width: 500px;
    font-size: 14px;
    line-height: 1.6;
    color: var(--text-dim);
    margin-bottom: 40px;
  }

  .hero-actions { display: flex; gap: 16px; }

  .btn-primary {
    background: var(--gold);
    color: #0A0805;
    border: none;
    padding: 16px 36px;
    border-radius: 12px;
    font-weight: 600;
    letter-spacing: 0.1em;
    display: flex; align-items: center; gap: 10px;
    cursor: pointer;
    transition: all 0.3s;
  }

  .btn-primary:hover { background: var(--gold-light); transform: translateY(-2px); box-shadow: 0 10px 20px rgba(201,168,76,0.3); }

  .btn-glass {
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.1);
    color: #fff;
    padding: 16px 36px;
    border-radius: 12px;
    backdrop-filter: blur(10px);
    cursor: pointer;
    transition: 0.3s;
  }

  .hero-poster-wrap {
    width: 320px;
    height: 460px;
    border-radius: 20px;
    overflow: hidden;
    border: 1px solid var(--border);
    box-shadow: 0 40px 80px rgba(0,0,0,0.6);
    transform: perspective(1000px) rotateY(-10deg);
  }

  .hero-poster-wrap img { width: 100%; height: 100%; object-fit: cover; }

  /* 2. PREMIUM FILTERS */
  .filter-sticky-container {
    position: sticky;
    top: 0;
    z-index: 100;
    background: rgba(10,8,5,0.85);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--border);
    padding: 20px 0;
  }

  .filter-scroll {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 40px;
    display: flex;
    gap: 12px;
    overflow-x: auto;
  }
  .filter-scroll::-webkit-scrollbar { display: none; }

  .filter-pill {
    padding: 10px 24px;
    border-radius: 30px;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--text-dim);
    cursor: pointer;
    transition: 0.3s;
    font-size: 13px;
    white-space: nowrap;
  }

  .filter-pill.active {
    border-color: var(--gold);
    background: var(--gold-dim);
    color: var(--gold);
  }

  /* 3. MOVIE GRID */
  .content-container {
    max-width: 1200px;
    margin: 60px auto;
    padding: 0 40px;
  }

  .grid-header {
    display: flex; justify-content: space-between; align-items: flex-end;
    margin-bottom: 40px;
  }

  .grid-header h2 {
    font-family: 'Cormorant Garamond', serif;
    font-size: 42px;
    font-weight: 500;
    color: var(--gold-light);
  }

  .view-all {
    display: flex; align-items: center; gap: 8px;
    color: var(--gold); font-size: 12px; font-weight: 600;
    text-transform: uppercase; cursor: pointer; background: none; border: none;
  }

  .movie-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 40px;
  }

  .movie-card {
    cursor: pointer;
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }

  .poster-container {
    position: relative;
    aspect-ratio: 2/3;
    border-radius: 16px;
    overflow: hidden;
    border: 1px solid var(--border);
    margin-bottom: 16px;
  }

  .poster-container img {
    width: 100%; height: 100%; object-fit: cover;
    transition: transform 0.6s;
  }

  .movie-card:hover { transform: translateY(-12px); }
  .movie-card:hover img { transform: scale(1.1); }
  .movie-card:hover .poster-container { border-color: var(--gold); box-shadow: 0 20px 40px rgba(0,0,0,0.4); }

  .card-glass-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(10,8,5,0.9) 0%, transparent 60%);
    display: flex; flex-direction: column; justify-content: flex-end;
    padding: 20px;
    opacity: 0; transition: 0.3s;
  }
  .movie-card:hover .card-glass-overlay { opacity: 1; }

  .card-rating {
    position: absolute; top: 12px; right: 12px;
    background: rgba(0,0,0,0.7); backdrop-filter: blur(8px);
    border: 1px solid var(--border); padding: 4px 8px; border-radius: 8px;
    color: var(--gold); font-size: 11px; display: flex; align-items: center; gap: 4px;
  }

  .card-info h3 { font-size: 17px; font-weight: 500; margin-bottom: 6px; }
  .card-info p { font-size: 12px; color: var(--text-dim); }

  /* 4. FAQ */
  .faq-section { margin-top: 120px; border-top: 1px solid var(--border); padding-top: 80px; }
  .faq-header { display: flex; align-items: center; gap: 16px; margin-bottom: 40px; }
  .faq-header h2 { font-family: 'Cormorant Garamond', serif; font-size: 36px; }

  .faq-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }

  .faq-card {
    background: var(--surface); border: 1px solid var(--border);
    padding: 24px; border-radius: 16px; cursor: pointer; transition: 0.3s;
  }
  .faq-card:hover { border-color: var(--gold); background: var(--surface2); }
  .faq-q { display: flex; justify-content: space-between; align-items: center; font-size: 15px; font-weight: 500; }
  .faq-a { max-height: 0; overflow: hidden; transition: 0.3s; font-size: 13px; color: var(--text-dim); line-height: 1.6; }
  .faq-card.open .faq-a { max-height: 200px; margin-top: 16px; }

  @media (max-width: 900px) {
    .hero-container { grid-template-columns: 1fr; text-align: center; justify-content: center; }
    .hero-poster-wrap { display: none; }
    .hero-actions { justify-content: center; }
    .faq-grid { grid-template-columns: 1fr; }
    .hero-slider { height: 70vh; }
  }
`;

const BASE_URL = "http://127.0.0.1:8000/api";
const FILTER_OPTIONS = ["All", "Hindi", "English", "Action", "Drama", "IMAX"];

const MoviesPage = () => {
    const navigate = useNavigate();

    const [spotlightMovies, setSpotlightMovies] = useState([]);
    const [filteredMovies, setFilteredMovies] = useState([]);
    const [seoContent, setSeoContent] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [activeFilter, setActiveFilter] = useState("All");

    const fetchData = useCallback(async () => {
        try {
            const [spotlightRes, seoRes, moviesRes] = await Promise.all([
                fetch(`${BASE_URL}/spotlight/`),
                fetch(`${BASE_URL}/seo/`),
                fetch(`${BASE_URL}/movies/`)
            ]);
            setSpotlightMovies(await spotlightRes.json());
            setSeoContent(await seoRes.json());
            setFilteredMovies(await moviesRes.json());
        } catch (err) {
            console.error("Fetch Error:", err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetchData(); }, [fetchData]);

    // Auto-slide Hero
    useEffect(() => {
        if (spotlightMovies.length <= 1) return;
        const interval = setInterval(() => {
            setCurrentSlide(s => (s + 1) % spotlightMovies.length);
        }, 8000);
        return () => clearInterval(interval);
    }, [spotlightMovies]);

    const handleFilter = async (tag) => {
        setActiveFilter(tag);
        try {
            const url = tag === "All" ? `${BASE_URL}/movies/` : `${BASE_URL}/movies/?tag=${tag}`;
            const res = await fetch(url);
            setFilteredMovies(await res.json());
        } catch (err) { console.error(err); }
    };

    if (loading) return (
        <div style={{ background: '#0A0805', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#C9A84C', letterSpacing: '0.4em' }}>
            <style>{STYLES}</style>
            CURATING CINEMATIC EXPERIENCE...
        </div>
    );

    return (
        <div className="movies-page">
            <style>{STYLES}</style>

            {/* 1. HERO SLIDER */}
            <section className="hero-slider">
                {spotlightMovies.map((movie, index) => (
                    <div key={movie.id} className={`hero-slide ${index === currentSlide ? "active" : ""}`}>
                        <div className="hero-bg">
                            <img src={movie.poster} alt="" />
                            <div className="overlay-gradient" />
                        </div>

                        <div className="hero-container">
                            <div className="hero-content">
                                <span className="badge-trending"><Crown size={14} /> Spotlight Première</span>
                                <h1 className="hero-title">{movie.title}</h1>
                                <div className="hero-meta">
                                    <span className="rating-pill"><Star size={16} fill="currentColor" /> 9.2</span>
                                    <span>{movie.genre || "Drama • Action"}</span>
                                    <span><Clock size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} /> 2h 45m</span>
                                </div>
                                <p className="hero-desc">{movie.info || "Experience a masterpiece in 4K Laser. Now playing in premium large formats across all luxury venues."}</p>
                                <div className="hero-actions">
                                    <button className="btn-primary" onClick={() => navigate(`/movies/${movie.id}`)}>
                                        <Play size={18} fill="currentColor" /> BOOK TICKETS
                                    </button>
                                    <button className="btn-glass">TRAILER</button>
                                </div>
                            </div>
                            <div className="hero-poster-wrap">
                                <img src={movie.poster} alt={movie.title} />
                            </div>
                        </div>
                    </div>
                ))}
            </section>

            {/* 2. FILTERS */}
            <div className="filter-sticky-container">
                <div className="filter-scroll">
                    {FILTER_OPTIONS.map(opt => (
                        <button
                            key={opt}
                            className={`filter-pill ${activeFilter === opt ? "active" : ""}`}
                            onClick={() => handleFilter(opt)}
                        >
                            {opt}
                        </button>
                    ))}
                </div>
            </div>

            <main className="content-container">
                {/* 3. MOVIE GRID */}
                <section className="movie-grid-section">
                    <div className="grid-header">
                        <h2>{activeFilter === "All" ? "Featured Movies" : `${activeFilter} Specials`}</h2>
                        <button className="view-all">View All <ChevronRight size={14} /></button>
                    </div>

                    <div className="movie-grid">
                        {filteredMovies.map(movie => (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
                    </div>
                </section>

                {/* 4. SEO / FAQ */}
                <section className="faq-section">
                    <div className="faq-header">
                        <Info size={28} style={{ color: 'var(--gold)' }} />
                        <h2>Concierge & Information</h2>
                    </div>
                    <div className="faq-grid">
                        {seoContent.map((item) => (
                            <AccordionItem key={item.id} title={item.title} content={item.content} />
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
};

const MovieCard = memo(({ movie }) => {
    const navigate = useNavigate();
    return (
        <div className="movie-card" onClick={() => navigate(`/movies/${movie.id}`)}>
            <div className="poster-container">
                <img src={movie.poster} alt={movie.title} loading="lazy" />
                <div className="card-rating"><Star size={10} fill="currentColor" /> 8.8</div>
                <div className="card-glass-overlay">
                    <div style={{ display: 'flex', gap: 6 }}>
                        <span style={{ fontSize: 9, padding: '2px 6px', border: '1px solid var(--gold)', borderRadius: 4, color: 'var(--gold)' }}>IMAX</span>
                        <span style={{ fontSize: 9, padding: '2px 6px', border: '1px solid #fff', borderRadius: 4 }}>4K</span>
                    </div>
                </div>
            </div>
            <div className="card-info">
                <h3>{movie.title}</h3>
                <p>{movie.language || "English"} • {movie.genre || "Action"}</p>
            </div>
        </div>
    );
});

const AccordionItem = ({ title, content }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className={`faq-card ${isOpen ? "open" : ""}`} onClick={() => setIsOpen(!isOpen)}>
            <div className="faq-q">
                <span dangerouslySetInnerHTML={{ __html: title }} />
                <span style={{ color: 'var(--gold)', transform: isOpen ? 'rotate(45deg)' : 'none', transition: '0.3s' }}>+</span>
            </div>
            <div className="faq-a" dangerouslySetInnerHTML={{ __html: content }} />
        </div>
    );
};

export default MoviesPage;