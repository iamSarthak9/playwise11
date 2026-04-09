import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Contest.css';

export default function ContestJoin() {
    const [code, setCode] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleJoin = (e) => {
        e.preventDefault();
        const contests = JSON.parse(localStorage.getItem('fxi_contests') || '[]');
        const contest = contests.find(c => c.inviteCode === code.toUpperCase());
        if (!contest) {
            setError('Invalid invite code. Try again!');
            return;
        }
        const user = JSON.parse(localStorage.getItem('fxi_current_user') || '{}');
        if (!contest.entries.find(e => e.userId === user.id)) {
            contest.entries.push({ userId: user.id, userName: user.name, team: null, points: 0, rank: 0 });
            const allContests = contests.map(c => c.id === contest.id ? contest : c);
            localStorage.setItem('fxi_contests', JSON.stringify(allContests));
        }
        navigate(`/contest/room/${contest.id}`);
    };

    return (
        <div className="page">
            <h1 className="page-title">🎮 Join Contest</h1>
            <form className="glass-card-static contest-form animate-fade-in-up" onSubmit={handleJoin}>
                <div className="join-icon-row">🏆</div>
                <p className="text-center" style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-md)' }}>
                    Enter the 6-character invite code from your friend
                </p>
                {error && <div className="auth-error">{error}</div>}
                <div className="input-group">
                    <label>Invite Code</label>
                    <input className="input-field invite-input" type="text" placeholder="ABC123" value={code} onChange={e => setCode(e.target.value.toUpperCase())} maxLength={6} required />
                </div>
                <button className="btn btn-primary btn-lg w-full" type="submit" disabled={code.length !== 6}>
                    Join Contest →
                </button>
            </form>
        </div>
    );
}
