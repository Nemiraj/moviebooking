import React, { useState, useRef } from "react";

/* ─────────────────────────────────────────────
   STYLES
───────────────────────────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;0,900;1,700&family=Outfit:wght@300;400;500;600;700&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg:        #f7f4ef;
  --bg2:       #eeeae2;
  --white:     #ffffff;
  --ink:       #1a1714;
  --ink2:      #4a4540;
  --ink3:      #9a958e;
  --border:    #e8e4dc;
  --gold:      #c9a84c;
  --gold-lt:   rgba(201,168,76,0.12);
  --gold-md:   rgba(201,168,76,0.25);
  --accent:    #6444e4;
  --accent-lt: rgba(100,68,228,0.08);
  --red:       #c0392b;
  --red-lt:    rgba(192,57,43,0.09);
  --green:     #16803c;
  --green-lt:  rgba(22,128,60,0.09);
  --ff-head:   'Playfair Display', Georgia, serif;
  --ff-body:   'Outfit', sans-serif;
  --shadow-sm: 0 2px 8px rgba(26,23,20,0.07);
  --shadow:    0 4px 24px rgba(26,23,20,0.10);
  --shadow-lg: 0 12px 40px rgba(26,23,20,0.14);
  --radius:    16px;
  --radius-sm: 10px;
  --tr:        0.2s cubic-bezier(.4,0,.2,1);
}

body { font-family: var(--ff-body); background: var(--bg); color: var(--ink); }

/* ── PAGE ROOT ── */
.dn-root { min-height: 100vh; background: var(--bg); padding-bottom: 60px; }

/* ════════════════ HERO ════════════════ */
.dn-hero {
  position: relative; overflow: hidden;
  background: var(--ink);
  padding: 56px 32px 52px;
}
.dn-hero::before {
  content: '';
  position: absolute; inset: 0;
  background:
    radial-gradient(ellipse 60% 80% at 85% 40%, rgba(201,168,76,0.18) 0%, transparent 65%),
    radial-gradient(ellipse 40% 60% at 10% 80%, rgba(100,68,228,0.10) 0%, transparent 60%);
  pointer-events: none;
}
.dn-hero-inner { position: relative; z-index: 1; max-width: 600px; }
.dn-hero-eyebrow {
  display: inline-flex; align-items: center; gap: 8px;
  border: 1px solid rgba(201,168,76,0.4);
  color: var(--gold);
  font-size: 10.5px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase;
  padding: 5px 14px; border-radius: 100px; margin-bottom: 18px;
}
.dn-hero-eyebrow span { font-size: 14px; }
.dn-hero h1 {
  font-family: var(--ff-head);
  font-size: clamp(34px, 5.5vw, 60px);
  font-weight: 900; line-height: 1.08; letter-spacing: -2px;
  color: var(--white); margin-bottom: 14px;
}
.dn-hero h1 em { font-style: italic; color: var(--gold); }
.dn-hero-sub {
  font-size: 15px; color: rgba(255,255,255,0.55);
  line-height: 1.65; max-width: 440px; margin-bottom: 32px;
}
.dn-hero-actions { display: flex; gap: 12px; flex-wrap: wrap; }
.dn-btn-gold {
  background: var(--gold); color: var(--ink); border: none;
  padding: 12px 24px; border-radius: 100px;
  font-family: var(--ff-body); font-weight: 700; font-size: 14px; cursor: pointer;
  transition: transform var(--tr), box-shadow var(--tr);
}
.dn-btn-gold:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(201,168,76,0.4); }
.dn-btn-ghost {
  background: transparent; color: rgba(255,255,255,0.75);
  border: 1px solid rgba(255,255,255,0.2);
  padding: 12px 24px; border-radius: 100px;
  font-family: var(--ff-body); font-weight: 500; font-size: 14px; cursor: pointer;
  transition: background var(--tr), color var(--tr);
}
.dn-btn-ghost:hover { background: rgba(255,255,255,0.08); color: var(--white); }

