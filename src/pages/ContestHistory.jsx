import { useNavigate } from 'react-router-dom';
import './Contest.css';

export default function ContestHistory() {
    const navigate = useNavigate();
    const contests = JSON.parse(localStorage.getItem('fxi_contests') || '[]');
    const completed = contests.filter(c => c.status === 'completed');
    const user = JSON.parse(localStorage.getItem('fxi_current_user') || '{}');

    const getUserRank = (contest) => {
        const entry = contest.entries?.find(e => e.userId === user.id);
        return entry?.rank || '-';
    };

    const getUserPoints = (contest) => {
        const entry = contest.entries?.find(e => e.userId === user.id);
        return entry?.points || 0;
    };

    const getWinner = (contest) => {
        if (!contest.entries || contest.entries.length === 0) return 'N/A';
        const sorted = [...contest.entries].sort((a, b) => b.points - a.points);
        return sorted[0]?.userName || 'N/A';
    };

    return (
        <div className="page">
            <button className="back-btn" onClick={() => navigate('/contest')}>← Back to Contests</button>
            <h1 className="page-title">📜 Contest History</h1>

            {completed.length > 0 ? (
                <div className="stagger-children">
                    {completed.map(c => (
                        <div key={c.id} className="contest-history-card glass-card animate-fade-in-up" onClick={() => navigate(`/contest/room/${c.id}`)}>
                            <div className="ch-header">
                                <span className="ch-name">{c.name}</span>
                                <span className="badge badge-amber">Completed</span>
                            </div>
                            <div className="ch-match">{c.sport === 'cricket' ? '🏏' : '⚽'} {c.matchLabel}</div>
                            <div className="ch-stats">
                                <div className="ch-stat">
                                    <span className="ch-stat-label">Your Rank</span>
                                    <span className="ch-stat-value">#{getUserRank(c)}</span>
                                </div>
                                <div className="ch-stat">
                                    <span className="ch-stat-label">Points</span>
                                    <span className="ch-stat-value">{getUserPoints(c)}</span>
                                </div>
                                <div className="ch-stat">
                                    <span className="ch-stat-label">Winner</span>
                                    <span className="ch-stat-value">🏆 {getWinner(c)}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="glass-card-static text-center" style={{ padding: 'var(--space-2xl)' }}>
                    <p style={{ fontSize: '3rem', marginBottom: 'var(--space-md)' }}>📭</p>
                    <p style={{ color: 'var(--text-secondary)' }}>No completed contests yet. Play some games!</p>
                </div>
            )}
        </div>
    );
}
