import React, { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeft, Clock, Plus, Minus, Phone, Tag, ShoppingBag, ShieldCheck, Info } from "lucide-react";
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
    --border: rgba(201,168,76,0.18);
    --text: #F0E6D0;
    --text-dim: rgba(240,230,208,0.45);
    --red: #C04A2E;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'DM Mono', monospace; }

  .order-page {
    min-height: 100vh;
    background: var(--bg);
    color: var(--text);
    padding-bottom: 120px;
  }

  /* HEADER */
  .bh {
    position: sticky; top: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 16px 32px;
    background: rgba(10,8,5,0.85);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
  }

  .back-btn {
    width: 40px; height: 40px;
    display: flex; align-items: center; justify-content: center;
    background: var(--gold-dim);
    border: 1px solid var(--border);
    border-radius: 10px;
    color: var(--gold);
    cursor: pointer;
  }

  .timer-box {
    display: flex; align-items: center; gap: 8px;
    font-size: 13px; font-weight: 500;
    padding: 6px 14px; border-radius: 20px;
    background: var(--surface2);
    border: 1px solid var(--border);
  }

  .timer-urgent { color: var(--red); border-color: var(--red); animation: pulse 1s infinite; }
  @keyframes pulse { 0% { opacity: 1; } 50% { opacity: 0.6; } 100% { opacity: 1; } }

  .container {
    max-width: 1100px; margin: 30px auto;
    display: grid; grid-template-columns: 1.6fr 1fr; gap: 32px;
    padding: 0 32px;
  }

  /* TICKET CARD */
  .ticket-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 20px;
    overflow: hidden;
    position: relative;
  }

  .ticket-header { padding: 24px; display: flex; gap: 24px; }
  .poster { width: 120px; height: 180px; border-radius: 12px; object-fit: cover; border: 1px solid var(--border); }
  
  .movie-info h2 { font-family: 'Cormorant Garamond', serif; font-size: 32px; font-weight: 500; color: var(--gold-light); margin-bottom: 4px; }
  .movie-info p { font-size: 11px; text-transform: uppercase; letter-spacing: 0.15em; color: var(--gold); margin-bottom: 16px; }

  .detail-row { display: grid; grid-template-columns: 1fr 1.5fr; gap: 12px; margin-bottom: 8px; font-size: 13px; }
  .detail-label { color: var(--text-dim); }
  .detail-value { color: var(--text); font-weight: 500; }

  /* TICKET DIVIDER (The "Punch" Effect) */
  .ticket-divider {
    height: 1px; border-top: 2px dashed var(--border); margin: 0 24px; position: relative;
  }
  .ticket-divider::before, .ticket-divider::after {
    content: ''; position: absolute; width: 30px; height: 30px;
    background: var(--bg); border: 1px solid var(--border); border-radius: 50%;
    top: 50%; transform: translateY(-50%);
  }
  .ticket-divider::before { left: -40px; }
  .ticket-divider::after { right: -40px; }

  .ticket-footer { padding: 24px; }

  /* SECTION CARDS */
  .section-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 20px; padding: 24px; margin-top: 24px;
  }
  .section-title { font-size: 11px; letter-spacing: 0.2em; color: var(--gold); text-transform: uppercase; margin-bottom: 20px; display: flex; align-items: center; gap: 8px; }

  /* F&B COUNTER */
  .fb-item { display: flex; align-items: center; justify-content: space-between; background: var(--surface2); padding: 16px; border-radius: 14px; }
  .counter { display: flex; align-items: center; gap: 16px; }
  .count-btn {
    width: 32px; height: 32px; border-radius: 8px; border: 1px solid var(--gold);
    background: transparent; color: var(--gold); cursor: pointer; display: flex; align-items: center; justify-content: center;
  }
  .count-btn:disabled { opacity: 0.3; cursor: not-allowed; }
  .count-btn:active { transform: scale(0.9); }

  /* CONTACT INPUT */
  .phone-input-group {
    display: flex; gap: 0; border: 1px solid var(--border); border-radius: 12px; overflow: hidden;
  }
  .country-code { padding: 14px; background: var(--surface2); border-right: 1px solid var(--border); font-size: 14px; color: var(--gold); }
  .phone-input { flex: 1; padding: 14px; background: transparent; border: none; color: var(--text); outline: none; font-size: 15px; }

  /* PRICING SIDEBAR */
  .pricing-card { position: sticky; top: 100px; background: var(--surface); border: 1px solid var(--gold); border-radius: 20px; padding: 28px; }
  .price-row { display: flex; justify-content: space-between; margin-bottom: 14px; font-size: 14px; color: var(--text-dim); }
  .price-row.total { border-top: 1px solid var(--border); padding-top: 18px; margin-top: 18px; color: var(--text); font-size: 18px; font-weight: 500; }
  .grand-total { font-family: 'Cormorant Garamond', serif; font-size: 36px; color: var(--gold-light); }

  .pay-btn {
    width: 100%; padding: 18px; background: var(--gold); color: #0A0805; border: none;
    border-radius: 12px; font-size: 13px; font-weight: 600; letter-spacing: 0.15em;
    text-transform: uppercase; cursor: pointer; transition: all 0.3s; margin-top: 24px;
  }
  .pay-btn:hover { background: var(--gold-light); transform: translateY(-2px); box-shadow: 0 10px 20px rgba(201,168,76,0.2); }

  @media (max-width: 900px) {
    .container { grid-template-columns: 1fr; padding: 16px; }
    .pricing-card { position: fixed; bottom: 0; left: 0; right: 0; z-index: 1000; border-radius: 20px 20px 0 0; padding: 20px; background: rgba(17,14,9,0.98); backdrop-filter: blur(20px); border: none; border-top: 1px solid var(--border); }
    .price-row:not(.total) { display: none; }
    .pay-btn { margin-top: 12px; }
  }
