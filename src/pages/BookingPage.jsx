import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, User, Info, Armchair } from 'lucide-react';
import axios from 'axios';

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=DM+Mono:wght@300;400;500&display=swap');

  :root {
    --gold: #C9A84C;
    --gold-light: #E8C97A;
    --gold-dim: rgba(201,168,76,0.12);
    --bg: #0A0805;
    --surface: #110E09;
    --surface2: #1A1610;
    --border: rgba(201,168,76,0.15);
    --text: #F0E6D0;
    --text-dim: rgba(240,230,208,0.4);
    --red: #C04A2E;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; -webkit-tap-highlight-color: transparent; }

  .bc { 
    min-height: 100vh;
    background: var(--bg);
    font-family: 'DM Mono', monospace;
    color: var(--text);
    padding-bottom: 120px;
  }

  /* Custom Scrollbar */
  .sp::-webkit-scrollbar { height: 2px; }
  .sp::-webkit-scrollbar-thumb { background: var(--border); }

  /* HEADER */
  .bh {
    position: sticky; top: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 16px 32px;
    background: rgba(10,8,5,0.85);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
  }

  .bh-left { display: flex; align-items: center; gap: 20px; }
  .back-btn {
    width: 42px; height: 42px;
    display: flex; align-items: center; justify-content: center;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    color: var(--gold);
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }
  .back-btn:hover { border-color: var(--gold); background: var(--gold-dim); transform: translateX(-2px); }

  .movie-meta h1 {
    font-family: 'Cormorant Garamond', serif;
    font-size: 24px;
    font-weight: 500;
    color: var(--text);
    line-height: 1.1;
  }
  .movie-meta p { font-size: 11px; color: var(--gold); letter-spacing: 0.1em; text-transform: uppercase; margin-top: 4px; opacity: 0.8; }

  /* SESSION PICKER */
  .sp {
    display: flex; align-items: center; gap: 24px;
    padding: 24px 32px;
    background: linear-gradient(to bottom, var(--surface), transparent);
    overflow-x: auto;
  }

  .date-chip {
    display: flex; flex-direction: column; align-items: center;
    padding: 12px 20px;
    border: 1px solid var(--gold);
    border-radius: 12px;
    background: var(--gold-dim);
    box-shadow: 0 0 20px rgba(201,168,76,0.05);
  }
  .date-chip span { font-size: 10px; letter-spacing: 0.2em; color: var(--gold); }
  .date-chip strong { font-size: 28px; font-family: 'Cormorant Garamond', serif; font-weight: 300; color: var(--gold-light); }

  .sessions-list { display: flex; gap: 12px; }
  .session-btn {
    padding: 12px 20px;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 12px;
    color: var(--text-dim);
    cursor: pointer;
    transition: all 0.25s;
    min-width: 90px;
  }
  .session-btn:hover { border-color: var(--gold); color: var(--text); }
  .session-btn.active {
    background: var(--gold);
    border-color: var(--gold);
    color: #0A0805;
    box-shadow: 0 4px 15px rgba(201,168,76,0.2);
  }
  .session-btn .time { font-size: 15px; font-weight: 600; display: block; }
  .session-btn .label { font-size: 9px; letter-spacing: 0.1em; opacity: 0.7; }

  /* SEAT GRID */
  .seat-grid { padding: 40px 24px; max-width: 1000px; margin: 0 auto; }
  
  .cat-header {
    font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase;
    color: var(--gold); padding: 15px 0; margin-bottom: 20px;
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
  }

  .seat-row { display: flex; align-items: center; justify-content: center; gap: 8px; margin-bottom: 10px; }
  .row-label { font-size: 11px; width: 24px; color: var(--text-dim); text-align: left; }

  .seats { display: flex; gap: 6px; }
  .aisle { width: 20px; }

  .seat {
    width: 34px; height: 30px;
    border-radius: 6px 6px 2px 2px;
    border: 1px solid rgba(201,168,76,0.1);
    background: var(--surface2);
    color: var(--text-dim);
    font-size: 10px;
    cursor: pointer;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
  }

  .seat::after {
    content: ''; position: absolute; bottom: 2px; left: 4px; right: 4px;
    height: 3px; background: rgba(0,0,0,0.2); border-radius: 10px;
  }

  .seat-available:hover {
    transform: translateY(-3px) scale(1.05);
    background: var(--gold-dim);
    border-color: var(--gold);
    color: var(--gold-light);
  }

  .seat-selected {
    background: var(--gold) !important;
    color: #0A0805 !important;
    border-color: var(--gold-light) !important;
    box-shadow: 0 4px 12px rgba(201,168,76,0.4);
    transform: translateY(-3px);
  }

  .seat-booked {
    background: #1a1a1a !important;
    opacity: 0.15;
    cursor: not-allowed;
    border: none;
  }

  /* SCREEN */
  .screen-container { margin: 60px auto 20px; perspective: 400px; width: 80%; }
  .screen-glow {
    height: 6px;
    background: var(--gold-light);
    border-radius: 50%;
    filter: blur(8px);
    box-shadow: 0 -10px 40px var(--gold);
    transform: rotateX(45deg);
  }
  .screen-label { text-align: center; font-size: 10px; letter-spacing: 0.5em; color: var(--text-dim); margin-top: 20px; }

  /* FOOTER */
  .booking-footer {
    position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%);
    width: calc(100% - 48px); max-width: 600px;
    display: flex; align-items: center; justify-content: space-between;
    padding: 20px 32px;
    background: rgba(26, 22, 16, 0.9);
    backdrop-filter: blur(16px);
    border: 1px solid var(--border);
    border-radius: 20px;
    z-index: 200;
    box-shadow: 0 20px 40px rgba(0,0,0,0.4);
    animation: slideUp 0.4s ease-out;
  }

  @keyframes slideUp {
    from { transform: translate(-50%, 100%); opacity: 0; }
    to { transform: translate(-50%, 0); opacity: 1; }
  }

  .price-info h3 { font-family: 'Cormorant Garamond', serif; font-size: 32px; color: var(--gold-light); }
  .price-info p { font-size: 12px; color: var(--text-dim); }

  .proceed-btn {
    padding: 16px 36px;
    background: var(--gold);
    color: #0A0805;
    border: none;
    border-radius: 14px;
    font-weight: 600;
    letter-spacing: 0.1em;
    cursor: pointer;
    transition: all 0.3s;
  }
  .proceed-btn:hover { background: var(--gold-light); box-shadow: 0 0 20px rgba(201,168,76,0.3); }

  @media (max-width: 600px) {
    .seat { width: 26px; height: 26px; font-size: 8px; }
    .bh { padding: 16px; }
    .movie-meta h1 { font-size: 18px; }
  }
