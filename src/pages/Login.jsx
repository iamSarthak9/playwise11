import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Auth.css';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        const users = JSON.parse(localStorage.getItem('fxi_users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            localStorage.setItem('fxi_current_user', JSON.stringify(user));
            navigate('/');
        } else {
            setError('Invalid email or password');
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-bg-decoration"></div>
            <div className="auth-container animate-fade-in-up">
                <div className="auth-header">
                    <span className="auth-logo">⚡</span>
                    <h1 className="auth-title">Fantasy<span className="text-gradient">XI</span></h1>
                    <p className="auth-subtitle">Your AI-Powered Fantasy Sports Assistant</p>
                </div>

                <form className="auth-form glass-card-static" onSubmit={handleLogin}>
                    <h2 className="auth-form-title">Welcome Back</h2>

                    {error && <div className="auth-error">{error}</div>}

                    <div className="input-group">
                        <label>Email</label>
                        <input className="input-field" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <input className="input-field" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
                    </div>

                    <button className="btn btn-primary btn-lg w-full" type="submit">
                        Sign In
                    </button>

                    <p className="auth-switch">
                        Don't have an account? <Link to="/signup">Sign Up</Link>
                    </p>
                </form>
            </div>
        </div>
    );
}