/* Hero stats */
.dn-hero-stats {
  display: flex; gap: 32px; margin-top: 36px; flex-wrap: wrap;
}
.dn-stat { display: flex; flex-direction: column; gap: 2px; }
.dn-stat-val {
  font-family: var(--ff-head); font-size: 28px; font-weight: 800;
  color: var(--white); line-height: 1;
}
.dn-stat-val span { color: var(--gold); }
.dn-stat-label { font-size: 11px; color: rgba(255,255,255,0.45); letter-spacing: 0.5px; }

/* ════════════════ SEARCH + FILTERS ════════════════ */
.dn-toolbar {
  background: var(--white);
  border-bottom: 1.5px solid var(--border);
  padding: 16px 24px;
  display: flex; flex-direction: column; gap: 14px;
  position: sticky; top: 0; z-index: 100;
  box-shadow: var(--shadow-sm);
}
.dn-search-box {
  display: flex; align-items: center; gap: 10px;
  background: var(--bg); border: 1.5px solid var(--border); border-radius: var(--radius-sm);
  padding: 11px 16px;
  transition: border-color var(--tr), box-shadow var(--tr);
}
.dn-search-box:focus-within { border-color: var(--gold); box-shadow: 0 0 0 3px var(--gold-lt); }
.dn-search-input {
  flex: 1; border: none; background: none;
  font-family: var(--ff-body); font-size: 14px; color: var(--ink); outline: none;
}
.dn-search-input::placeholder { color: var(--ink3); }
.dn-search-icon { color: var(--ink3); flex-shrink: 0; }

.dn-filters { display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; padding-bottom: 2px; }
.dn-filters::-webkit-scrollbar { display: none; }
.dn-filter-pill {
  flex-shrink: 0; border: 1.5px solid var(--border); border-radius: 100px;
  padding: 7px 16px; background: none;
  font-family: var(--ff-body); font-size: 13px; font-weight: 500; color: var(--ink2);
  cursor: pointer; white-space: nowrap;
  transition: background var(--tr), color var(--tr), border-color var(--tr);
}
.dn-filter-pill:hover { border-color: var(--gold); background: var(--gold-lt); }
.dn-filter-pill.active { background: var(--ink); color: var(--white); border-color: var(--ink); }

/* ════════════════ SECTION ════════════════ */
.dn-section { padding: 36px 24px 0; }
.dn-section-head {
  display: flex; align-items: flex-end; justify-content: space-between;
  margin-bottom: 22px;
}
.dn-section-title-wrap { display: flex; flex-direction: column; gap: 3px; }
.dn-section-title {
  font-family: var(--ff-head); font-size: 22px; font-weight: 800;
  color: var(--ink); letter-spacing: -0.3px;
  display: flex; align-items: center; gap: 10px;
}
.dn-section-title::before {
  content: ''; display: block; width: 4px; height: 22px;
  background: var(--gold); border-radius: 4px; flex-shrink: 0;
}
.dn-section-sub { font-size: 13px; color: var(--ink3); padding-left: 14px; }
.dn-see-all {
  font-size: 13px; font-weight: 600; color: var(--gold);
  background: none; border: none; cursor: pointer;
  font-family: var(--ff-body); transition: color var(--tr); padding: 0;
}
.dn-see-all:hover { color: var(--ink); }

/* ── SCROLL TRACK ── */
.dn-scroll-wrap { position: relative; }
.dn-track {
  display: flex; gap: 16px; overflow-x: auto;
  scroll-snap-type: x mandatory; scrollbar-width: none; padding-bottom: 4px;
}
.dn-track::-webkit-scrollbar { display: none; }
.dn-track > * { scroll-snap-align: start; flex-shrink: 0; }
.dn-arrow {
  position: absolute; right: -14px; top: 50%; transform: translateY(-50%);
  width: 36px; height: 36px; border-radius: 50%;
  background: var(--ink); color: var(--white); border: none;
  font-size: 18px; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  box-shadow: var(--shadow); z-index: 5;
  transition: background var(--tr), transform var(--tr);
}
.dn-arrow:hover { background: var(--gold); color: var(--ink); transform: translateY(-50%) scale(1.1); }

