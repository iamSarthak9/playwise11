import { useNavigate } from 'react-router-dom';
import './Contest.css';

export default function ContestHub() {
    const navigate = useNavigate();
    const contests = JSON.parse(localStorage.getItem('fxi_contests') || '[]');
    const user = JSON.parse(localStorage.getItem('fxi_current_user') || '{}');

    const myContests = contests.filter(c =>
        c.creatorId === user.id || c.entries?.some(e => e.userId === user.id)
    );

    return (
        <div className="page">
            <h1 className="page-title">🏆 Friends Contest</h1>

            <div className="contest-actions animate-fade-in-up">
                <button className="btn btn-primary btn-lg" onClick={() => navigate('/contest/create')}>
                    ➕ Create Contest
                </button>
                <button className="btn btn-secondary btn-lg" onClick={() => navigate('/contest/join')}>
                    🎮 Join with Code
                </button>
            </div>

            {myContests.length > 0 ? (
                <div className="my-contests-list stagger-children" style={{ marginTop: 'var(--space-xl)' }}>
                    <h2 className="section-title">Your Contests</h2>
                    {myContests.map(c => (
                        <div key={c.id} className="contest-card glass-card animate-fade-in-up" onClick={() => navigate(`/contest/room/${c.id}`)}>
                            <div className="cc-header">
                                <span className="cc-name">{c.name}</span>
                                <span className={`badge ${c.status === 'open' ? 'badge-green' : c.status === 'completed' ? 'badge-amber' : 'badge-coral'}`}>
                                    {c.status}
                                </span>
                            </div>
                            <div className="cc-meta">
                                <span>{c.sport === 'cricket' ? '🏏' : '⚽'} {c.matchLabel}</span>
                                <span>👥 {(c.entries?.length || 0) + 1} players</span>
                                <span>🔑 {c.inviteCode}</span>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="glass-card-static text-center animate-fade-in-up" style={{ marginTop: 'var(--space-xl)', padding: 'var(--space-2xl)' }}>
                    <p style={{ fontSize: '3rem', marginBottom: 'var(--space-md)' }}>🎮</p>
                    <h3 className="section-title">No Contests Yet</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Create a contest or join one with an invite code!</p>
                </div>
            )}

            {contests.filter(c => c.status === 'completed').length > 0 && (
                <button className="btn btn-secondary w-full" onClick={() => navigate('/contest/history')} style={{ marginTop: 'var(--space-md)' }}>
                    📜 View Contest History
                </button>
            )}
        </div>
    );
}
