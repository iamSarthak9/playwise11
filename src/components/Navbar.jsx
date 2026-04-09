import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import './Navbar.css';

// Cricket ball + bat SVG logo
function CricketLogo() {
    return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="brand-svg">
            <circle cx="22" cy="14" r="10" fill="url(#ballGrad)" />
            <path d="M14 8 Q22 14 30 20" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
            <path d="M13 11 Q21 17 29 23" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" fill="none" strokeLinecap="round" />
            <path d="M22 4 Q18 9 22 14 Q26 19 22 24" stroke="white" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity="0.6" />
            <rect x="5" y="18" width="6" height="16" rx="2" fill="url(#batGrad)" transform="rotate(-35 8 26)" />
            <rect x="6.5" y="14" width="3" height="5" rx="1" fill="#a16207" transform="rotate(-35 8 16.5)" />
            <defs>
                <linearGradient id="ballGrad" x1="12" y1="4" x2="32" y2="24" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#4ade80" />
                    <stop offset="1" stopColor="#facc15" />
                </linearGradient>
                <linearGradient id="batGrad" x1="5" y1="18" x2="11" y2="34" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#fb923c" />
                    <stop offset="1" stopColor="#facc15" />
                </linearGradient>
            </defs>
        </svg>
    );
}

const desktopNavLinks = [
    { to: '/', label: 'Matches', icon: '🏏', end: true },
    { to: '/my-teams', label: 'My Teams', icon: '📋' },
    { to: '/contest', label: 'Contest', icon: '🏆' },
    { to: '/contest/history', label: 'Past Matches', icon: '📜' },
    { to: '/profile', label: 'Profile', icon: '👤' },
];

export default function Navbar({ onToggleChat, theme, onToggleTheme }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const navigate = useNavigate();

    return (
        <>
            {/* Top Bar */}
            <header className="top-bar">
                <div className="top-bar-inner">
                    {/* Brand */}
                    <div className="brand" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
                        <CricketLogo />
                        <span className="brand-text">
                            PlayWise<span className="brand-accent"> 11</span>
                        </span>
                    </div>

                    {/* Desktop Nav Links */}
                    <nav className="desktop-nav">
                        {desktopNavLinks.map(link => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                end={link.end}
                                className={({ isActive }) => `desktop-nav-link ${isActive ? 'active' : ''}`}
                            >
                                <span className="dnl-icon">{link.icon}</span>
                                <span>{link.label}</span>
                            </NavLink>
                        ))}
                    </nav>

                    {/* Right Actions */}
                    <div className="top-bar-actions">
                        <button
                            className="theme-toggle"
                            onClick={onToggleTheme}
                            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                        >
                            {theme === 'light' ? '🌙' : '☀️'}
                        </button>

                        <button
                            className="ai-bot-btn"
                            onClick={onToggleChat}
                            title="AI Cricket Assistant"
                            aria-label="Open AI Assistant"
                        >
                            <div className="ai-bot-avatar">
                                {/* Animated cricket AI bot SVG */}
                                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    {/* Bot head */}
                                    <rect x="5" y="7" width="18" height="14" rx="5" fill="url(#botHeadGrad)" />
                                    {/* Antenna */}
                                    <line x1="14" y1="7" x2="14" y2="3" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round" />
                                    <circle cx="14" cy="2.5" r="1.8" fill="#facc15" className="bot-antenna-glow" />
                                    {/* Eyes */}
                                    <circle cx="10.5" cy="13" r="2.2" fill="white" />
                                    <circle cx="17.5" cy="13" r="2.2" fill="white" />
                                    <circle cx="11" cy="13" r="1" fill="#0f1119" />
                                    <circle cx="18" cy="13" r="1" fill="#0f1119" />
                                    {/* Mouth — smile */}
                                    <path d="M10.5 17.5 Q14 20 17.5 17.5" stroke="white" strokeWidth="1.2" fill="none" strokeLinecap="round" />
                                    {/* Cricket ball on side */}
                                    <circle cx="25" cy="10" r="3" fill="url(#miniball)" />
                                    <path d="M23 9 Q25 10 27 11" stroke="white" strokeWidth="0.6" strokeLinecap="round" />
                                    <defs>
                                        <linearGradient id="botHeadGrad" x1="5" y1="7" x2="23" y2="21" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#1e293b" />
                                            <stop offset="1" stopColor="#0f1119" />
                                        </linearGradient>
                                        <linearGradient id="miniball" x1="22" y1="7" x2="28" y2="13" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#4ade80" />
                                            <stop offset="1" stopColor="#facc15" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                                <span className="ai-bot-pulse" />
                            </div>
                            <span className="ai-bot-label">AI Assistant</span>
                        </button>

                        {/* Mobile hamburger */}
                        <button
                            className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            <span />
                            <span />
                            <span />
                        </button>
                    </div>
                </div>

                {/* Mobile dropdown menu */}
                {mobileMenuOpen && (
                    <div className="mobile-menu animate-fade-in-up">
                        {desktopNavLinks.map(link => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                end={link.end}
                                className={({ isActive }) => `mobile-menu-link ${isActive ? 'active' : ''}`}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                <span>{link.icon}</span>
                                <span>{link.label}</span>
                            </NavLink>
                        ))}
                    </div>
                )}
            </header>

            {/* Bottom Navigation (Mobile) */}
            <nav className="bottom-nav">
                <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} end>
                    <span className="nav-icon">🏠</span>
                    <span className="nav-label">Home</span>
                </NavLink>
                <NavLink to="/my-teams" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <span className="nav-icon">📋</span>
                    <span className="nav-label">My Teams</span>
                </NavLink>
                <NavLink to="/contest" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <span className="nav-icon nav-icon-center">🏆</span>
                    <span className="nav-label">Contest</span>
                </NavLink>
                <NavLink to="/profile" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <span className="nav-icon">👤</span>
                    <span className="nav-label">Profile</span>
                </NavLink>
            </nav>
        </>
    );
}
