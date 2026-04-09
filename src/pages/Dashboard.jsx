import { useState, useEffect } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { getMatchesBySport } from '../data/matches';
import './Dashboard.css';

export default function Dashboard() {
    const [sport, setSport] = useState(() => {
        const user = JSON.parse(localStorage.getItem('fxi_current_user') || '{}');
        return user.favoriteSport || 'cricket';
    });
    const navigate = useNavigate();
    const matches = getMatchesBySport(sport);
    const user = JSON.parse(localStorage.getItem('fxi_current_user') || '{}');

    useEffect(() => {
        if (!user.id) navigate('/login');
    }, [user.id, navigate]);

    const savedTeams = JSON.parse(localStorage.getItem('fxi_saved_teams') || '[]');
    const contests = JSON.parse(localStorage.getItem('fxi_contests') || '[]');

    const formatDate = (dateStr) => {
        const d = new Date(dateStr);
        return d.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' });
    };

    const formatTime = (dateStr) => {
        const d = new Date(dateStr);
        return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    };

    const getTimeUntil = (dateStr) => {
        const diff = new Date(dateStr) - new Date();
        if (diff <= 0) return 'Live';
        const hours = Math.floor(diff / 3600000);
        const mins = Math.floor((diff % 3600000) / 60000);
        if (hours > 24) return `${Math.floor(hours / 24)}d ${hours % 24}h`;
        return `${hours}h ${mins}m`;
    };

    return (
        <div className="page">
            {/* Welcome */}
            <div className="dashboard-welcome animate-fade-in-up">
                <div>
                    <h1 className="page-title">Hey, {user.name || 'Player'}! 👋</h1>
                    <p className="dashboard-tagline">Ready to build your winning XI?</p>
                </div>
                <div className="user-avatar-lg">{user.avatar || '😎'}</div>
            </div>

            {/* Sport Toggle */}
            <div className="sport-toggle-section animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                <div className="toggle-group">
                    <button className={`toggle-option ${sport === 'cricket' ? 'active' : ''}`} onClick={() => setSport('cricket')}>
                        🏏 Cricket
                    </button>
                    <button className={`toggle-option ${sport === 'football' ? 'active' : ''}`} onClick={() => setSport('football')}>
                        ⚽ Football
                    </button>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="stats-grid animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                <div className="stat-card glass-card">
                    <span className="stat-icon">📋</span>
                    <span className="stat-value">{savedTeams.length}</span>
                    <span className="stat-label">Teams Created</span>
                </div>
                <div className="stat-card glass-card">
                    <span className="stat-icon">🏆</span>
                    <span className="stat-value">{contests.filter(c => c.status === 'completed').length}</span>
                    <span className="stat-label">Contests Won</span>
                </div>
                <div className="stat-card glass-card">
                    <span className="stat-icon">🔥</span>
                    <span className="stat-value">{savedTeams.length > 0 ? Math.round(Math.random() * 30 + 50) : 0}%</span>
                    <span className="stat-label">Win Rate</span>
                </div>
            </div>

            {/* Upcoming Matches */}
            <h2 className="section-title" style={{ marginTop: 'var(--space-xl)' }}>
                🗓️ Upcoming Matches
            </h2>

            <div className="matches-list stagger-children">
                {matches.map((match, i) => (
                    <div
                        key={match.id}
                        className="match-card glass-card animate-fade-in-up"
                        onClick={() => navigate(`/match/${match.id}`)}
                    >
                        <div className="match-type-badge">
                            <span className="badge badge-cyan">{match.matchType}</span>
                            <span className="match-countdown">{getTimeUntil(match.date)}</span>
                        </div>

                        <div className="match-teams">
                            <div className="match-team">
                                <span className="team-logo" style={{ background: match.team1.color + '20' }}>{match.team1.logo}</span>
                                <span className="team-name">{match.team1.short}</span>
                            </div>
                            <div className="match-vs">
                                <span className="vs-text">VS</span>
                                <span className="match-time">{formatTime(match.date)}</span>
                                <span className="match-date">{formatDate(match.date)}</span>
                            </div>
                            <div className="match-team">
                                <span className="team-logo" style={{ background: match.team2.color + '20' }}>{match.team2.logo}</span>
                                <span className="team-name">{match.team2.short}</span>
                            </div>
                        </div>

                        <div className="match-meta">
                            <span>📍 {match.venue}</span>
                        </div>

                        <div className="match-conditions">
                            <span className="badge badge-green">🏟️ {match.pitch}</span>
                            <span className="badge badge-amber">🌤️ {match.weather}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