`;

const OrderReview = () => {
    const { bookingId } = useParams();
    const navigate = useNavigate();

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [foodCount, setFoodCount] = useState(0);
    const [phone, setPhone] = useState("");
    const [timer, setTimer] = useState(480);
    const [offerApplied, setOfferApplied] = useState(false);

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const res = await axios.get(`https://moviebooking-backend-6.onrender.com/api/orders/${bookingId}/`);
                setOrder(res.data);
                setTimer(res.data.timer_seconds || 480);
                setPhone(res.data.contact || "");
            } catch (err) { console.error(err); }
            finally { setLoading(false); }
        };
        fetchOrder();
    }, [bookingId]);

    useEffect(() => {
        const interval = setInterval(() => {
            setTimer(t => {
                if (t <= 1) { navigate(-1); return 0; }
                return t - 1;
            });
        }, 1000);
        return () => clearInterval(interval);
    }, [navigate]);

    const updateFood = async (val) => {
        const next = Math.max(0, foodCount + val);
        setFoodCount(next);
        try {
            const res = await axios.patch(`http://127.0.0.1:8000/api/orders/${bookingId}/update/`, { food_count: next });
            setOrder(prev => ({
                ...prev,
                pricing: { ...prev.pricing, foodPrice: res.data.food_price, total: res.data.total_amount }
            }));
        } catch (err) { console.error(err); }
    };

    const finalTotal = useMemo(() => {
        const base = parseFloat(order?.pricing?.total || 0);
        return offerApplied ? base - 50 : base;
    }, [order, offerApplied]);

    if (loading) return <div className="order-page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <style>{STYLES}</style>
        <p style={{ letterSpacing: '0.2em' }}>FETCHING RESERVATION...</p>
    </div>;

    return (
        <div className="order-page">
            <style>{STYLES}</style>

            <header className="bh">
                <button className="back-btn" onClick={() => navigate(-1)}><ChevronLeft size={20} /></button>
                <div className={`timer-box ${timer < 120 ? 'timer-urgent' : ''}`}>
                    <Clock size={14} />
                    <span>Expires in {Math.floor(timer / 60)}:{String(timer % 60).padStart(2, '0')}</span>
                </div>
            </header>

            <div className="container">
                <div className="main-content">
                    {/* THE LUX TICKET */}
                    <div className="ticket-card">
                        <div className="ticket-header">
                            <img src={order.poster} alt="" className="poster" />
                            <div className="movie-info">
                                <p>{order.venue}</p>
                                <h2>{order.title}</h2>
                                <p style={{ color: 'var(--text-dim)' }}>{order.language} • {order.format}</p>

                                <div className="detail-row">
                                    <span className="detail-label">Showtime</span>
                                    <span className="detail-value">{order.date} | {order.time}</span>
                                </div>
                                <div className="detail-row">
                                    <span className="detail-label">Seats</span>
                                    <span className="detail-value" style={{ color: 'var(--gold-light)' }}>{order.seats}</span>
                                </div>
                            </div>
                        </div>

                        <div className="ticket-divider"></div>

                        <div className="ticket-footer">
                            <div className="detail-row" style={{ marginBottom: 0 }}>
                                <span className="detail-label"><ShieldCheck size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} /> Booking ID</span>
                                <span className="detail-value">#{bookingId}</span>
                            </div>
                        </div>
                    </div>

                    {/* OFFERS */}
                    <div className="section-card" onClick={() => setOfferApplied(!offerApplied)} style={{ cursor: 'pointer', borderColor: offerApplied ? 'var(--gold)' : 'var(--border)' }}>
                        <div className="section-title"><Tag size={14} /> Exclusive Offers</div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <div style={{ fontWeight: 500, fontSize: '14px' }}>DISTRICT10</div>
                                <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>Apply to get ₹50 off on your first luxury booking</div>
                            </div>
                            <span style={{ color: 'var(--gold)', fontSize: '12px', fontWeight: 600 }}>{offerApplied ? 'REMOVE' : 'APPLY'}</span>
                        </div>
                    </div>

                    {/* F&B */}
                    <div className="section-card">
                        <div className="section-title"><ShoppingBag size={14} /> Cinema Concessions</div>
                        <div className="fb-item">
                            <div>
                                <div style={{ fontSize: '14px', fontWeight: 500 }}>Signature Popcorn Combo</div>
                                <div style={{ fontSize: '11px', color: 'var(--text-dim)' }}>Large Popcorn + 2 Coke (500ml)</div>
                            </div>
                            <div className="counter">
                                <button className="count-btn" onClick={() => updateFood(-1)} disabled={foodCount === 0}><Minus size={14} /></button>
                                <span style={{ minWidth: 20, textAlign: 'center' }}>{foodCount}</span>
                                <button className="count-btn" onClick={() => updateFood(1)}><Plus size={14} /></button>
                            </div>
                        </div>
                    </div>

                    {/* CONTACT */}
                    <div className="section-card">
                        <div className="section-title"><Phone size={14} /> Communication Details</div>
                        <div className="phone-input-group">
                            <span className="country-code">+91</span>
                            <input
                                className="phone-input"
                                type="tel"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                                placeholder="Enter mobile number"
                                maxLength={10}
                            />
                        </div>
                        <p style={{ fontSize: '10px', color: 'var(--text-dim)', marginTop: 12 }}>E-ticket and confirmation will be sent to this number via WhatsApp.</p>
                    </div>
                </div>

                {/* SIDEBAR */}
                <aside className="sidebar">
                    <div className="pricing-card">
                        <div className="section-title">Order Summary</div>
                        <div className="price-row">
                            <span>Tickets ({order.seats_count || 1})</span>
                            <span>₹{order.pricing?.basePrice?.toFixed(2)}</span>
                        </div>
                        <div className="price-row">
                            <span>Convenience Fee</span>
                            <span>₹{order.pricing?.bookingFee?.toFixed(2)}</span>
                        </div>
                        {order.pricing?.foodPrice > 0 && (
                            <div className="price-row">
                                <span>Concessions</span>
                                <span style={{ color: 'var(--gold)' }}>+ ₹{order.pricing.foodPrice.toFixed(2)}</span>
                            </div>
                        )}
                        {offerApplied && (
                            <div className="price-row" style={{ color: '#2E6E4E' }}>
                                <span>Discount</span>
                                <span>- ₹50.00</span>
                            </div>
                        )}

                        <div className="price-row total">
                            <span>Amount Payable</span>
                            <div style={{ textAlign: 'right' }}>
                                <div className="grand-total">₹{finalTotal.toFixed(2)}</div>
                            </div>
                        </div>

                        <button className="pay-btn" onClick={() => alert("Redirecting to Secure Gateway...")}>
                            Complete Payment
                        </button>

                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 16, opacity: 0.5, fontSize: '10px' }}>
                            <ShieldCheck size={12} /> Secure 256-bit SSL Encryption
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default OrderReview;