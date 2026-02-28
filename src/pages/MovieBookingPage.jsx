import React, { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Heart, Play, ChevronLeft, Info, MapPin, Zap, Star } from "lucide-react";
import "./MovieBookingPage.css";

const DATES = [
    { day: "SUN", date: "01", fullDate: "2025-02-01" },
    { day: "MON", date: "02", fullDate: "2025-02-02" },
    { day: "TUE", date: "03", fullDate: "2025-02-03" },
    { day: "WED", date: "04", fullDate: "2025-02-04" },
    { day: "THU", date: "05", fullDate: "2025-02-05" },
    { day: "FRI", date: "06", fullDate: "2025-02-06" },
    { day: "SAT", date: "07", fullDate: "2025-02-07" },
];

const MovieBookingPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [movie, setMovie] = useState(null);
    const [cinemas, setCinemas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedDate, setSelectedDate] = useState(DATES[0]);
    const [likedCinemas, setLikedCinemas] = useState({});

    const fetchBookingData = useCallback(async () => {
        setLoading(true);
        try {
            const response = await fetch(
                `https://moviebooking-backend-6.onrender.com/api/movies/${id}/booking/?date=${selectedDate.fullDate}`
            );
            const data = await response.json();
            setMovie(data.movie);
            setCinemas(data.cinemas);
        } catch (error) {
            console.error("Error fetching booking data:", error);
        } finally {
            setLoading(false);
        }
    }, [id, selectedDate]);

    useEffect(() => { fetchBookingData(); }, [fetchBookingData]);

    const toggleLike = (e, cinemaId) => {
        e.stopPropagation();
        setLikedCinemas(prev => ({ ...prev, [cinemaId]: !prev[cinemaId] }));
    };

    if (loading && !movie) return <div className="page-loader"><span></span></div>;

    return (
        <div className="mb-booking-view">
            {/* 1. IMMERSIVE HERO */}
            <div className="mb-hero">
                <div className="mb-hero-bg">
                    <img src={movie?.poster} alt="" />
                    <div className="mb-hero-overlay"></div>
                </div>

                <div className="mb-hero-content">
                    <button onClick={() => navigate(-1)} className="mb-back-circle">
                        <ChevronLeft size={24} />
                    </button>

                    <div className="mb-hero-main">
                        <div className="mb-poster-card">
                            <img src={movie?.poster} alt={movie?.title} />
                            <div className="mb-play-trigger"><Play fill="white" /></div>
                        </div>
                        <div className="mb-movie-details">
                            <div className="mb-rating-row">
                                <span className="mb-stars"><Star size={16} fill="#FFC107" color="#FFC107" /> 8.4/10</span>
                                <span className="mb-votes">24.5K Votes</span>
                            </div>
                            <h1>{movie?.title}</h1>
                            <div className="mb-metadata">
                                <span>{movie?.language || "Hindi"} • 2D, IMAX</span>
                                <span className="mb-age">{movie?.age_rating || "UA16+"}</span>
                                <span>{movie?.duration || "2h 10m"}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. STICKY INTERFACE */}
            <div className="mb-interface-sticky">
                <div className="mb-date-scroller no-scrollbar">
                    {DATES.map((d) => (
                        <button
                            key={d.date}
                            className={`mb-date-pill ${selectedDate.date === d.date ? "active" : ""}`}
                            onClick={() => setSelectedDate(d)}
                        >
                            <span className="d-day">{d.day}</span>
                            <span className="d-num">{d.date}</span>
                        </button>
                    ))}
                </div>
                <div className="mb-filter-row">
                    <button className="mb-filter-chip active"><Zap size={14} /> Fast Booking</button>
                    <button className="mb-filter-chip">Recliners</button>
                    <button className="mb-filter-chip">IMAX</button>
                </div>
            </div>

            {/* 3. CINEMA GRID */}
            <main className="mb-cinema-section">
                <div className="mb-section-header">
                    <h2>Available Cinemas</h2>
                    <div className="mb-legend">
                        <span className="available">Available</span>
                        <span className="filling">Filling Fast</span>
                    </div>
                </div>

                <div className="mb-cinema-grid">
                    {cinemas.map((cinema) => (
                        <div key={cinema.id} className="mb-cinema-card">
                            <div className="mb-card-top">
                                <div className="mb-cinema-info">
                                    <h3>{cinema.name}</h3>
                                    <div className="mb-location">
                                        <MapPin size={12} />
                                        <span>{cinema.distance || "2.5 km"} • Sector 65</span>
                                    </div>
                                </div>
                                <Heart
                                    size={20}
                                    className={`mb-like ${likedCinemas[cinema.id] ? "liked" : ""}`}
                                    onClick={(e) => toggleLike(e, cinema.id)}
                                    fill={likedCinemas[cinema.id] ? "#f84464" : "none"}
                                />
                            </div>

                            <div className="mb-time-slots">
                                {cinema.showtimes.map((st, i) => (
                                    <div
                                        key={i}
                                        className={`mb-slot-wrapper ${st.status}`}
                                        onClick={() => navigate(`/book-seats/${id}/${st.id || i}`)}
                                    >
                                        <div className="mb-slot">
                                            <span className="time">{st.time}</span>
                                            <span className="screen">{st.label || "LASER"}</span>
                                        </div>
                                        <div className="mb-price-pop">₹280</div>
                                    </div>
                                ))}
                            </div>

                            {cinema.cancellation && (
                                <div className="mb-card-footer">
                                    <Info size={12} /> Free Cancellation Available
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default MovieBookingPage;