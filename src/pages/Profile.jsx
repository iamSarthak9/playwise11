import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

export default function Profile() {
    const navigate = useNavigate();
    const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('fxi_current_user') || '{}'));
    const [editing, setEditing] = useState(false);
    const [name, setName] = useState(user.name || '');

    const savedTeams = JSON.parse(localStorage.getItem('fxi_saved_teams') || '[]');
    const contests = JSON.parse(localStorage.getItem('fxi_contests') || '[]');

    useEffect(() => {
        if (!user.id) navigate('/login');
    }, [user.id, navigate]);

    const avatars = ['😎', '🦊', '🐺', '🦁', '🐯', '🦅', '🐉', '🎯', '⚡', '🔥', '💎', '👑'];

    const updateAvatar = (av) => {
        const updated = { ...user, avatar: av };
        setUser(updated);
        localStorage.setItem('fxi_current_user', JSON.stringify(updated));
        const users = JSON.parse(localStorage.getItem('fxi_users') || '[]');
        localStorage.setItem('fxi_users', JSON.stringify(users.map(u => u.id === updated.id ? updated : u)));
    };

    const saveName = () => {
        const updated = { ...user, name };
        setUser(updated);
        localStorage.setItem('fxi_current_user', JSON.stringify(updated));
        const users = JSON.parse(localStorage.getItem('fxi_users') || '[]');
        localStorage.setItem('fxi_users', JSON.stringify(users.map(u => u.id === updated.id ? updated : u)));
        setEditing(false);
    };

    const logout = () => {
        localStorage.removeItem('fxi_current_user');
        navigate('/login');
    };

    return (
        <div className="page">
            <h1 className="page-title">👤 Profile</h1>

            {/* Profile Card */}
            <div className="profile-card glass-card-static animate-fade-in-up">
                <div className="profile-avatar-section">
                    <div className="profile-avatar">{user.avatar || '😎'}</div>
                    <div className="avatar-picker">
                        {avatars.map(av => (
                            <button key={av} className={`avatar-option ${user.avatar === av ? 'active' : ''}`} onClick={() => updateAvatar(av)}>
                                {av}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="profile-info">
                    {editing ? (
                        <div className="edit-name-row">
                            <input className="input-field" value={name} onChange={e => setName(e.target.value)} />
                            <button className="btn btn-primary btn-sm" onClick={saveName}>Save</button>
                        </div>
                    ) : (
                        <div className="profile-name-row">
                            <h2 className="profile-name">{user.name}</h2>
                            <button className="btn btn-secondary btn-sm" onClick={() => setEditing(true)}>✏️ Edit</button>
                        </div>
                    )}
                    <p className="profile-email">{user.email}</p>
                    <span className="badge badge-cyan">{user.favoriteSport === 'cricket' ? '🏏 Cricket' : '⚽ Football'} Fan</span>
                </div>
            </div>

            {/* Stats */}
            <div className="profile-stats glass-card-static animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                <h3 className="section-title">📊 Career Stats</h3>
                <div className="stats-grid">
                    <div className="stat-card">
                        <span className="stat-icon">📋</span>
                        <span className="stat-value">{savedTeams.length}</span>
                        <span className="stat-label">Teams Built</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-icon">🏆</span>
                        <span className="stat-value">{contests.length}</span>
                        <span className="stat-label">Contests</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-icon">📅</span>
                        <span className="stat-value">{user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }) : 'N/A'}</span>
                        <span className="stat-label">Member Since</span>
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="profile-actions animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                <button className="btn btn-danger w-full" onClick={logout}>
                    🚪 Sign Out
                </button>
            </div>
        </div>
    );
}
