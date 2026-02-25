import React, { useState, useEffect, useRef } from "react";
import { NavLink, Link } from "react-router-dom";

/* ─────────────────────────────────────────────
   STYLES
───────────────────────────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Outfit:wght@300;400;500;600;700&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg:        #f7f4ef;
  --white:     #ffffff;
  --ink:       #1a1714;
  --ink2:      #4a4540;
  --ink3:      #9a958e;
  --border:    #e8e4dc;
  --gold:      #c9a84c;
  --gold-lt:   rgba(201,168,76,0.12);
  --accent:    #6444e4;
  --accent-lt: rgba(100,68,228,0.08);
  --green-lt:  rgba(22,163,74,0.08);
  --green:     #16a34a;
  --red-lt:    rgba(220,38,38,0.08);
  --ff-head:   'Playfair Display', Georgia, serif;
  --ff-body:   'Outfit', sans-serif;
  --shadow-sm: 0 1px 4px rgba(26,23,20,0.06);
  --shadow:    0 4px 24px rgba(26,23,20,0.10);
  --shadow-lg: 0 12px 48px rgba(26,23,20,0.18);
  --tr:        0.2s cubic-bezier(.4,0,.2,1);
  --radius:    14px;
  --radius-sm: 8px;
}

body { font-family: var(--ff-body); background: var(--bg); }

/* ════════════════ HEADER SHELL ════════════════ */
.nb-header {
  position: sticky; top: 0; z-index: 200;
  background: var(--white);
  border-bottom: 1.5px solid var(--border);
  box-shadow: var(--shadow-sm);
}
.nb-inner { max-width: 1280px; margin: 0 auto; padding: 0 24px; }

/* ── TOP ROW ── */
.nb-top { display: flex; align-items: center; height: 64px; }

/* ── BRAND ── */
.nb-brand { display: flex; align-items: center; flex-shrink: 0; }
.nb-logo {
  font-family: var(--ff-head); font-size: 22px; font-weight: 800;
  color: var(--ink); text-decoration: none; letter-spacing: -0.5px; line-height: 1;
}
.nb-logo em { font-style: normal; color: var(--gold); }
.nb-sep { width: 1px; height: 32px; background: var(--border); margin: 0 16px; flex-shrink: 0; }

