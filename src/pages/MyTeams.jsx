import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './MyTeams.css';

export default function MyTeams() {
    const navigate = useNavigate();
    const [teams] = useState(() => JSON.parse(localStorage.getItem('fxi_saved_teams') || '[]'));

    const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });

    const deleteTeam = (teamId) => {
        const updated = teams.filter(t => t.id !== teamId);
        localStorage.setItem('fxi_saved_teams', JSON.stringify(updated));
        window.location.reload();
    };

    return (
        <div className="page">
            <h1 className="page-title">📋 My Teams</h1>

            {teams.length > 0 ? (
                <div className="teams-list stagger-children">
                    {teams.map((team, i) => (
                        <div key={team.id} className="team-card glass-card animate-fade-in-up">
                            <div className="tc-header">
                                <div>
                                    <span className="tc-match">{team.sport === 'cricket' ? '🏏' : '⚽'} {team.matchLabel}</span>
                                    <span className="tc-date">{formatDate(team.createdAt)}</span>
                                </div>
                                <button className="btn btn-sm btn-secondary" onClick={() => deleteTeam(team.id)} title="Delete">🗑️</button>
                            </div>

                            <div className="tc-captains">
                                {team.team.map(p => (
                                    <span key={p.id} className={`tc-player ${p.id === team.captain ? 'is-cap' : ''} ${p.id === team.viceCaptain ? 'is-vc' : ''}`}>
                                        {p.id === team.captain && '👑 '}
                                        {p.id === team.viceCaptain && '⭐ '}
                                        {p.name}
                                    </span>
                                ))}
                            </div>

                            {team.thoughts?.text && (
                                <div className="tc-thoughts">
                                    <span className="tc-thoughts-label">💭 Your Thoughts:</span>
                                    <span className="tc-thoughts-text">{team.thoughts.text}</span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            ) : (
                <div className="glass-card-static text-center animate-fade-in-up" style={{ padding: 'var(--space-2xl)' }}>
                    <p style={{ fontSize: '4rem', marginBottom: 'var(--space-md)' }}>📋</p>
                    <h3 className="section-title">No Teams Yet</h3>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-lg)' }}>Pick a match and build your first AI-powered XI!</p>
                    <button className="btn btn-primary" onClick={() => navigate('/')}>Go to Dashboard →</button>
                </div>
            )}
        </div>
    );
}
