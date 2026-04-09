import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { allMatches } from '../data/matches';
import './Contest.css';

export default function ContestCreate() {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [matchId, setMatchId] = useState('');
    const [created, setCreated] = useState(null);

    const generateCode = () => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let code = '';
        for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
        return code;
    };

    const handleCreate = (e) => {
        e.preventDefault();
        if (!name || !matchId) return;
        const match = allMatches.find(m => m.id === matchId);
        const contest = {
            id: Date.now().toString(),
            name,
            matchId,
            matchLabel: `${match.team1.short} vs ${match.team2.short}`,
            sport: match.sport,
            inviteCode: generateCode(),
            creatorId: JSON.parse(localStorage.getItem('fxi_current_user') || '{}').id,
            creatorName: JSON.parse(localStorage.getItem('fxi_current_user') || '{}').name,
            status: 'open',
            entries: [],
            messages: [],
            createdAt: new Date().toISOString()
        };
        const contests = JSON.parse(localStorage.getItem('fxi_contests') || '[]');
        contests.push(contest);
        localStorage.setItem('fxi_contests', JSON.stringify(contests));
        setCreated(contest);
    };

    const copyCode = () => {
        navigator.clipboard?.writeText(created.inviteCode);
    };

    if (created) {
        return (
            <div className="page">
                <div className="contest-created animate-bounce-in">
                    <div className="glass-card-static text-center">
                        <span className="created-icon">🎉</span>
                        <h2 className="section-title">Contest Created!</h2>
                        <p className="created-name">{created.name}</p>
                        <p className="created-match">{created.matchLabel}</p>

                        <div className="invite-code-display">
                            <span className="invite-label">Invite Code</span>
                            <span className="invite-code">{created.inviteCode}</span>
                            <button className="btn btn-secondary btn-sm" onClick={copyCode}>📋 Copy</button>
                        </div>

                        <p className="share-text">Share this code with friends to join!</p>

                        <div className="created-actions">
                            <button className="btn btn-primary" onClick={() => navigate(`/contest/room/${created.id}`)}>
                                Enter Room →
                            </button>
                            <button className="btn btn-secondary" onClick={() => navigate('/contest')}>
                                Back to Contests
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="page">
            <h1 className="page-title">🏆 Create Contest</h1>

            <form className="glass-card-static contest-form animate-fade-in-up" onSubmit={handleCreate}>
                <div className="input-group">
                    <label>Contest Name</label>
                    <input className="input-field" placeholder="e.g., Sunday Showdown" value={name} onChange={e => setName(e.target.value)} required />
                </div>

                <div className="input-group">
                    <label>Select Match</label>
                    <div className="match-select-grid">
                        {allMatches.map(m => (
                            <div key={m.id} className={`match-select-card ${matchId === m.id ? 'selected' : ''}`} onClick={() => setMatchId(m.id)}>
                                <span className="ms-sport">{m.sport === 'cricket' ? '🏏' : '⚽'}</span>
                                <span className="ms-teams">{m.team1.short} vs {m.team2.short}</span>
                                <span className="ms-type">{m.matchType}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <button className="btn btn-primary btn-lg w-full" type="submit" disabled={!name || !matchId}>
                    🎮 Create Contest
                </button>
            </form>
        </div>
    );
}