.nb-loc-btn {
  display: flex; align-items: center; gap: 8px;
  background: none; border: 1.5px solid var(--border); border-radius: var(--radius-sm);
  padding: 6px 11px; cursor: pointer;
  transition: border-color var(--tr), background var(--tr); flex-shrink: 0; max-width: 180px;
}
.nb-loc-btn:hover { border-color: var(--gold); background: var(--gold-lt); }
.nb-loc-btn svg { color: var(--gold); flex-shrink: 0; }
.nb-loc-text { display: flex; flex-direction: column; text-align: left; line-height: 1.2; min-width: 0; }
.nb-loc-city { font-size: 13px; font-weight: 600; color: var(--ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.nb-loc-state { font-size: 10px; color: var(--ink3); font-weight: 400; }
.nb-loc-chevron { color: var(--ink3); font-size: 9px; margin-left: 2px; flex-shrink: 0; transition: transform var(--tr); }
.nb-loc-btn:hover .nb-loc-chevron { transform: rotate(180deg); }

/* ── DESKTOP NAV ── */
.nb-nav-wrap { flex: 1; overflow-x: auto; scrollbar-width: none; padding: 0 14px; }
.nb-nav-wrap::-webkit-scrollbar { display: none; }
.nb-nav-list { display: flex; align-items: center; gap: 2px; white-space: nowrap; }
.nb-nav-link {
  display: flex; align-items: center; gap: 6px;
  padding: 7px 11px; border-radius: var(--radius-sm);
  text-decoration: none; font-size: 13px; font-weight: 500; color: var(--ink2);
  transition: background var(--tr), color var(--tr); position: relative; flex-shrink: 0;
}
.nb-nav-link:hover { background: var(--accent-lt); color: var(--accent); }
.nb-nav-link.active { background: var(--accent-lt); color: var(--accent); font-weight: 600; }
.nb-nav-link.active::after {
  content: ''; position: absolute;
  bottom: -14px; left: 50%; transform: translateX(-50%);
  width: 18px; height: 2.5px; background: var(--accent); border-radius: 4px;
}
.nb-nav-icon { display: flex; align-items: center; justify-content: center; width: 18px; flex-shrink: 0; }

/* ── DESKTOP ACTIONS ── */
.nb-actions { display: flex; align-items: center; gap: 8px; flex-shrink: 0; margin-left: 10px; }
.nb-icon-btn {
  width: 36px; height: 36px; border-radius: 50%;
  border: 1.5px solid var(--border); background: none;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; text-decoration: none; color: var(--accent);
  transition: border-color var(--tr), background var(--tr), transform var(--tr);
}
.nb-icon-btn:hover { border-color: var(--accent); background: var(--accent-lt); transform: scale(1.06); }
.nb-avatar-btn {
  width: 36px; height: 36px; border-radius: 50%; border: none; background: var(--ink);
  display: flex; align-items: center; justify-content: center; cursor: pointer;
  transition: background var(--tr), transform var(--tr), box-shadow var(--tr);
}
.nb-avatar-btn:hover { background: var(--accent); transform: scale(1.06); box-shadow: 0 4px 14px rgba(100,68,228,0.35); }

/* ── HAMBURGER ── */
.nb-hamburger {
  display: none; flex-direction: column; justify-content: center; align-items: center; gap: 5px;
  width: 38px; height: 38px; background: none; border: 1.5px solid var(--border);
  border-radius: var(--radius-sm); cursor: pointer; flex-shrink: 0; margin-left: auto;
  transition: border-color var(--tr), background var(--tr);
}
.nb-hamburger:hover { border-color: var(--accent); background: var(--accent-lt); }
.nb-hamburger span {
  display: block; width: 18px; height: 1.8px; background: var(--ink);
  border-radius: 2px; transition: transform var(--tr), opacity var(--tr), width var(--tr);
  transform-origin: center;
}
.nb-hamburger.open span:nth-child(1) { transform: translateY(6.8px) rotate(45deg); }
.nb-hamburger.open span:nth-child(2) { opacity: 0; width: 0; }
.nb-hamburger.open span:nth-child(3) { transform: translateY(-6.8px) rotate(-45deg); }

/* ── SEARCH ROW (desktop) ── */
.nb-search-row { padding: 0 0 12px; }
.nb-search-link {
  display: flex; align-items: center; gap: 10px;
  background: var(--bg); border: 1.5px solid var(--border); border-radius: var(--radius);
  padding: 10px 18px; cursor: pointer; text-decoration: none;
  transition: border-color var(--tr), box-shadow var(--tr);
}
.nb-search-link:hover { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-lt); }
.nb-search-link span { font-size: 13.5px; color: var(--ink3); font-weight: 400; flex: 1; }
.nb-search-link kbd {
  font-size: 11px; color: var(--ink3); background: var(--white);
  border: 1px solid var(--border); border-radius: 5px; padding: 2px 7px; font-family: var(--ff-body);
}

/* ════════════════ MOBILE DRAWER ════════════════ */
.nb-drawer {
  display: none; border-top: 1.5px solid var(--border);
  overflow: hidden; max-height: 0;
  transition: max-height 0.3s cubic-bezier(.4,0,.2,1);
}
.nb-drawer.open { max-height: 600px; }

.nb-drawer-search {
  padding: 14px 16px 10px; border-bottom: 1.5px solid var(--border);
}
.nb-drawer-search-link {
  display: flex; align-items: center; gap: 10px;
  background: var(--bg); border: 1.5px solid var(--border); border-radius: var(--radius-sm);
  padding: 10px 14px; text-decoration: none; color: var(--ink3);
  transition: border-color var(--tr);
}
.nb-drawer-search-link:hover { border-color: var(--accent); }
.nb-drawer-search-link span { font-size: 13px; flex: 1; }

.nb-drawer-nav {
  display: grid; grid-template-columns: repeat(4, 1fr);
  border-bottom: 1.5px solid var(--border);
}
.nb-drawer-link {
  display: flex; flex-direction: column; align-items: center; gap: 5px;
  padding: 14px 8px; text-decoration: none;
  font-size: 11px; font-weight: 500; color: var(--ink3);
  border-right: 1px solid var(--border);
  transition: background var(--tr), color var(--tr);
}
.nb-drawer-link:nth-child(4n) { border-right: none; }
.nb-drawer-link:nth-child(4) ~ .nb-drawer-link { border-top: 1px solid var(--border); }
.nb-drawer-link:hover { background: var(--accent-lt); color: var(--accent); }
.nb-drawer-link.active { background: var(--accent-lt); color: var(--accent); font-weight: 600; }

.nb-drawer-footer {
  display: flex; align-items: center; justify-content: space-between;
  padding: 14px 16px;
}
.nb-drawer-user {
  display: flex; align-items: center; gap: 10px;
  font-size: 13px; font-weight: 500; color: var(--ink2); cursor: pointer;
}
.nb-drawer-avatar {
  width: 32px; height: 32px; border-radius: 50%; background: var(--ink);
  display: flex; align-items: center; justify-content: center;
}

/* ════════════════ LOCATION MODAL ════════════════ */
.nb-overlay {
  position: fixed; inset: 0; z-index: 999;
  background: rgba(26,23,20,0.55); backdrop-filter: blur(6px);
  display: flex; align-items: flex-start; justify-content: center;
  padding-top: 60px; animation: nbFadeIn 0.18s ease;
}
@keyframes nbFadeIn { from { opacity:0; } to { opacity:1; } }

.nb-modal {
  background: var(--white); border-radius: 20px;
  width: min(540px, 94vw); max-height: 82vh;
  display: flex; flex-direction: column;
  box-shadow: var(--shadow-lg); overflow: hidden;
  animation: nbSlideUp 0.22s cubic-bezier(.4,0,.2,1);
}
@keyframes nbSlideUp {
  from { opacity:0; transform:translateY(18px); }
  to   { opacity:1; transform:translateY(0); }
}

.nb-modal-head {
  display: flex; align-items: center; justify-content: space-between;
  padding: 20px 22px 16px; border-bottom: 1.5px solid var(--border); flex-shrink: 0;
}
.nb-modal-title { font-family: var(--ff-head); font-size: 20px; font-weight: 800; color: var(--ink); }
.nb-modal-close {
  width: 32px; height: 32px; border-radius: 50%; border: 1.5px solid var(--border);
  background: none; font-size: 18px; line-height: 1; color: var(--ink3);
  cursor: pointer; display: flex; align-items: center; justify-content: center;
  transition: background var(--tr), color var(--tr), border-color var(--tr);
}
.nb-modal-close:hover { background: var(--ink); color: var(--white); border-color: var(--ink); }

.nb-modal-search {
  padding: 14px 22px; border-bottom: 1.5px solid var(--border); flex-shrink: 0;
}
.nb-modal-search-inner {
  display: flex; align-items: center; gap: 10px;
  background: var(--bg); border: 1.5px solid var(--border);
  border-radius: var(--radius-sm); padding: 10px 14px;
  transition: border-color var(--tr), box-shadow var(--tr);
}
.nb-modal-search-inner:focus-within { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-lt); }
.nb-modal-input {
  flex: 1; border: none; background: none;
  font-family: var(--ff-body); font-size: 14px; color: var(--ink); outline: none;
}
.nb-modal-input::placeholder { color: var(--ink3); }
.nb-modal-clear {
  background: none; border: none; color: var(--ink3); font-size: 17px;
  cursor: pointer; padding: 0; line-height: 1; display: flex; align-items: center;
  transition: color var(--tr);
}
.nb-modal-clear:hover { color: var(--ink); }