`;

const SeatBooking = () => {
    const navigate = useNavigate();
    const { movieId, sessionId } = useParams();

    const [loading, setLoading] = useState(true);
    const [movie, setMovie] = useState(null);
    const [cinema, setCinema] = useState(null);
    const [sessions, setSessions] = useState([]);
    const [activeSession, setActiveSession] = useState(null);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [isProceeding, setIsProceeding] = useState(false);
    const [error, setError] = useState('');

    const CATEGORIES = useMemo(() => [
        { name: 'Executive Luxury', price: 350, rows: ['A', 'B'] },
        { name: 'Premium Classic', price: 250, rows: ['C', 'D', 'E', 'F'] },
        { name: 'Standard', price: 180, rows: ['G', 'H'] },
    ], []);

    const fetchData = useCallback(async () => {
        setLoading(true);
        const today = new Date().toISOString().split('T')[0];
        try {
            // Recommendation: In production, the backend should handle "find nearest showtime"
            const res = await axios.get(`https://moviebooking-backend-6.onrender.com/api/movies/${movieId}/booking/?date=${today}`);

            if (res.data.cinemas?.length > 0) {
                const mainCinema = res.data.cinemas[0];
                setMovie(res.data.movie);
                setCinema(mainCinema);
                setSessions(mainCinema.showtimes);

                const initialSession = sessionId
                    ? mainCinema.showtimes.find(s => String(s.id) === String(sessionId))
                    : mainCinema.showtimes[0];

                setActiveSession(initialSession || mainCinema.showtimes[0]);
            } else {
                setError('No showtimes found for this movie today.');
            }
        } catch (err) {
            setError('Unable to load seating plan. Please try again later.');
        } finally {
            setLoading(false);
        }
    }, [movieId, sessionId]);

    useEffect(() => { fetchData(); }, [fetchData]);

    // Critical: Clear selection when session changes
    const handleSessionChange = (session) => {
        if (activeSession?.id === session.id) return;
        setActiveSession(session);
        setSelectedSeats([]);
    };

    const toggleSeat = (row, col) => {
        const seatId = `${row}-${col}`;
        if (activeSession?.booked_seats?.includes(seatId)) return;

        setSelectedSeats(prev =>
            prev.includes(seatId) ? prev.filter(s => s !== seatId) : [...prev, seatId]
        );
    };

    const totalAmount = useMemo(() => {
        return selectedSeats.reduce((total, seatId) => {
            const row = seatId.split('-')[0];
            const cat = CATEGORIES.find(c => c.rows.includes(row));
            return total + (cat?.price || 0);
        }, 0);
    }, [selectedSeats, CATEGORIES]);

    const handleProceed = async () => {
        if (selectedSeats.length === 0 || isProceeding) return;
        setIsProceeding(true);
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/orders/create/', {
                showtime_id: activeSession.id,
                seats: selectedSeats
            });
            navigate(`/order-review/${response.data.booking_id}`);
        } catch (err) {
            alert(err.response?.data?.error || "Reservation failed. Please try again.");
        } finally {
            setIsProceeding(false);
        }
    };

    if (loading) return (
        <div className="bc" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <style>{STYLES}</style>
            <div style={{ textAlign: 'center' }}>
                <div className="date-chip" style={{ border: 'none', background: 'transparent' }}>
                    <strong style={{ fontSize: '40px' }}>...</strong>
                    <p style={{ letterSpacing: '0.2em', opacity: 0.5 }}>PREPARING SEATS</p>
                </div>
            </div>
        </div>
    );

    if (error) return (
        <div className="bc" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: '20px' }}>
            <style>{STYLES}</style>
            <Info color="var(--gold)" size={48} />
            <p style={{ opacity: 0.6 }}>{error}</p>
            <button className="back-btn" style={{ width: 'auto', padding: '0 20px' }} onClick={() => navigate(-1)}>Go Back</button>
        </div>
    );

    return (
        <div className="bc">
            <style>{STYLES}</style>

            <header className="bh">
                <div className="bh-left">
                    <button onClick={() => navigate(-1)} className="back-btn"><ChevronLeft size={20} /></button>
                    <div className="movie-meta">
                        <h1>{movie?.title}</h1>
                        <p>{cinema?.name} • {movie?.language}</p>
                    </div>
                </div>
                <div className="back-btn"><User size={18} /></div>
            </header>

            <div className="sp">
                <div className="date-chip">
                    <span>{new Date().toLocaleString('default', { month: 'short' }).toUpperCase()}</span>
                    <strong>{new Date().getDate()}</strong>
                </div>
                <div className="sessions-list">
                    {sessions.map(s => (
                        <button
                            key={s.id}
                            className={`session-btn ${activeSession?.id === s.id ? 'active' : ''}`}
                            onClick={() => handleSessionChange(s)}
                        >
                            <span className="time">{s.time}</span>
                            <span className="label">4K LASER</span>
                        </button>
                    ))}
                </div>
            </div>

            <main className="seat-grid">
                {CATEGORIES.map(cat => (
                    <div key={cat.name}>
                        <div className="cat-header">
                            <span>{cat.name}</span>
                            <span>₹{cat.price}</span>
                        </div>
                        {cat.rows.map(row => (
                            <div key={row} className="seat-row">
                                <span className="row-label">{row}</span>
                                <div className="seats">
                                    {[...Array(12)].map((_, i) => {
                                        const col = i + 1;
                                        const seatId = `${row}-${col}`;
                                        const isBooked = activeSession?.booked_seats?.includes(seatId);
                                        const isSelected = selectedSeats.includes(seatId);
                                        const isAisle = col === 3 || col === 9;

                                        return (
                                            <React.Fragment key={col}>
                                                {isAisle && <div className="aisle" />}
                                                <button
                                                    disabled={isBooked}
                                                    onClick={() => toggleSeat(row, col)}
                                                    className={`seat ${isBooked ? 'seat-booked' : 'seat-available'} ${isSelected ? 'seat-selected' : ''}`}
                                                >
                                                    {isBooked ? '' : col}
                                                </button>
                                            </React.Fragment>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                ))}

                <div className="screen-container">
                    <div className="screen-glow" />
                    <div className="screen-label">SCREEN THIS WAY</div>
                </div>
            </main>

            {selectedSeats.length > 0 && (
                <footer className="booking-footer">
                    <div className="price-info">
                        <h3>₹{totalAmount}</h3>
                        <p>{selectedSeats.length} Tickets Selected</p>
                    </div>
                    <button className="proceed-btn" onClick={handleProceed} disabled={isProceeding}>
                        {isProceeding ? "RESERVING..." : "CONFIRM SEATS"}
                    </button>
                </footer>
            )}
        </div>
    );
};

export default SeatBooking;