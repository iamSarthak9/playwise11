import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMatchesBySport } from '../data/matches';
import { fetchCricketMatches, fetchFootballMatches } from '../services/dataFetcher';
import './Dashboard.css';

export default function Dashboard() {
    const [sport, setSport] = useState(() => {
        const user = JSON.parse(localStorage.getItem('fxi_current_user') || '{}');
        return user.favoriteSport || 'cricket';
    });
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('fxi_current_user') || '{}');

    useEffect(() => {
        if (!user.id) {
            navigate('/login');
            return;
        }

        async function loadMatches() {
            setLoading(true);
            let data = [];
            try {
                if (sport === 'cricket') {
                    data = await fetchCricketMatches();
                } else {
                    data = await fetchFootballMatches();
                }

                // If API returns nothing, fallback to local mock data
                if (!data || data.length === 0) {
                    console.log(`Falling back to mock data for ${sport}`);
                    data = getMatchesBySport(sport).map(m => ({
                        ...m,
                        teamHome: m.team1.short,
                        teamAway: m.team2.short,
                        time: m.date,
                        isMock: true
                    }));
                }
                setMatches(data);
            } catch (err) {
                console.error("Failed to load matches:", err);
            } finally {
                setLoading(false);
            }
        }

        loadMatches();
    }, [sport, user.id, navigate]);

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

    if (loading) {
        return (
            <div className="page dashboard-loading">
                <div className="loader"></div>
                <p>Fetching real-time data from {sport === 'cricket' ? 'CricAPI' : 'Football-API'}...</p>
            </div>
        );
    }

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
                    <span className="stat-value">{matches.length > 0 ? (sport === 'cricket' ? 'High' : 'Active') : '0'}</span>
                    <span className="stat-label">ML Sensitivity</span>
                </div>
            </div>

            {/* Upcoming Matches */}
            <h2 className="section-title" style={{ marginTop: 'var(--space-xl)' }}>
                🗓️ {sport === 'cricket' ? 'Live Cricket' : 'Top Football Matches'}
            </h2>

            <div className="matches-list stagger-children">
                {matches.length === 0 ? (
                    <div className="empty-state glass-card">
                        <p>No matches found at the moment. Check back later!</p>
                    </div>
                ) : (
                    matches.map((match, i) => (
                        <div
                            key={match.id}
                            className="match-card glass-card animate-fade-in-up"
                            onClick={() => navigate(`/match/${match.id}`)}
                        >
                            <div className="match-type-badge">
                                <span className={`badge ${match.isMock ? 'badge-amber' : 'badge-cyan'}`}>
                                    {match.isMock ? 'SIMULATED' : 'REAL TIME'}
                                </span>
                                <span className="match-countdown">{getTimeUntil(match.time)}</span>
                            </div>

                            <div className="match-teams">
                                <div className="match-team">
                                    <span className="team-logo" style={{ background: 'rgba(74, 222, 128, 0.1)' }}>
                                        {match.teamHome?.charAt(0) || 'T'}
                                    </span>
                                    <span className="team-name">{match.teamHome}</span>
                                </div>
                                <div className="match-vs">
                                    <span className="vs-text">VS</span>
                                    <span className="match-time">{formatTime(match.time)}</span>
                                    <span className="match-date">{formatDate(match.time)}</span>
                                </div>
                                <div className="match-team">
                                    <span className="team-logo" style={{ background: 'rgba(251, 146, 60, 0.1)' }}>
                                        {match.teamAway?.charAt(0) || 'T'}
                                    </span>
                                    <span className="team-name">{match.teamAway}</span>
                                </div>
                            </div>

                            <div className="match-meta">
                                <span>📍 {match.venue || 'Global Stadium'}</span>
                                {match.league && <span className="badge badge-purple" style={{ marginLeft: '8px' }}>{match.league}</span>}
                            </div>

                            {!match.isMock && (
                                <div className="match-ai-status">
                                    <span className="ai-status-text">⚡ ML Analysis Active</span>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
