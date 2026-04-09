import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import ChatPanel from './ChatPanel';

export default function Layout() {
    const [chatOpen, setChatOpen] = useState(false);
    const [currentMatchId, setCurrentMatchId] = useState(null);

    return (
        <div className="app-layout">
            {/* Background decorations */}
            <div className="bg-decoration bg-decoration-1"></div>
            <div className="bg-decoration bg-decoration-2"></div>
            <div className="bg-decoration bg-decoration-3"></div>

            <Navbar onToggleChat={() => setChatOpen(!chatOpen)} />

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
