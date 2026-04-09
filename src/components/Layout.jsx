import { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import ChatPanel from './ChatPanel';

export default function Layout() {
    const [chatOpen, setChatOpen] = useState(false);
    const [currentMatchId, setCurrentMatchId] = useState(null);
    const [theme, setTheme] = useState(() => localStorage.getItem('pw11_theme') || 'light');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('pw11_theme', theme);
    }, [theme]);

    const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

    return (
        <div className="app-layout">
            {/* Background decorations */}
            <div className="bg-decoration bg-decoration-1"></div>
            <div className="bg-decoration bg-decoration-2"></div>
            <div className="bg-decoration bg-decoration-3"></div>

            <Navbar onToggleChat={() => setChatOpen(!chatOpen)} theme={theme} onToggleTheme={toggleTheme} />

            <main>
                <Outlet context={{ setCurrentMatchId, currentMatchId }} />
            </main>

            <ChatPanel
                isOpen={chatOpen}
                onClose={() => setChatOpen(false)}
                matchId={currentMatchId}
            />
        </div>
    );
}
