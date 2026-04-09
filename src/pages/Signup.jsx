import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Auth.css';

export default function Signup() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [sport, setSport] = useState('cricket');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSignup = (e) => {
        e.preventDefault();
        const users = JSON.parse(localStorage.getItem('fxi_users') || '[]');
        if (users.find(u => u.email === email)) {
            setError('Email already registered');
            return;
        }
        const user = {
            id: Date.now().toString(),
            name,
            email,
            password,
            favoriteSport: sport,
            avatar: '😎',
            stats: { teamsCreated: 0, wins: 0, contests: 0 },
            createdAt: new Date().toISOString()
        };
        users.push(user);
        localStorage.setItem('fxi_users', JSON.stringify(users));
        localStorage.setItem('fxi_current_user', JSON.stringify(user));
        navigate('/');
    };

    return (
        <div className="auth-page">
            <div className="auth-bg-decoration"></div>
            <div className="auth-container animate-fade-in-up">
                <div className="auth-header">
                    <span className="auth-logo">⚡</span>
                    <h1 className="auth-title">Fantasy<span className="text-gradient">XI</span></h1>
                    <p className="auth-subtitle">Create your account & start winning</p>
                </div>

                <form className="auth-form glass-card-static" onSubmit={handleSignup}>
                    <h2 className="auth-form-title">Join the Game</h2>

                    {error && <div className="auth-error">{error}</div>}

                    <div className="input-group">
                        <label>Display Name</label>
                        <input className="input-field" type="text" placeholder="ProPlayer420" value={name} onChange={e => setName(e.target.value)} required />
                    </div>

                    <div className="input-group">
                        <label>Email</label>
                        <input className="input-field" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <input className="input-field" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} />
                    </div>

                    <div className="input-group">
                        <label>Favorite Sport</label>
                        <div className="toggle-group">
                            <button type="button" className={`toggle-option ${sport === 'cricket' ? 'active' : ''}`} onClick={() => setSport('cricket')}>🏏 Cricket</button>
                            <button type="button" className={`toggle-option ${sport === 'football' ? 'active' : ''}`} onClick={() => setSport('football')}>⚽ Football</button>
                        </div>
                    </div>

                    <button className="btn btn-primary btn-lg w-full" type="submit">
                        Create Account
                    </button>

                    <p className="auth-switch">
                        Already have an account? <Link to="/login">Sign In</Link>
                    </p>
                </form>
            </div>
        </div>
    );
}