/* ════════════════ RESTAURANT CARD ════════════════ */
.dn-rest-card {
  width: 240px; background: var(--white);
  border: 1.5px solid var(--border); border-radius: var(--radius);
  overflow: hidden; cursor: pointer;
  transition: transform var(--tr), box-shadow var(--tr), border-color var(--tr);
  box-shadow: var(--shadow-sm);
}
.dn-rest-card:hover {
  transform: translateY(-5px); box-shadow: var(--shadow-lg);
  border-color: var(--gold-md);
}
.dn-rest-img-wrap { position: relative; height: 152px; overflow: hidden; }
.dn-rest-img-wrap img {
  width: 100%; height: 100%; object-fit: cover; display: block;
  transition: transform 0.4s ease;
}
.dn-rest-card:hover .dn-rest-img-wrap img { transform: scale(1.07); }
.dn-rest-badge {
  position: absolute; top: 10px; left: 10px;
  font-size: 10px; font-weight: 700; padding: 4px 10px; border-radius: 100px;
}
.dn-rest-badge.offer { background: var(--red); color: #fff; }
.dn-rest-badge.new   { background: var(--green); color: #fff; }
.dn-rest-badge.top   { background: var(--gold); color: var(--ink); }
.dn-rest-fav {
  position: absolute; top: 10px; right: 10px;
  width: 30px; height: 30px; border-radius: 50%; background: rgba(255,255,255,0.9);
  display: flex; align-items: center; justify-content: center;
  font-size: 15px; cursor: pointer; border: none;
  transition: transform var(--tr), background var(--tr);
}
.dn-rest-fav:hover { transform: scale(1.15); background: #fff; }
.dn-rest-fav.active { color: var(--red); }
.dn-rest-body { padding: 13px 14px 15px; }
.dn-rest-cuisine {
  font-size: 10.5px; font-weight: 600; text-transform: uppercase;
  letter-spacing: 1.2px; color: var(--ink3); margin-bottom: 4px;
}
.dn-rest-name {
  font-family: var(--ff-head); font-size: 15px; font-weight: 700;
  color: var(--ink); margin-bottom: 6px; line-height: 1.3;
}
.dn-rest-meta {
  display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
}
.dn-rest-rating {
  display: flex; align-items: center; gap: 4px;
  background: var(--green-lt); color: var(--green);
  font-size: 12px; font-weight: 700; padding: 3px 8px; border-radius: 6px;
}
.dn-rest-rating span { font-size: 11px; }
.dn-rest-dot { width: 3px; height: 3px; border-radius: 50%; background: var(--border); }
.dn-rest-info { font-size: 12px; color: var(--ink3); }
.dn-rest-footer {
  display: flex; align-items: center; justify-content: space-between;
  margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--border);
}
.dn-rest-price { font-size: 12px; color: var(--ink2); font-weight: 500; }
.dn-rest-tag {
  font-size: 11px; font-weight: 600; color: var(--gold);
  background: var(--gold-lt); padding: 3px 9px; border-radius: 100px;
}

/* ════════════════ CUISINE CHIPS ════════════════ */
.dn-cuisine-grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 12px;
}
.dn-cuisine-chip {
  display: flex; flex-direction: column; align-items: center; gap: 10px;
  padding: 18px 12px; border-radius: var(--radius);
  background: var(--white); border: 1.5px solid var(--border);
  cursor: pointer; text-align: center;
  transition: border-color var(--tr), transform var(--tr), box-shadow var(--tr), background var(--tr);
}
.dn-cuisine-chip:hover {
  border-color: var(--gold); background: var(--gold-lt);
  transform: translateY(-3px); box-shadow: var(--shadow);
}
.dn-cuisine-chip.active { border-color: var(--ink); background: var(--ink); }
.dn-cuisine-chip.active .dn-cuisine-name { color: var(--white); }
.dn-cuisine-emoji { font-size: 28px; line-height: 1; }
.dn-cuisine-name { font-size: 12px; font-weight: 600; color: var(--ink2); }

/* ════════════════ OFFER BANNER ════════════════ */
.dn-offer-banner {
  margin: 36px 24px 0;
  background: linear-gradient(135deg, #1a0f0a 0%, #2d1a10 100%);
  border-radius: 20px; padding: 28px 32px;
  display: flex; align-items: center; justify-content: space-between;
  gap: 20px; flex-wrap: wrap; position: relative; overflow: hidden;
  border: 1px solid rgba(201,168,76,0.2);
}
.dn-offer-banner::before {
  content: '';
  position: absolute; right: -40px; top: -40px;
  width: 220px; height: 220px; border-radius: 50%;
  background: radial-gradient(circle, rgba(201,168,76,0.2) 0%, transparent 70%);
  pointer-events: none;
}
.dn-offer-text { position: relative; z-index: 1; }
.dn-offer-text h3 {
  font-family: var(--ff-head); font-size: clamp(18px, 3vw, 26px);
  font-weight: 800; color: var(--white); line-height: 1.2; margin-bottom: 6px;
}
.dn-offer-text h3 span { color: var(--gold); }
.dn-offer-text p { font-size: 13px; color: rgba(255,255,255,0.5); }
.dn-offer-code {
  background: rgba(201,168,76,0.15); border: 1px dashed var(--gold);
  border-radius: var(--radius-sm); padding: 8px 16px;
  font-size: 16px; font-weight: 700; color: var(--gold);
  letter-spacing: 2px; font-family: var(--ff-body);
  cursor: pointer; transition: background var(--tr);
  flex-shrink: 0;
}
.dn-offer-code:hover { background: rgba(201,168,76,0.25); }

/* ════════════════ FEATURE GRID ════════════════ */
.dn-feature-grid {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px;
}
.dn-feature-card {
  background: var(--white); border: 1.5px solid var(--border);
  border-radius: var(--radius); overflow: hidden; cursor: pointer;
  transition: transform var(--tr), box-shadow var(--tr), border-color var(--tr);
  box-shadow: var(--shadow-sm);
}
.dn-feature-card:hover { transform: translateY(-4px); box-shadow: var(--shadow); border-color: var(--gold-md); }
.dn-feature-card img { width: 100%; height: 130px; object-fit: cover; display: block; }
.dn-feature-card-body { padding: 12px 14px; }
.dn-feature-card-title { font-family: var(--ff-head); font-size: 14px; font-weight: 700; margin-bottom: 3px; }
.dn-feature-card-sub { font-size: 11px; color: var(--ink3); }

/* ════════════════ TOP PICKS LIST ════════════════ */
.dn-picks-list { display: flex; flex-direction: column; gap: 12px; }
.dn-pick-item {
  display: flex; align-items: center; gap: 14px;
  background: var(--white); border: 1.5px solid var(--border);
  border-radius: var(--radius-sm); padding: 12px 14px; cursor: pointer;
  transition: border-color var(--tr), box-shadow var(--tr), transform var(--tr);
}
.dn-pick-item:hover { border-color: var(--gold-md); box-shadow: var(--shadow-sm); transform: translateX(4px); }
.dn-pick-rank {
  font-family: var(--ff-head); font-size: 22px; font-weight: 900;
  color: var(--border); width: 32px; text-align: center; flex-shrink: 0;
}
.dn-pick-rank.top { color: var(--gold); }
.dn-pick-img {
  width: 60px; height: 60px; border-radius: var(--radius-sm);
  object-fit: cover; flex-shrink: 0;
}
.dn-pick-info { flex: 1; min-width: 0; }
.dn-pick-name { font-family: var(--ff-head); font-size: 15px; font-weight: 700; margin-bottom: 3px; }
.dn-pick-meta { font-size: 12px; color: var(--ink3); display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.dn-pick-rating {
  display: flex; align-items: center; gap: 3px;
  color: var(--green); font-weight: 700; font-size: 12px;
}
.dn-pick-right { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; flex-shrink: 0; }
.dn-pick-price { font-size: 12px; color: var(--ink2); font-weight: 500; }
.dn-pick-tag { font-size: 11px; font-weight: 600; color: var(--gold); background: var(--gold-lt); padding: 3px 9px; border-radius: 100px; }

/* ════════════════ EXPERIENCE CARDS ════════════════ */
.dn-exp-grid {
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px;
}
.dn-exp-card {
  border-radius: var(--radius); overflow: hidden; cursor: pointer;
  position: relative; min-height: 180px;
  transition: transform var(--tr), box-shadow var(--tr);
  box-shadow: var(--shadow-sm);
}
.dn-exp-card:hover { transform: scale(1.02); box-shadow: var(--shadow-lg); }
.dn-exp-card img { width: 100%; height: 100%; object-fit: cover; display: block; min-height: 180px; }
.dn-exp-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(to top, rgba(26,23,20,0.8) 0%, rgba(26,23,20,0.1) 60%);
  display: flex; flex-direction: column; justify-content: flex-end; padding: 18px;
}
.dn-exp-tag {
  font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px;
  color: var(--gold); margin-bottom: 6px;
}
.dn-exp-title {
  font-family: var(--ff-head); font-size: 17px; font-weight: 800;
  color: var(--white); line-height: 1.2; margin-bottom: 4px;
}
.dn-exp-sub { font-size: 12px; color: rgba(255,255,255,0.65); }

/* ════════════════ RESPONSIVE ════════════════ */
@media (max-width: 768px) {
  .dn-hero { padding: 40px 20px 36px; }
  .dn-hero-stats { gap: 20px; }
  .dn-section { padding: 28px 16px 0; }
  .dn-toolbar { padding: 14px 16px; }
  .dn-cuisine-grid { grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 10px; }
  .dn-feature-grid { grid-template-columns: repeat(2, 1fr); }
  .dn-offer-banner { padding: 22px 20px; margin: 28px 16px 0; }
}

@media (max-width: 480px) {
  .dn-feature-grid { grid-template-columns: 1fr 1fr; }
  .dn-exp-grid { grid-template-columns: 1fr; }
  .dn-rest-card { width: 200px; }
  .dn-hero h1 { letter-spacing: -1px; }
}

/* ── ANIMATIONS ── */
@keyframes dn-fadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}
.dn-hero        { animation: dn-fadeUp 0.4s ease both; }
.dn-section     { animation: dn-fadeUp 0.4s ease both; }
.dn-section:nth-child(3) { animation-delay: 0.05s; }
.dn-section:nth-child(4) { animation-delay: 0.1s; }
.dn-section:nth-child(5) { animation-delay: 0.15s; }
.dn-section:nth-child(6) { animation-delay: 0.2s; }
`;

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const cuisines = [
    { emoji: "🍛", name: "Indian" },
    { emoji: "🍕", name: "Italian" },
    { emoji: "🍣", name: "Japanese" },
    { emoji: "🥘", name: "Chinese" },
    { emoji: "🥗", name: "Healthy" },
    { emoji: "🍔", name: "American" },
    { emoji: "🫔", name: "Mexican" },
    { emoji: "🥐", name: "Café" },
];

const filters = ["All", "Pure Veg", "Non Veg", "Open Now", "Rooftop", "Fine Dining", "Casual", "Buffet", "Delivery"];

const featuredRestaurants = [
    {
        id: 1,
        name: "Bukhara",
        cuisine: "North Indian · Mughal",
        rating: 4.8, reviews: "2.1k",
        time: "35–45 min",
        price: "₹2,500 for two",
        tag: "Must Visit",
        badge: { type: "top", label: "Top Rated" },
        img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80",
    },
    {
        id: 2,
        name: "The Fatty Bao",
        cuisine: "Pan Asian · Modern",
        rating: 4.6, reviews: "1.4k",
        time: "25–35 min",
        price: "₹1,800 for two",
        tag: "Trending",
        badge: { type: "offer", label: "20% OFF" },
        img: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&q=80",
    },
    {
        id: 3,
        name: "Indian Accent",
        cuisine: "Modern Indian",
        rating: 4.9, reviews: "3.2k",
        time: "45–60 min",
        price: "₹4,500 for two",
        tag: "Award Winning",
        badge: { type: "top", label: "Michelin Star" },
        img: "https://images.unsplash.com/photo-1631292784640-2b24be784d5d?w=400&q=80",
    },
    {
        id: 4,
        name: "SodaBottleOpenerWala",
        cuisine: "Irani Café · Parsi",
        rating: 4.5, reviews: "987",
        time: "20–30 min",
        price: "₹900 for two",
        tag: "Popular",
        badge: { type: "new", label: "New" },
        img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&q=80",
    },
    {
        id: 5,
        name: "Olive Bar & Kitchen",
        cuisine: "Mediterranean · Italian",
        rating: 4.7, reviews: "1.8k",
        time: "40–55 min",
        price: "₹3,000 for two",
        tag: "Date Night",
        badge: { type: "offer", label: "15% OFF" },
        img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80",
    },
];

const topPicks = [
    { rank: 1, name: "Saravana Bhavan", meta: "South Indian · Pure Veg", rating: 4.7, reviews: "5.4k", price: "₹400 for two", tag: "Value Pick", img: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=120&q=80" },
    { rank: 2, name: "Khan Chacha", meta: "Mughal · Kebabs", rating: 4.6, reviews: "3.1k", price: "₹700 for two", tag: "Late Night", img: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=120&q=80" },
    { rank: 3, name: "Karim's", meta: "Old Delhi · Mughlai", rating: 4.5, reviews: "8.2k", price: "₹600 for two", tag: "Heritage", img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=120&q=80" },
    { rank: 4, name: "Moti Mahal", meta: "North Indian · Daryaganj", rating: 4.4, reviews: "2.7k", price: "₹900 for two", tag: "Iconic", img: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=120&q=80" },
    { rank: 5, name: "Café Lota", meta: "Indian Regional · Museum", rating: 4.6, reviews: "1.9k", price: "₹1,100 for two", tag: "Hidden Gem", img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=120&q=80" },
];

const experiences = [
    { tag: "Rooftop Dining", title: "Dining Under the Stars", sub: "6 venues · Delhi/NCR", img: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80" },
    { tag: "Live Music", title: "Dine & Groove Nights", sub: "Fri & Sat · From ₹999", img: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&q=80" },
    { tag: "Weekend Special", title: "Unlimited Brunch Buffet", sub: "12 restaurants · Sat–Sun", img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80" },
    { tag: "Private Dining", title: "Chef's Table Experience", sub: "By reservation only", img: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=600&q=80" },
];

const featureCards = [
    { title: "Breakfast & Brunch", sub: "18 spots open early", img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80" },
    { title: "Street Food Trails", sub: "Guided food walks", img: "https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?w=400&q=80" },
    { title: "Bakeries & Desserts", sub: "Satisfy your sweet tooth", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80" },
];

/* ─────────────────────────────────────────────
   ICONS
───────────────────────────────────────────── */
const SearchIcon = () => (
    <svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12.79 12.79L17 17M14.77 7.89C14.77 11.7 11.69 14.79 7.89 14.79C4.08 14.79 1 11.7 1 7.89C1 4.09 4.08 1 7.89 1C11.69 1 14.77 4.09 14.77 7.89Z" strokeLinecap="round" />
    </svg>
);

/* ─────────────────────────────────────────────
   SUB-COMPONENTS
───────────────────────────────────────────── */
const RestaurantCard = ({ data }) => {
    const [fav, setFav] = useState(false);
    return (
        <div className="dn-rest-card">
            <div className="dn-rest-img-wrap">
                <img src={data.img} alt={data.name} loading="lazy" />
                {data.badge && (
                    <div className={`dn-rest-badge ${data.badge.type}`}>{data.badge.label}</div>
                )}
                <button className={`dn-rest-fav${fav ? " active" : ""}`} onClick={e => { e.stopPropagation(); setFav(f => !f); }}>
                    {fav ? "❤️" : "🤍"}
                </button>
            </div>
            <div className="dn-rest-body">
                <div className="dn-rest-cuisine">{data.cuisine}</div>
                <div className="dn-rest-name">{data.name}</div>
                <div className="dn-rest-meta">
                    <div className="dn-rest-rating">
                        ★ <span>{data.rating}</span> ({data.reviews})
                    </div>
                    <div className="dn-rest-dot" />
                    <div className="dn-rest-info">{data.time}</div>
                </div>
                <div className="dn-rest-footer">
                    <span className="dn-rest-price">{data.price}</span>
                    <span className="dn-rest-tag">{data.tag}</span>
                </div>
            </div>
        </div>
    );
};

const SectionHead = ({ title, sub, onScroll }) => (
    <div className="dn-section-head">
        <div className="dn-section-title-wrap">
            <div className="dn-section-title">{title}</div>
            {sub && <div className="dn-section-sub">{sub}</div>}
        </div>
        <button className="dn-see-all" onClick={onScroll}>See all →</button>
    </div>
);

/* ─────────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────────── */
const DiningPage = () => {
    const [activeFilter, setActiveFilter] = useState("All");
    const [activeCuisine, setActiveCuisine] = useState(null);
    const [query, setQuery] = useState("");
    const featuredRef = useRef(null);

    const scroll = (ref) => ref.current?.scrollBy({ left: 280, behavior: "smooth" });

    return (
        <>
            <style>{CSS}</style>
            <div className="dn-root">

                {/* ══ HERO ══ */}
                <div className="dn-hero">
                    <div className="dn-hero-inner">
                        <div className="dn-hero-eyebrow"><span>🍽️</span> Dining in Gurugram</div>
                        <h1>Great Food,<br /><em>Unforgettable</em> Moments</h1>
                        <p className="dn-hero-sub">
                            From hole-in-the-wall dhabas to Michelin-starred kitchens — explore every flavour your city has to offer.
                        </p>
                        <div className="dn-hero-actions">
                            <button className="dn-btn-gold">Reserve a Table</button>
                            <button className="dn-btn-ghost">Browse All</button>
                        </div>
                        <div className="dn-hero-stats">
                            <div className="dn-stat">
                                <div className="dn-stat-val">2<span>k+</span></div>
                                <div className="dn-stat-label">Restaurants</div>
                            </div>
                            <div className="dn-stat">
                                <div className="dn-stat-val">48<span>+</span></div>
                                <div className="dn-stat-label">Cuisines</div>
                            </div>
                            <div className="dn-stat">
                                <div className="dn-stat-val">4.6<span>★</span></div>
                                <div className="dn-stat-label">Avg Rating</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ══ TOOLBAR ══ */}
                <div className="dn-toolbar">
                    <div className="dn-search-box">
                        <span className="dn-search-icon"><SearchIcon /></span>
                        <input
                            className="dn-search-input"
                            placeholder="Search restaurants, cuisines, dishes…"
                            value={query}
                            onChange={e => setQuery(e.target.value)}
                        />
                    </div>
                    <div className="dn-filters">
                        {filters.map(f => (
                            <button key={f}
                                className={`dn-filter-pill${activeFilter === f ? " active" : ""}`}
                                onClick={() => setActiveFilter(f)}>
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                {/* ══ CUISINES ══ */}
                <div className="dn-section">
                    <SectionHead title="Browse by Cuisine" sub="What are you craving today?" />
                    <div className="dn-cuisine-grid">
                        {cuisines.map(c => (
                            <div key={c.name}
                                className={`dn-cuisine-chip${activeCuisine === c.name ? " active" : ""}`}
                                onClick={() => setActiveCuisine(a => a === c.name ? null : c.name)}>
                                <span className="dn-cuisine-emoji">{c.emoji}</span>
                                <span className="dn-cuisine-name">{c.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ══ FEATURED RESTAURANTS ══ */}
                <div className="dn-section">
                    <SectionHead title="Featured Restaurants" sub="Handpicked for tonight" onScroll={() => scroll(featuredRef)} />
                    <div className="dn-scroll-wrap">
                        <div className="dn-track" ref={featuredRef}>
                            {featuredRestaurants.map(r => <RestaurantCard key={r.id} data={r} />)}
                        </div>
                        <button className="dn-arrow" onClick={() => scroll(featuredRef)}>›</button>
                    </div>
                </div>

                {/* ══ DINING EXPERIENCES ══ */}
                <div className="dn-section">
                    <SectionHead title="Dining Experiences" sub="Beyond just a meal" />
                    <div className="dn-exp-grid">
                        {experiences.map((e, i) => (
                            <div key={i} className="dn-exp-card">
                                <img src={e.img} alt={e.title} loading="lazy" />
                                <div className="dn-exp-overlay">
                                    <div className="dn-exp-tag">{e.tag}</div>
                                    <div className="dn-exp-title">{e.title}</div>
                                    <div className="dn-exp-sub">{e.sub}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ══ OFFER BANNER ══ */}
                <div className="dn-offer-banner">
                    <div className="dn-offer-text">
                        <h3>Flat <span>30% Off</span> Your First<br />Dine-in Booking</h3>
                        <p>Valid for new users · Min. booking ₹500</p>
                    </div>
                    <div className="dn-offer-code" title="Click to copy">DISTRICT30</div>
                </div>

                {/* ══ EXPLORE MORE ══ */}
                <div className="dn-section">
                    <SectionHead title="Explore More" sub="Discover hidden gems" />
                    <div className="dn-feature-grid">
                        {featureCards.map((c, i) => (
                            <div key={i} className="dn-feature-card">
                                <img src={c.img} alt={c.title} loading="lazy" />
                                <div className="dn-feature-card-body">
                                    <div className="dn-feature-card-title">{c.title}</div>
                                    <div className="dn-feature-card-sub">{c.sub}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ══ TOP PICKS ══ */}
                <div className="dn-section">
                    <SectionHead title="Top Picks This Week" sub="Most loved by locals" />
                    <div className="dn-picks-list">
                        {topPicks.map((p) => (
                            <div key={p.rank} className="dn-pick-item">
                                <div className={`dn-pick-rank${p.rank <= 3 ? " top" : ""}`}>#{p.rank}</div>
                                <img className="dn-pick-img" src={p.img} alt={p.name} loading="lazy" />
                                <div className="dn-pick-info">
                                    <div className="dn-pick-name">{p.name}</div>
                                    <div className="dn-pick-meta">
                                        <span className="dn-pick-rating">★ {p.rating}</span>
                                        <span>·</span>
                                        <span>{p.reviews} reviews</span>
                                        <span>·</span>
                                        <span>{p.meta}</span>
                                    </div>
                                </div>
                                <div className="dn-pick-right">
                                    <div className="dn-pick-price">{p.price}</div>
                                    <div className="dn-pick-tag">{p.tag}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </>
    );
};

export default DiningPage;