.nb-curr-loc {
  display: flex; align-items: center; gap: 12px;
  padding: 13px 22px; border-bottom: 1.5px solid var(--border);
  cursor: pointer; background: none; width: 100%;
  border-left: none; border-right: none; border-top: none;
  transition: background var(--tr); flex-shrink: 0; font-family: var(--ff-body);
}
.nb-curr-loc:hover { background: var(--accent-lt); }
.nb-curr-loc:disabled { opacity: 0.6; cursor: not-allowed; }
.nb-curr-loc-icon {
  width: 40px; height: 40px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.nb-curr-loc-icon.idle    { background: var(--accent-lt); color: var(--accent); }
.nb-curr-loc-icon.loading { background: var(--gold-lt); color: var(--gold); animation: nbSpin 1s linear infinite; }
.nb-curr-loc-icon.success { background: var(--green-lt); color: var(--green); }
.nb-curr-loc-icon.error   { background: var(--red-lt); color: #dc2626; }
@keyframes nbSpin { to { transform: rotate(360deg); } }
.nb-curr-loc-text { display: flex; flex-direction: column; gap: 1px; }
.nb-curr-loc-label { font-size: 14px; font-weight: 600; color: var(--accent); }
.nb-curr-loc-sub { font-size: 11px; color: var(--ink3); }

.nb-modal-body {
  overflow-y: auto; flex: 1; padding: 20px 22px;
  scrollbar-width: thin; scrollbar-color: var(--border) transparent;
}
.nb-modal-sec-title {
  font-size: 10.5px; font-weight: 700; text-transform: uppercase;
  letter-spacing: 1.5px; color: var(--ink3); margin-bottom: 14px;
}
.nb-modal-count { font-size: 12px; color: var(--ink3); margin-bottom: 12px; }

.nb-cities-grid {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 28px;
}
.nb-city-card {
  border-radius: var(--radius-sm); overflow: hidden; border: 2px solid transparent;
  cursor: pointer; aspect-ratio: 4/3; background: var(--bg); position: relative;
  transition: border-color var(--tr), transform var(--tr), box-shadow var(--tr);
}
.nb-city-card:hover { border-color: var(--gold); transform: translateY(-2px); box-shadow: var(--shadow); }
.nb-city-card.selected { border-color: var(--accent); }
.nb-city-card img { width: 100%; height: 100%; object-fit: cover; display: block; }
.nb-city-card-name {
  position: absolute; bottom: 0; left: 0; right: 0;
  padding: 5px 6px; background: linear-gradient(to top, rgba(26,23,20,0.65), transparent);
  color: #fff; font-size: 11px; font-weight: 600; text-align: center;
}

.nb-alpha-sticky {
  position: sticky; top: 0; background: var(--white); z-index: 2;
  padding: 12px 0; border-bottom: 1.5px solid var(--border);
  margin: 0 -22px 16px; padding-left: 22px; padding-right: 22px;
}
.nb-alpha-row { display: flex; flex-wrap: wrap; gap: 4px; }
.nb-alpha-btn {
  width: 26px; height: 24px; border-radius: 5px;
  border: 1.5px solid var(--border); background: none;
  font-size: 11px; font-weight: 600; color: var(--ink3); cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: background var(--tr), color var(--tr), border-color var(--tr);
  font-family: var(--ff-body);
}
.nb-alpha-btn:hover  { background: var(--bg); color: var(--ink); border-color: var(--ink3); }
.nb-alpha-btn.active { background: var(--ink); color: var(--white); border-color: var(--ink); }
.nb-alpha-btn:disabled { opacity: 0.22; cursor: default; }

.nb-all-cities { display: flex; flex-direction: column; gap: 1px; }
.nb-city-btn {
  background: none; border: none; text-align: left; font-family: var(--ff-body);
  font-size: 14px; color: var(--ink2); font-weight: 400; padding: 9px 12px;
  border-radius: var(--radius-sm); cursor: pointer;
  display: flex; align-items: center; justify-content: space-between;
  transition: background var(--tr), color var(--tr), padding-left var(--tr);
}
.nb-city-btn:hover { background: var(--accent-lt); color: var(--accent); font-weight: 500; padding-left: 16px; }
.nb-city-btn.selected { background: var(--accent-lt); color: var(--accent); font-weight: 600; }
.nb-empty { padding: 28px 0; text-align: center; color: var(--ink3); font-size: 14px; }
.nb-empty strong { display: block; font-size: 15px; color: var(--ink2); margin-bottom: 4px; }

/* ════════════════ BREAKPOINTS ════════════════ */

/* Tablet — compress, keep nav visible */
@media (max-width: 900px) {
  .nb-search-row  { display: none; }
  .nb-sep         { margin: 0 10px; }
  .nb-loc-btn     { padding: 5px 9px; gap: 6px; max-width: 150px; }
  .nb-nav-wrap    { padding: 0 8px; }
  .nb-nav-link    { padding: 6px 9px; font-size: 12px; gap: 5px; }
  .nb-actions     { gap: 6px; margin-left: 6px; }
}

/* Mobile — hamburger layout */
@media (max-width: 640px) {
  .nb-inner       { padding: 0 16px; }
  .nb-top         { height: 56px; }
  .nb-nav-wrap    { display: none; }
  .nb-actions     { display: none; }
  .nb-search-row  { display: none; }
  .nb-hamburger   { display: flex; }
  .nb-drawer      { display: block; }
  .nb-loc-state   { display: none; }
  .nb-logo        { font-size: 19px; }
  .nb-sep         { margin: 0 10px; }
  .nb-loc-btn     { max-width: 140px; }

  /* Modal slides up from bottom on mobile */
  .nb-overlay     { padding-top: 0; align-items: flex-end; }
  .nb-modal       { width: 100%; border-radius: 22px 22px 0 0; max-height: 92vh; }
  .nb-cities-grid { grid-template-columns: repeat(2, 1fr); }
}

/* Extra small */
@media (max-width: 380px) {
  .nb-sep         { display: none; }
  .nb-loc-btn     { max-width: 110px; }
  .nb-logo        { font-size: 17px; }
}
`;

/* ─────────────────────────────────────────────
   ICONS
───────────────────────────────────────────── */
const ForYouIcon = () => <svg width="18" height="16" viewBox="0 0 25 22" fill="none"><path d="M24.5008 13.625C24.5008 13.8571 24.4086 14.0796 24.2445 14.2437C24.0805 14.4078 23.8579 14.5 23.6258 14.5H21.8758V16.25C21.8758 16.4821 21.7836 16.7046 21.6195 16.8687C21.4555 17.0328 21.2329 17.125 21.0008 17.125C20.7688 17.125 20.5462 17.0328 20.3821 16.8687C20.218 16.7046 20.1258 16.4821 20.1258 16.25V14.5H18.3758C18.1438 14.5 17.9212 14.4078 17.7571 14.2437C17.593 14.0796 17.5008 13.8571 17.5008 13.625ZM21.3629 5.75L6.12583 20.987C5.79767 21.315 5.35273 21.4992 4.8888 21.4992C4.42487 21.4992 3.97992 21.315 3.65177 20.987L1.3877 18.7252C1.22516 18.5626 1.09614 18.3697 1.00825 18.1574C0.920278 17.945 0.875 17.7174 0.875 17.4876C0.875 17.2577 0.920278 17.0301 1.00825 16.8178C1.09614 16.6054 1.22516 16.4125 1.3877 16.25L16.6258 1.01297C17.8634 0.500265 18.0933 0.500265 18.5332 0.633514C19.101 1.01297L21.3629 3.27484" fill="currentColor" /></svg>;
const DiningIcon = () => <svg width="16" height="18" viewBox="0 0 21 23" fill="none"><path d="M4.75001 6.62504V1.37504C4.75001 1.14297 4.8422 0.920412 5.00629 0.756318C5.62501 0.500036 5.62501 0.500036 5.62501 0.500036C6.50001 1.37504 6.50001 6.62504 6.50001 6.62504ZM20.5 1.37504V21.5C20.5 22.375 19.625 22.375 19.625 22.375C18.75 22.375 18.75 21.5 18.75 21.5V16.25H13.5C12.625 15.375 12.625 15.375 12.625 15.375C12.6656 13.2791 13.4147 9.15379 19.2805 0.57113C20.5 1.37504 20.5 1.37504 20.5 1.37504ZM18.75 2.89535C14.5424 12.1288 14.4078 14.5 14.4078 14.5H18.75V2.89535" fill="currentColor" /></svg>;
const MoviesIcon = () => <svg width="18" height="17" viewBox="0 0 23 22" fill="none"><path d="M21.7512 9.37508H9.29232L21.095 6.25899C21.7466 5.2942 21.7162 5.18273 21.7162 5.18273L20.8237 1.90148C20.0115 0.856894 18.6997 0.684141 18.6997 0.684141L2.04295 5.08102C0.763977 6.52943 0.812478 7.20289 0.812478 7.20289L1.62623 10.202V19.8751C1.62623 21.6251 3.37623 21.6251 3.37623 21.6251H20.8762C22.6262 21.6251 22.6262 19.8751 22.6262 19.8751V10.2501C22.6262 9.37508 21.7512 9.37508 21.7512 9.37508ZM20.8762 19.8751H3.37623V11.1251H20.8762V19.8751" fill="currentColor" /></svg>;
const EventsIcon = () => <svg width="18" height="18" viewBox="0 0 25 25" fill="none"><path d="M20.419 0.244264L24.5925 4.41784C24.8368 5.00825 24.8368 5.00825 24.8368 5.00825C23.1673 5.35376 17.5107 10.9004 17.0328 17.5541C15.0201 19.3216 15.0201 19.3216 15.0201 19.3216C13.4436 23.1456 9.39936 24.7274 9.39936 24.7274C2.91989 21.8059 0.0755948 16.3876 0.0755948 16.3876C1.58017 11.2791 5.4042 9.70254 5.4042 9.70254C7.17171 7.69296 13.8254 7.21509 13.8254 7.21509L19.483 1.66954" fill="currentColor" /></svg>;
const StoresIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 10a4 4 0 0 1-8 0" /><path d="M3.103 6.034h17.794" /><path d="M3.4 5.467A2 2 0 0 0 3 6.667V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" /></svg>;
const ActivitiesIcon = () => <svg width="16" height="17" viewBox="0 0 20 22" fill="none"><circle cx="9.97" cy="10.28" r="7.14" stroke="currentColor" strokeWidth="1.7" /><circle cx="9.97" cy="10.28" r="1.7" fill="currentColor" /></svg>;
const PlayIcon = () => <svg width="18" height="17" viewBox="0 0 24 23" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11.41" cy="12.78" r="9.41" /></svg>;
const SearchIcon = () => <svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12.79 12.79L17 17M14.77 7.89C14.77 11.7 11.69 14.79 7.89 14.79C4.08 14.79 1 11.7 1 7.89C1 4.09 4.08 1 7.89 1C11.69 1 14.77 4.09 14.77 7.89Z" strokeLinecap="round" /></svg>;
const LocIcon = () => <svg width="16" height="16" viewBox="0 0 33 32" fill="none"><path d="M24.18 14C24.18 20 16.18 26 16.18 26C16.18 26 8.18 20 8.18 14C8.18 11.88 9.02 9.84 10.52 8.34C12.03 6.84 14.06 6 16.18 6C18.3 6 20.34 6.84 21.84 8.34C23.34 9.84 24.18 11.88 24.18 14Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M16.18 16.67C17.65 16.67 18.85 15.47 18.85 14C18.85 12.53 17.65 11.33 16.18 11.33C14.71 11.33 13.52 12.53 13.52 14C13.52 15.47 14.71 16.67 16.18 16.67Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const TargetIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 12H5M19 12H22M12 2V5M12 19V22M12 19C15.87 19 19 15.87 19 12C19 8.13 15.87 5 12 5C8.13 5 5 8.13 5 12C5 15.87 8.13 19 12 19ZM12 14C13.1 14 14 13.1 14 12C14 10.9 13.1 10 12 10C10.9 10 10 10.9 10 12C10 13.1 10.9 14 12 14Z" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const SpinnerIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4" strokeLinecap="round" /></svg>;
const UserIcon = () => <svg width="15" height="15" viewBox="0 0 18 20" fill="none"><path fillRule="evenodd" clipRule="evenodd" d="M6.26464 4.801C6.26464 3.20871 7.55544 1.91791 9.14772 1.91791C10.74 1.91791 12.0308 3.20872 12.0308 4.801C12.0308 6.39329 10.74 7.68409 9.14772 7.68409C7.55544 7.68409 6.26464 6.39329 6.26464 4.801ZM9.14772 0.5C6.77234 0.5 4.84673 2.42563 4.84673 4.801C4.84673 7.17637 6.77234 9.102 9.14772 9.102C11.5231 9.102 13.4487 7.17638 13.4487 4.801C13.4487 2.42562 11.5231 0.5 9.14772 0.5ZM2.10541 16.3333C2.10541 13.7077 4.33249 11.4652 7.0681 11.4652H11.3218C14.0653 11.4652 16.2845 13.6209 16.2845 16.3333V17.1405C16.2089 17.6863 15.7974 18.0821 15.292 18.0821H3.00342C2.51666 18.0821 2.10541 17.7108 2.10541 17.1841V16.3333ZM7.0681 10.0473C3.5649 10.0473 0.6875 12.9092 0.6875 16.3333V17.1841C0.6875 18.5479 1.78868 19.5 3.00342 19.5H15.292C16.6665 19.5 17.5717 18.4003 17.6981 17.2624C17.701 17.2364 17.7024 17.2102 17.7024 17.1841V16.3333C17.7024 12.8069 14.8172 10.0473 11.3218 10.0473H7.0681Z" fill="white" /></svg>;

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */
const navItems = [
    { id: "foryou", label: "For You", icon: <ForYouIcon />, href: "/" },
    { id: "dining", label: "Dining", icon: <DiningIcon />, href: "/dining" },
    { id: "movies", label: "Movies", icon: <MoviesIcon />, href: "/movies" },
    { id: "events", label: "Events", icon: <EventsIcon />, href: "/events" },
    { id: "stores", label: "Stores", icon: <StoresIcon />, href: "/stores" },
    { id: "activities", label: "Activities", icon: <ActivitiesIcon />, href: "/activities" },
    { id: "play", label: "Play", icon: <PlayIcon />, href: "/play" },
];

const popularCities = [
    { name: "Bengaluru", img: "https://b.zmtcdn.com/data/edition_assets/175093510882312.png" },
    { name: "Delhi", img: "https://b.zmtcdn.com/data/edition_assets/174358689776514.png" },
    { name: "Mumbai", img: "https://b.zmtcdn.com/data/edition_assets/17436021106776.png" },
    { name: "Hyderabad", img: "https://b.zmtcdn.com/data/edition_assets/174358689776816.png" },
    { name: "Ahmedabad", img: "https://b.zmtcdn.com/data/edition_assets/17436033389708.png" },
    { name: "Chandigarh", img: "https://b.zmtcdn.com/data/edition_assets/174358689776715.png" },
];

const allCities = [
    "Abohar", "Abu Dhabi", "Abu Road", "Achampet", "Acharapakkam", "Addanki",
    "Adilabad", "Adipur", "Adoni", "Adoor", "Agar", "Agartala", "Agra",
    "Ahmedabad", "Ahmedgarh", "Ajmer", "Akola", "Aligarh", "Allahabad",
    "Alwar", "Ambala", "Amravati", "Amritsar", "Aurangabad",
    "Bangalore", "Bareilly", "Belgaum", "Bhopal", "Bhubaneswar",
    "Chandigarh", "Chennai", "Coimbatore", "Dehradun", "Delhi",
    "Faridabad", "Gandhinagar", "Ghaziabad", "Gorakhpur", "Gurugram",
    "Guwahati", "Gwalior", "Hyderabad", "Indore", "Jaipur",
    "Jalandhar", "Jammu", "Jodhpur", "Kanpur", "Kochi", "Kolkata",
    "Lucknow", "Ludhiana", "Mumbai", "Mysore", "Nagpur", "Nashik",
    "Noida", "Patna", "Pune", "Raipur", "Rajkot", "Ranchi",
    "Surat", "Vadodara", "Varanasi", "Vijayawada", "Visakhapatnam",
];
const alphabets = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const lettersWithCities = new Set(allCities.map(c => c[0].toUpperCase()));

/* ─────────────────────────────────────────────
   LOCATION MODAL
───────────────────────────────────────────── */
const LocationModal = ({ isOpen, onClose, onSelectCity }) => {
    const [activeAlpha, setActiveAlpha] = useState("A");
    const [query, setQuery] = useState("");
    const [selected, setSelected] = useState(null);
    const [locStatus, setLocStatus] = useState("idle");
    const [locLabel, setLocLabel] = useState("Use Current Location");
    const inputRef = useRef(null);

    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 80);
        } else {
            setQuery(""); setLocStatus("idle"); setLocLabel("Use Current Location");
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const isSearching = query.trim().length > 0;
    const filtered = isSearching
        ? allCities.filter(c => c.toLowerCase().includes(query.toLowerCase()))
        : allCities.filter(c => c[0].toUpperCase() === activeAlpha);

    const handleSelect = (city) => {
        setSelected(city);
        onSelectCity?.(city);
        setTimeout(onClose, 200);
    };

    const handleGeo = () => {
        if (!navigator.geolocation) { setLocStatus("error"); setLocLabel("Geolocation not supported"); return; }
        setLocStatus("loading"); setLocLabel("Detecting location…");
        navigator.geolocation.getCurrentPosition(
            () => { setLocStatus("success"); setLocLabel("Location detected — Delhi/NCR"); setTimeout(() => handleSelect("Delhi"), 700); },
            () => { setLocStatus("error"); setLocLabel("Permission denied. Choose manually."); },
            { timeout: 8000 }
        );
    };

    const iconMap = {
        idle: <TargetIcon />, loading: <SpinnerIcon />,
        success: <span style={{ fontSize: 18, fontWeight: 700 }}>✓</span>,
        error: <TargetIcon />,
    };

    return (
        <div className="nb-overlay" onClick={onClose}>
            <div className="nb-modal" onClick={e => e.stopPropagation()}>

                <div className="nb-modal-head">
                    <div className="nb-modal-title">Select Location</div>
                    <button className="nb-modal-close" onClick={onClose}>×</button>
                </div>

                <div className="nb-modal-search">
                    <div className="nb-modal-search-inner">
                        <SearchIcon />
                        <input ref={inputRef} className="nb-modal-input"
                            placeholder="Search city, area or locality"
                            value={query} onChange={e => setQuery(e.target.value)} />
                        {query && <button className="nb-modal-clear" onClick={() => setQuery("")}>×</button>}
                    </div>
                </div>

                <button className="nb-curr-loc" onClick={handleGeo} disabled={locStatus === "loading"}>
                    <div className={`nb-curr-loc-icon ${locStatus}`}>{iconMap[locStatus]}</div>
                    <div className="nb-curr-loc-text">
                        <span className="nb-curr-loc-label">{locLabel}</span>
                        {locStatus === "idle" && <span className="nb-curr-loc-sub">Using GPS</span>}
                    </div>
                </button>

                <div className="nb-modal-body">
                    {!isSearching && (
                        <>
                            <div className="nb-modal-sec-title">Popular Cities</div>
                            <div className="nb-cities-grid">
                                {popularCities.map((c, i) => (
                                    <div key={i} className={`nb-city-card${selected === c.name ? " selected" : ""}`}
                                        onClick={() => handleSelect(c.name)}>
                                        <img src={c.img} alt={c.name} loading="lazy" />
                                        <div className="nb-city-card-name">{c.name}</div>
                                    </div>
                                ))}
                            </div>
                            <div className="nb-alpha-sticky">
                                <div className="nb-modal-sec-title" style={{ marginBottom: 10 }}>All Cities</div>
                                <div className="nb-alpha-row">
                                    {alphabets.map(ch => (
                                        <button key={ch}
                                            className={`nb-alpha-btn${activeAlpha === ch ? " active" : ""}`}
                                            onClick={() => setActiveAlpha(ch)}
                                            disabled={!lettersWithCities.has(ch)}>{ch}</button>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}

                    {isSearching && (
                        <div className="nb-modal-count">
                            {filtered.length} result{filtered.length !== 1 ? "s" : ""} for "{query}"
                        </div>
                    )}

                    <div className="nb-all-cities">
                        {filtered.length > 0 ? filtered.map(city => (
                            <button key={city}
                                className={`nb-city-btn${selected === city ? " selected" : ""}`}
                                onClick={() => handleSelect(city)}>
                                {city}
                                {selected === city && <span style={{ fontSize: 13 }}>✓</span>}
                            </button>
                        )) : (
                            <div className="nb-empty">
                                <strong>No cities found</strong>Try a different spelling
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

/* ─────────────────────────────────────────────
   MAIN NAVBAR
───────────────────────────────────────────── */
const Navbar = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [currentCity, setCurrentCity] = useState({ city: "Gurugram", state: "Haryana" });

    useEffect(() => {
        const onKey = e => { if (e.key === "Escape") { setModalOpen(false); setDrawerOpen(false); } };
        const onResize = () => { if (window.innerWidth > 640) setDrawerOpen(false); };
        window.addEventListener("keydown", onKey);
        window.addEventListener("resize", onResize);
        return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("resize", onResize); };
    }, []);

    const handleCitySelect = (city) => {
        setCurrentCity({ city, state: "India" });
        setModalOpen(false);
    };

    return (
        <>
            <style>{CSS}</style>
            <header className="nb-header">
                <div className="nb-inner">

                    {/* ── TOP ROW ── */}
                    <div className="nb-top">
                        <div className="nb-brand">
                            <Link to="/" className="nb-logo">NJ-King<em>.</em></Link>
                            <div className="nb-sep" />
                            <button className="nb-loc-btn" onClick={() => setModalOpen(true)}>
                                <LocIcon />
                                <div className="nb-loc-text">
                                    <span className="nb-loc-city">{currentCity.city}</span>
                                    <span className="nb-loc-state">{currentCity.state}</span>
                                </div>
                                <span className="nb-loc-chevron">▾</span>
                            </button>
                        </div>

                        {/* Desktop nav */}
                        <nav className="nb-nav-wrap">
                            <div className="nb-nav-list">
                                {navItems.map(item => (
                                    <NavLink key={item.id} to={item.href}
                                        className={({ isActive }) => `nb-nav-link${isActive ? " active" : ""}`}>
                                        <span className="nb-nav-icon">{item.icon}</span>
                                        {item.label}
                                    </NavLink>
                                ))}
                            </div>
                        </nav>

                        {/* Desktop actions */}
                        <div className="nb-actions">
                            <Link to="/search" className="nb-icon-btn" aria-label="Search"><SearchIcon /></Link>
                            <button className="nb-avatar-btn" aria-label="Profile"><UserIcon /></button>
                        </div>

                        {/* Mobile hamburger */}
                        <button className={`nb-hamburger${drawerOpen ? " open" : ""}`}
                            onClick={() => setDrawerOpen(o => !o)} aria-label="Menu">
                            <span /><span /><span />
                        </button>
                    </div>

                    {/* Desktop search row */}


                    {/* ── MOBILE DRAWER ── */}
                    <div className={`nb-drawer${drawerOpen ? " open" : ""}`}>
                        <div className="nb-drawer-search">
                            <Link to="/search" className="nb-drawer-search-link" onClick={() => setDrawerOpen(false)}>
                                <SearchIcon />
                                <span>Search events, movies, restaurants…</span>
                            </Link>
                        </div>

                        <div className="nb-drawer-nav">
                            {navItems.map(item => (
                                <NavLink key={item.id} to={item.href}
                                    className={({ isActive }) => `nb-drawer-link${isActive ? " active" : ""}`}
                                    onClick={() => setDrawerOpen(false)}>
                                    <span className="nb-nav-icon">{item.icon}</span>
                                    {item.label}
                                </NavLink>
                            ))}
                        </div>

                        <div className="nb-drawer-footer">
                            <div className="nb-drawer-user">
                                <div className="nb-drawer-avatar"><UserIcon /></div>
                                Sign in / Register
                            </div>
                        </div>
                    </div>

                </div>
            </header>

            <LocationModal isOpen={modalOpen} onClose={() => setModalOpen(false)} onSelectCity={handleCitySelect} />
        </>
    );
};

export default Navbar;