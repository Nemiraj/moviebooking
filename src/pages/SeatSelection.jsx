import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Info } from 'lucide-react';
import './SeatSelection.css'; // Create a CSS file for layout

const SeatSelection = () => {
    const { id: movieId, showtimeId } = useParams();
    const navigate = useNavigate();
    const [selectedSeats, setSelectedSeats] = useState([]);

    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
    const cols = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

    const toggleSeat = (seat) => {
        setSelectedSeats(prev =>
            prev.includes(seat) ? prev.filter(s => s !== seat) : [...prev, seat]
        );
    };

    const handleConfirm = async () => {
        if (selectedSeats.length === 0) return alert("Please select at least one seat");

        try {
            const response = await fetch('https://moviebooking-backend-6.onrender.com/api/orders/create/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    showtime_id: showtimeId,
                    seats: selectedSeats,
                })
            });
            const data = await response.json();

            if (response.ok) {
                // Navigate to the Review page with the dynamic booking ID from Django
                navigate(`/review/${data.booking_id}`);
            }
        } catch (error) {
            console.error("Error creating order:", error);
        }
    };

    return (
        <div className="seat-selection-page">
            <header className="seat-header">
                <button onClick={() => navigate(-1)}><ChevronLeft /></button>
                <div>
                    <h3>Select Seats</h3>
                    <p>Showtime ID: {showtimeId}</p>
                </div>
            </header>

            <div className="screen-container">
                <div className="screen-curve"></div>
                <p className="screen-text">All eyes this way please!</p>
            </div>

            <div className="seats-grid">
                {rows.map(row => (
                    <div key={row} className="seat-row">
                        <span className="row-label">{row}</span>
                        {cols.map(col => {
                            const seatId = `${row}${col}`;
                            const isSelected = selectedSeats.includes(seatId);
                            return (
                                <button
                                    key={seatId}
                                    className={`seat ${isSelected ? 'selected' : ''}`}
                                    onClick={() => toggleSeat(seatId)}
                                >
                                    {col}
                                </button>
                            );
                        })}
                    </div>
                ))}
            </div>

            <div className="seat-legend">
                <div className="item"><span className="box available"></span> Available</div>
                <div className="item"><span className="box selected"></span> Selected</div>
                <div className="item"><span className="box sold"></span> Sold</div>
            </div>

            <footer className="seat-footer">
                <div className="price-info">
                    <p>{selectedSeats.length} Seats Selected</p>
                    <h3>₹{selectedSeats.length * 280}</h3>
                </div>
                <button className="confirm-btn" onClick={handleConfirm}>
                    Book {selectedSeats.length} Seats
                </button>
            </footer>
        </div>
    );
};

export default SeatSelection;