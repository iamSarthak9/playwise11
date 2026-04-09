import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './Contest.css';

// Simulated badge logic
function getBadge(entry) {
    if (entry.streak >= 3) return { icon: '🔥', label: 'On Fire' };
    if (entry.points >= 180) return { icon: '⚡', label: 'Lightning' };
    if (entry.points >= 150) return { icon: '🎯', label: 'Sharp Eye' };
    if (entry.rank === 1) return { icon: '👑', label: 'King' };
    return null;
}

function getMedal(rank) {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
}

function PointCounter({ target, duration = 1200 }) {
    const [current, setCurrent] = useState(0);
    const startRef = useRef(null);

    useEffect(() => {
        let raf;
        const animate = (timestamp) => {
            if (!startRef.current) startRef.current = timestamp;
            const elapsed = timestamp - startRef.current;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const ease = 1 - Math.pow(1 - progress, 3);
            setCurrent(Math.round(target * ease));
            if (progress < 1) raf = requestAnimationFrame(animate);
        };
        raf = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(raf);
    }, [target, duration]);

    return <>{current}</>;
}

export default function ContestRoom() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [contest, setContest] = useState(null);
    const [message, setMessage] = useState('');
    const [tab, setTab] = useState('leaderboard');
    const [liveMode, setLiveMode] = useState(false);
    const [prevRanks, setPrevRanks] = useState({});
    const [newPoints, setNewPoints] = useState({});
    const chatEndRef = useRef(null);
    const liveRef = useRef(null);
    const user = JSON.parse(localStorage.getItem('fxi_current_user') || '{}');

    useEffect(() => {
        const contests = JSON.parse(localStorage.getItem('fxi_contests') || '[]');
        const found = contests.find(c => c.id === id);
        if (found) setContest(found);
        else navigate('/contest');
    }, [id, navigate]);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [contest?.messages]);

    // Live leaderboard simulation — updates points every 4s
    useEffect(() => {
        if (!liveMode || !contest || contest.entries.length === 0) return;

        liveRef.current = setInterval(() => {
            setContest(prev => {
                if (!prev) return prev;
                const oldRanks = {};
                prev.entries.forEach(e => { oldRanks[e.userId] = e.rank; });
                setPrevRanks(oldRanks);

                const updated = prev.entries.map(e => {
                    const delta = Math.floor(Math.random() * 12) - 3; // -3 to +9
                    const newPts = Math.max(0, e.points + delta);
                    setNewPoints(pts => ({ ...pts, [e.userId]: delta > 0 ? `+${delta}` : delta.toString() }));
                    return { ...e, points: newPts, streak: delta > 0 ? (e.streak || 0) + 1 : 0 };
                });

                updated.sort((a, b) => b.points - a.points);
                updated.forEach((e, i) => e.rank = i + 1);

                const newContest = { ...prev, entries: updated };

                // Persist
                const all = JSON.parse(localStorage.getItem('fxi_contests') || '[]');
                localStorage.setItem('fxi_contests', JSON.stringify(all.map(c => c.id === newContest.id ? newContest : c)));

                // Clear point flashes after 1.5s
                setTimeout(() => setNewPoints({}), 1500);
                return newContest;
            });
        }, 4000);

        return () => clearInterval(liveRef.current);
    }, [liveMode, contest?.id]);

    if (!contest) return null;

    const updateContest = (updated) => {
        const contests = JSON.parse(localStorage.getItem('fxi_contests') || '[]');
        localStorage.setItem('fxi_contests', JSON.stringify(contests.map(c => c.id === updated.id ? updated : c)));
        setContest(updated);
    };

    const simulateLeaderboard = () => {
        const mockNames = ['ProPlayer 🎮', 'FantasyKing 👑', 'CricketBoss 🏏', 'GoalMaster ⚡', 'XI_Wizard 🔮'];
        let entries = [
            { userId: user.id, userName: user.name || 'You', points: Math.floor(Math.random() * 120 + 100), rank: 0, streak: 0 }
        ];
        for (let i = 0; i < 4; i++) {
            entries.push({ userId: `mock_${i}`, userName: mockNames[i], points: Math.floor(Math.random() * 130 + 70), rank: 0, streak: 0 });
        }
        entries.sort((a, b) => b.points - a.points);
        entries.forEach((e, i) => e.rank = i + 1);
        updateContest({ ...contest, entries, status: 'live' });
        setLiveMode(true);
    };

    const sendMessage = () => {
        if (!message.trim()) return;
        const msgs = [...(contest.messages || []), {
            userId: user.id, userName: user.name, text: message.trim(),
            timestamp: new Date().toISOString()
        }];
        updateContest({ ...contest, messages: msgs });
        setMessage('');
    };

    const myRank = contest.entries?.find(e => e.userId === user.id)?.rank;

    return (
        <div className="page">
            {/* Header */}
            <div className="contest-room-header glass-card-static animate-fade-in-up">
                <button className="back-btn" onClick={() => navigate('/contest')}>← Back</button>
                <h2 className="section-title" style={{ marginBottom: '6px' }}>{contest.name}</h2>
                <div className="cr-meta">
                    <span className="badge badge-cyan">{contest.matchLabel}</span>
                    <span className={`badge ${contest.status === 'open' ? 'badge-green' : contest.status === 'live' ? 'badge-live' : 'badge-amber'}`}>
                        {contest.status === 'live' ? '🔴 LIVE' : contest.status.toUpperCase()}
                    </span>
                    {liveMode && <span className="badge badge-pulse">⚡ Points Updating</span>}
                </div>
                <div className="cr-code">
                    <span>Invite Code:</span>
                    <span className="cr-code-value">{contest.inviteCode}</span>
                </div>
                {myRank && (
                    <div className="my-rank-pill">
                        <span>Your Rank</span>
                        <span className="my-rank-value">{getMedal(myRank)}</span>
                    </div>
                )}
            </div>

            {/* Tabs */}
            <div className="toggle-group" style={{ marginBottom: 'var(--space-md)' }}>
                <button className={`toggle-option ${tab === 'leaderboard' ? 'active' : ''}`} onClick={() => setTab('leaderboard')}>🏆 Leaderboard</button>
                <button className={`toggle-option ${tab === 'chat' ? 'active' : ''}`} onClick={() => setTab('chat')}>💬 Banter</button>
            </div>

            {/* Leaderboard Tab */}
            {tab === 'leaderboard' && (
                <div className="animate-fade-in-up">
                    {contest.entries.length > 0 ? (
                        <>
                            {/* Top 3 podium */}
                            {contest.entries.length >= 3 && (
                                <div className="podium animate-fade-in-up">
                                    {[1, 0, 2].map(i => {
                                        const e = contest.entries[i];
                                        if (!e) return null;
                                        const podiumClass = ['podium-1st', 'podium-2nd', 'podium-3rd'][i === 0 ? 1 : i === 1 ? 0 : 2];
                                        const badge = getBadge(e);
                                        return (
                                            <div key={e.userId} className={`podium-player ${podiumClass}`}>
                                                <div className="podium-avatar">
                                                    {getMedal(e.rank)}
                                                </div>
                                                {badge && <div className="podium-badge">{badge.icon}</div>}
                                                <div className="podium-name">{e.userName.split(' ')[0]}</div>
                                                <div className="podium-pts">
                                                    <PointCounter target={e.points} />
                                                    <span style={{ fontSize: '0.65rem', opacity: 0.7 }}>pts</span>
                                                </div>
                                                {e.streak >= 2 && (
                                                    <div className="streak-fire">🔥 ×{e.streak}</div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            )}

                            {/* Full list */}
                            <div className="leaderboard stagger-children" style={{ marginTop: '12px' }}>
                                {contest.entries.map((entry) => {
                                    const badge = getBadge(entry);
                                    const rankChanged = prevRanks[entry.userId] && prevRanks[entry.userId] !== entry.rank;
                                    const moved = prevRanks[entry.userId] ? prevRanks[entry.userId] - entry.rank : 0;
                                    const flash = newPoints[entry.userId];
                                    return (
                                        <div
                                            key={entry.userId}
                                            className={`leaderboard-row rank-${entry.rank} animate-fade-in-up ${entry.userId === user.id ? 'lb-me' : ''}`}
                                        >
                                            <div className="rank-badge">{getMedal(entry.rank)}</div>
                                            <div className="lb-info">
                                                <span className="lb-name">{entry.userName}</span>
                                                <div className="lb-badges">
                                                    {entry.userId === user.id && <span className="badge badge-purple" style={{ fontSize: '0.55rem', padding: '2px 8px' }}>YOU</span>}
                                                    {badge && <span className="lb-badge-icon" title={badge.label}>{badge.icon}</span>}
                                                    {entry.streak >= 2 && <span className="lb-streak">🔥{entry.streak}</span>}
                                                </div>
                                            </div>
                                            {moved > 0 && <span className="rank-moved up">▲{moved}</span>}
                                            {moved < 0 && <span className="rank-moved down">▼{Math.abs(moved)}</span>}
                                            <div className="lb-points">
                                                <span className="lb-pts-value">
                                                    <PointCounter target={entry.points} duration={800} />
                                                </span>
                                                <span className="lb-pts-label">pts</span>
                                                {flash && (
                                                    <span className={`pts-flash ${flash.startsWith('+') ? 'positive' : 'negative'}`}>
                                                        {flash}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </>
                    ) : (
                        <div className="glass-card-static text-center" style={{ padding: 'var(--space-2xl)' }}>
                            <p style={{ fontSize: '2.5rem', marginBottom: 'var(--space-md)' }}>⏳</p>
                            <p style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>No entries yet. Build your team and come back!</p>
                        </div>
                    )}

                    <div className="cr-actions" style={{ marginTop: 'var(--space-md)' }}>
                        <button className="btn btn-primary w-full" onClick={() => navigate(`/match/${contest.matchId}`)}>
                            ⚡ Build Your XI
                        </button>
                        {!liveMode && (
                            <button className="btn btn-secondary w-full" onClick={simulateLeaderboard} style={{ marginTop: 'var(--space-sm)' }}>
                                🎮 Start Live Contest
                            </button>
                        )}
                        {liveMode && (
                            <button className="btn btn-danger w-full" onClick={() => { setLiveMode(false); clearInterval(liveRef.current); }} style={{ marginTop: 'var(--space-sm)' }}>
                                ⏹ Stop Live Updates
                            </button>
                        )}
                    </div>
                </div>
            )}

            {/* Chat Tab */}
            {tab === 'chat' && (
                <div className="contest-chat animate-fade-in-up">
                    <div className="chat-messages-contest glass-card-static">
                        {(!contest.messages || contest.messages.length === 0) && (
                            <p className="chat-empty">No messages yet. Start the banter! 🎤</p>
                        )}
                        {contest.messages?.map((msg, i) => (
                            <div key={i} className={`contest-msg ${msg.userId === user.id ? 'own' : ''}`}>
                                <span className="contest-msg-name">{msg.userId === user.id ? 'You' : msg.userName}</span>
                                <span className="contest-msg-text">{msg.text}</span>
                                <span className="contest-msg-time">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                        ))}
                        <div ref={chatEndRef} />
                    </div>
                    <div className="chat-input-row" style={{ marginTop: 'var(--space-sm)' }}>
                        <input className="input-field" placeholder="Type a message..." value={message} onChange={e => setMessage(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()} />
                        <button className="btn btn-primary btn-icon" onClick={sendMessage}>➤</button>
                    </div>
                </div>
            )}
        </div>
    );
}
