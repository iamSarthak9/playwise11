import { useState, useEffect } from 'react';
import { useParams, useNavigate, useOutletContext } from 'react-router-dom';
import { getMatchById } from '../data/matches';
import { getPlayersForMatch, getPlayersByTeam } from '../data/players';
import { generateTeam } from '../utils/aiEngine';
import { fetchCricketSquads } from '../services/dataFetcher';
import './MatchDetail.css';

export default function MatchDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { setCurrentMatchId } = useOutletContext();
    const match = getMatchById(id);
    const allPlayers = getPlayersForMatch(id);
    const playersByTeam = getPlayersByTeam(id);

    const [phase, setPhase] = useState('thoughts'); // thoughts | team | manual
    const [thoughts, setThoughts] = useState({ text: '', selectedPlayers: [], confidence: 50, pitchRead: '', tossExpect: '', weatherFeel: '' });
    const [generatedData, setGeneratedData] = useState(null);
    const [captain, setCaptain] = useState(null);
    const [viceCaptain, setViceCaptain] = useState(null);
    const [lockedPlayers, setLockedPlayers] = useState([]);
    const [isGenerating, setIsGenerating] = useState(false);
    const [squad, setSquad] = useState(null);
    const [manualSelection, setManualSelection] = useState([]);

    useEffect(() => {
        setCurrentMatchId(id);
        // Fetch real-time squads if applicable
        if (id.startsWith('c')) {
            fetchCricketSquads(id).then(data => {
                if (data && data.length > 0) setSquad(data);
            });
        }
        return () => setCurrentMatchId(null);
    }, [id, setCurrentMatchId]);

    if (!match) return <div className="page"><h1>Match not found</h1></div>;

    const togglePlayer = (pid) => {
        setThoughts(prev => ({
            ...prev,
            selectedPlayers: prev.selectedPlayers.includes(pid)
                ? prev.selectedPlayers.filter(p => p !== pid)
                : [...prev.selectedPlayers, pid]
        }));
    };

    const toggleManualPlayer = (player) => {
        setManualSelection(prev => {
            const isSelected = prev.find(p => p.id === player.id);
            if (isSelected) return prev.filter(p => p.id !== player.id);
            if (prev.length >= 11) return prev; // Fantasy limit
            return [...prev, player];
        });
    };

    const handleGenerate = () => {
        setIsGenerating(true);
        setTimeout(() => {
            const result = generateTeam(id, thoughts);
            setGeneratedData(result);
            setCaptain(result.captain);
            setViceCaptain(result.viceCaptain);
            setPhase('team');
            setIsGenerating(false);
        }, 1500);
    };

    const saveTeam = (type = 'AI') => {
        const teamToSave = type === 'AI' ? generatedData?.team : manualSelection;
        if (!teamToSave || teamToSave.length === 0) return;

        const teams = JSON.parse(localStorage.getItem('fxi_saved_teams') || '[]');
        teams.push({
            id: Date.now().toString(),
            matchId: id,
            sport: match.sport,
            team: teamToSave,
            captain,
            viceCaptain,
            type: type, // 'AI' or 'Manual'
            thoughts: type === 'AI' ? thoughts : null,
            createdAt: new Date().toISOString(),
            matchLabel: `${match.team1.short} vs ${match.team2.short}`
        });
        localStorage.setItem('fxi_saved_teams', JSON.stringify(teams));
        navigate('/my-teams');
    };

    const toggleLock = (pid) => {
        setLockedPlayers(prev => prev.includes(pid) ? prev.filter(p => p !== pid) : [...prev, pid]);
    };

    const swapPlayer = (teamPlayer, benchPlayer) => {
        if (lockedPlayers.includes(teamPlayer.id)) return;
        setGeneratedData(prev => {
            const newTeam = prev.team.map(p => p.id === teamPlayer.id ? benchPlayer : p);
            const newBench = prev.bench.map(p => p.id === benchPlayer.id ? teamPlayer : p);
            return { ...prev, team: newTeam, bench: newBench };
        });
    };

    const getTagClass = (color) => `badge badge-${color}`;

    return (
        <div className="page match-detail-page">
            {/* Match Header */}
            <div className="match-header-card glass-card-static animate-fade-in-up">
                <button className="back-btn" onClick={() => navigate('/')}>← Back</button>
                <div className="match-header-top">
                    <span className="badge badge-cyan">{match.matchType}</span>
                </div>
                <div className="match-header-teams">
                    <div className="mh-team">
                        <span className="mh-logo" style={{ background: match.team1.color + '20' }}>{match.team1.logo}</span>
                        <span className="mh-name">{match.team1.name}</span>
                    </div>
                    <div className="mh-vs">VS</div>
                    <div className="mh-team">
                        <span className="mh-logo" style={{ background: match.team2.color + '20' }}>{match.team2.logo}</span>
                        <span className="mh-name">{match.team2.name}</span>
                    </div>
                </div>
                <div className="mh-meta">
                    <span>📍 {match.venue}</span>
                    <span>🏟️ {match.pitch}</span>
                    <span>🌤️ {match.weather}</span>
                </div>
            </div>

            {/* Phase Toggle */}
            <div className="phase-toggle animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                <div className="toggle-group">
                    <button className={`toggle-option ${phase === 'thoughts' ? 'active' : ''}`} onClick={() => setPhase('thoughts')}>💭 Your Thoughts</button>
                    <button className={`toggle-option ${phase === 'manual' ? 'active' : ''}`} onClick={() => setPhase('manual')}>👤 Manual XI</button>
                    <button className={`toggle-option ${phase === 'team' ? 'active' : ''}`} onClick={() => setPhase('team')} disabled={!generatedData}>⚡ AI Team</button>
                </div>
            </div>

            {/* Lineups Info */}
            {squad && (
                <div className="lineups-banner animate-fade-in-up">
                    <span className="badge badge-green">📢 Lineups Out! Official squad data fetched.</span>
                </div>
            )}

            {/* Your Match Thoughts Phase */}
            {phase === 'thoughts' && (
                <div className="thoughts-section animate-fade-in-up">
                    <div className="glass-card-static">
                        <h3 className="section-title">💭 Your Match Thoughts</h3>
                        <p className="thoughts-desc">Share your predictions — the AI will factor them into your XI!</p>

                        <div className="input-group">
                            <label>Match Prediction</label>
                            <textarea className="input-field" placeholder="Who do you think will win? Any key battles you see? Share your gut feel..." value={thoughts.text} onChange={e => setThoughts(p => ({ ...p, text: e.target.value }))} />
                        </div>

                        <div className="input-group">
                            <label>Pitch Read</label>
                            <input className="input-field" placeholder="e.g., Batting-friendly, spin track, green top..." value={thoughts.pitchRead} onChange={e => setThoughts(p => ({ ...p, pitchRead: e.target.value }))} />
                        </div>

                        <div className="thoughts-row">
                            <div className="input-group flex-1">
                                <label>Toss Expectation</label>
                                <input className="input-field" placeholder="e.g., Bat first..." value={thoughts.tossExpect} onChange={e => setThoughts(p => ({ ...p, tossExpect: e.target.value }))} />
                            </div>
                            <div className="input-group flex-1">
                                <label>Weather Gut</label>
                                <input className="input-field" placeholder="e.g., Dew factor..." value={thoughts.weatherFeel} onChange={e => setThoughts(p => ({ ...p, weatherFeel: e.target.value }))} />
                            </div>
                        </div>

                        <div className="slider-container">
                            <label>Confidence Level <span className="text-gradient">{thoughts.confidence}%</span></label>
                            <input type="range" min="0" max="100" value={thoughts.confidence} onChange={e => setThoughts(p => ({ ...p, confidence: Number(e.target.value) }))} />
                        </div>
                    </div>

                    {/* Player Selection */}
                    <div className="glass-card-static" style={{ marginTop: 'var(--space-md)' }}>
                        <h3 className="section-title">🎯 Players You Believe In</h3>
                        <p className="thoughts-desc">Select players you think will perform — AI will prioritize them</p>

                        <div className="player-team-section">
                            <h4 className="player-team-label">{match.team1.logo} {match.team1.short}</h4>
                            <div className="player-chips">
                                {playersByTeam.team1.map(p => (
                                    <button key={p.id} className={`chip ${thoughts.selectedPlayers.includes(p.id) ? 'selected' : ''}`} onClick={() => togglePlayer(p.id)}>
                                        {p.img} {p.name}
                                        {thoughts.selectedPlayers.includes(p.id) && <span className="remove">✕</span>}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="player-team-section">
                            <h4 className="player-team-label">{match.team2.logo} {match.team2.short}</h4>
                            <div className="player-chips">
                                {playersByTeam.team2.map(p => (
                                    <button key={p.id} className={`chip ${thoughts.selectedPlayers.includes(p.id) ? 'selected' : ''}`} onClick={() => togglePlayer(p.id)}>
                                        {p.img} {p.name}
                                        {thoughts.selectedPlayers.includes(p.id) && <span className="remove">✕</span>}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <button className="btn btn-primary btn-lg w-full generate-btn" onClick={handleGenerate} disabled={isGenerating}>
                        {isGenerating ? (
                            <><span className="spinner"></span> AI is analyzing...</>
                        ) : (
                            <>⚡ Generate My XI</>
                        )}
                    </button>
                </div>
            )}

            {/* Manual Selection Phase */}
            {phase === 'manual' && (
                <div className="manual-section animate-fade-in-up">
                    <div className="glass-card-static">
                        <div className="team-header-row">
                            <h3 className="section-title">👤 Build Your Manual XI</h3>
                            <span className={`badge ${manualSelection.length === 11 ? 'badge-green' : 'badge-purple'}`}>
                                {manualSelection.length}/11 Selected
                            </span>
                        </div>
                        <p className="thoughts-desc">Pick your tactical players manually from the official squads.</p>

                        <div className="player-selection-scroller">
                            <div className="player-team-section">
                                <h4 className="player-team-label">{match.team1.logo} {match.team1.short} Squad</h4>
                                <div className="manual-grid">
                                    {(squad || allPlayers).filter(p => p.team.includes(match.team1.short) || p.team === match.team1.name).map(p => (
                                        <div key={p.id} className={`player-card glass-card ${manualSelection.find(s => s.id === p.id) ? 'selected' : ''}`} onClick={() => toggleManualPlayer(p)}>
                                            <div className="pc-top">
                                                <div className="pc-info">
                                                    <span className="pc-emoji">{p.img || '👤'}</span>
                                                    <div>
                                                        <div className="pc-name">{p.name}</div>
                                                        <div className="pc-role">{p.role} • {p.credits || 9} Cr</div>
                                                    </div>
                                                </div>
                                                <div className="selection-indicator">
                                                    {manualSelection.find(s => s.id === p.id) ? '✅' : '➕'}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="player-team-section" style={{ marginTop: 'var(--space-lg)' }}>
                                <h4 className="player-team-label">{match.team2.logo} {match.team2.short} Squad</h4>
                                <div className="manual-grid">
                                    {(squad || allPlayers).filter(p => p.team.includes(match.team2.short) || p.team === match.team2.name).map(p => (
                                        <div key={p.id} className={`player-card glass-card ${manualSelection.find(s => s.id === p.id) ? 'selected' : ''}`} onClick={() => toggleManualPlayer(p)}>
                                            <div className="pc-top">
                                                <div className="pc-info">
                                                    <span className="pc-emoji">{p.img || '👤'}</span>
                                                    <div>
                                                        <div className="pc-name">{p.name}</div>
                                                        <div className="pc-role">{p.role} • {p.credits || 9} Cr</div>
                                                    </div>
                                                </div>
                                                <div className="selection-indicator">
                                                    {manualSelection.find(s => s.id === p.id) ? '✅' : '➕'}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <button className="btn btn-primary btn-lg w-full" style={{ marginTop: 'var(--space-md)' }} disabled={manualSelection.length !== 11} onClick={() => saveTeam('Manual')}>
                            💾 Save Manual Team
                        </button>
                    </div>
                </div>
            )}

            {/* AI Team Phase */}
            {phase === 'team' && generatedData && (
                <div className="team-section animate-fade-in-up">
                    {/* Tradeoffs */}
                    {generatedData.tradeoffs.length > 0 && (
                        <div className="tradeoffs-card glass-card-static">
                            <h3 className="section-title">⚖️ Tradeoff Analysis</h3>
                            {generatedData.tradeoffs.map((t, i) => (
                                <div key={i} className="tradeoff-item">
                                    <div className="tradeoff-header">
                                        <span className="badge badge-purple">👤 {t.userPick.name}</span>
                                        <span className="tradeoff-arrow">→</span>
                                        <span className="badge badge-cyan">🤖 {t.aiPick.name}</span>
                                    </div>
                                    <p className="tradeoff-reason">{t.reason}</p>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Team */}
                    <div className="glass-card-static">
                        <div className="team-header-row">
                            <h3 className="section-title">⚡ Your AI-Optimized XI</h3>
                            <span className="badge badge-green">11 Selected</span>
                        </div>
                        <div className="team-grid stagger-children">
                            {generatedData.team.map((p, i) => (
                                <div key={p.id} className={`player-card glass-card animate-fade-in-up ${captain === p.id ? 'is-captain' : ''} ${viceCaptain === p.id ? 'is-vc' : ''}`}>
                                    <div className="pc-top">
                                        <div className="pc-info">
                                            <span className="pc-emoji">{p.img}</span>
                                            <div>
                                                <div className="pc-name">{p.name}</div>
                                                <div className="pc-role">{p.role} • {p.team} • {p.credits} Cr</div>
                                                <div className="pc-ml-score">⚡ ML Efficiency: <span className="text-gradient">{(p.mlScore || 0)}</span></div>
                                            </div>
                                        </div>
                                        <button className={`lock-btn ${lockedPlayers.includes(p.id) ? 'locked' : ''}`} onClick={() => toggleLock(p.id)} title={lockedPlayers.includes(p.id) ? 'Unlock' : 'Lock'}>
                                            {lockedPlayers.includes(p.id) ? '🔒' : '🔓'}
                                        </button>
                                    </div>

                                    <div className="pc-tags">
                                        {p.tags?.map((tag, j) => (
                                            <span key={j} className={getTagClass(tag.color)}>{tag.icon} {tag.label}</span>
                                        ))}
                                    </div>

                                    <div className="pc-actions">
                                        <button className={`btn btn-sm ${captain === p.id ? 'btn-primary' : 'btn-secondary'}`} onClick={() => { setCaptain(p.id); if (viceCaptain === p.id) setViceCaptain(null); }}>
                                            👑 {captain === p.id ? 'Captain' : 'C'}
                                        </button>
                                        <button className={`btn btn-sm ${viceCaptain === p.id ? 'btn-primary' : 'btn-secondary'}`} onClick={() => { setViceCaptain(p.id); if (captain === p.id) setCaptain(null); }}>
                                            ⭐ {viceCaptain === p.id ? 'Vice-Cap' : 'VC'}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Bench */}
                    {generatedData.bench.length > 0 && (
                        <div className="glass-card-static" style={{ marginTop: 'var(--space-md)' }}>
                            <h3 className="section-title">🪑 Bench (Tap to Swap)</h3>
                            <div className="bench-list">
                                {generatedData.bench.map(bp => (
                                    <div key={bp.id} className="bench-player">
                                        <span>{bp.img} {bp.name}</span>
                                        <span className="bench-meta">{bp.role} • {bp.credits} Cr</span>
                                        <div className="bench-swap-targets">
                                            {generatedData.team.filter(tp => tp.role === bp.role && !lockedPlayers.includes(tp.id)).map(tp => (
                                                <button key={tp.id} className="btn btn-sm btn-secondary" onClick={() => swapPlayer(tp, bp)}>
                                                    ↔ {tp.name}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <button className="btn btn-primary btn-lg w-full" onClick={saveTeam} style={{ marginTop: 'var(--space-md)' }}>
                        💾 Save Team
                    </button>
                </div>
            )}
        </div>
    );
}
