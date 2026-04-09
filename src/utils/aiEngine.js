// AI Engine — Simulated team generation with explainability

import { getPlayersForMatch } from '../data/players';

const tags = {
    HIGH_FORM: { label: 'High Recent Form', color: 'cyan', icon: '🔥' },
    USER_PICK: { label: 'Your Pick', color: 'purple', icon: '👤' },
    DIFFERENTIAL: { label: 'Differential', color: 'coral', icon: '💎' },
    PITCH_FAV: { label: 'Favorable Pitch', color: 'green', icon: '🏟️' },
    VALUE_PICK: { label: 'Value Pick', color: 'amber', icon: '💰' },
    SAFE_PICK: { label: 'Safe Choice', color: 'cyan', icon: '🛡️' },
};

function scorePlayer(player, userThoughts) {
    let score = 0;
    let playerTags = [];

    // Base score from credits
    score += player.credits * 5;

    // Recent form
    if (player.stats.recentForm === 'High') {
        score += 25;
        playerTags.push(tags.HIGH_FORM);
    } else if (player.stats.recentForm === 'Medium') {
        score += 10;
    } else {
        score -= 5;
    }

    // Stats-based scoring
    if (player.stats.avg) score += player.stats.avg * 0.5;
    if (player.stats.sr) score += (player.stats.sr - 100) * 0.3;
    if (player.stats.wickets) score += player.stats.wickets * 0.8;
    if (player.stats.goals) score += player.stats.goals * 2;
    if (player.stats.assists) score += player.stats.assists * 1.5;
    if (player.stats.cleanSheets) score += player.stats.cleanSheets * 1.2;

    // User-selected players get a boost
    if (userThoughts?.selectedPlayers?.includes(player.id)) {
        score += 15 * (userThoughts.confidence / 100);
        playerTags.push(tags.USER_PICK);
    }

    // Differential (lower ownership projected)
    if (player.credits <= 8 && player.stats.recentForm !== 'Low') {
        score += 8;
        playerTags.push(tags.DIFFERENTIAL);
    }

    // Value pick
    if (player.credits <= 7.5 && player.stats.recentForm !== 'Low') {
        playerTags.push(tags.VALUE_PICK);
    }

    // Pitch favorability (for cricket bowlers on spin-friendly pitches etc.)
    if (userThoughts?.pitchRead) {
        const pitch = userThoughts.pitchRead.toLowerCase();
        if ((pitch.includes('spin') && (player.role === 'BOWL' || player.role === 'ALL')) ||
            (pitch.includes('batting') && (player.role === 'BAT' || player.role === 'WK')) ||
            (pitch.includes('pace') && player.role === 'BOWL')) {
            score += 10;
            playerTags.push(tags.PITCH_FAV);
        }
    }

    // High matches = safe pick
    if (player.stats.matches >= 40) {
        playerTags.push(tags.SAFE_PICK);
    }

    return { ...player, aiScore: score, tags: playerTags };
}

function generateTradeoffs(selectedTeam, userThoughts, allPlayers) {
    const tradeoffs = [];
    if (!userThoughts?.selectedPlayers) return tradeoffs;

    const selectedIds = selectedTeam.map(p => p.id);
    const userPicks = userThoughts.selectedPlayers;

    userPicks.forEach(pickId => {
        if (!selectedIds.includes(pickId)) {
            const userPlayer = allPlayers.find(p => p.id === pickId);
            if (userPlayer) {
                const replacement = selectedTeam.find(p => p.role === userPlayer.role && !userPicks.includes(p.id));
                if (replacement) {
                    tradeoffs.push({
                        userPick: userPlayer,
                        aiPick: replacement,
                        reason: `You picked ${userPlayer.name}, but data suggests ${replacement.name} due to ${replacement.stats.recentForm === 'High' ? 'superior recent form' :
                                replacement.credits > userPlayer.credits ? 'higher impact potential' :
                                    'better overall stats this season'
                            }. ${userPlayer.stats.recentForm === 'Low' ? `${userPlayer.name} has been in poor form recently.` : `${userPlayer.name} is still a viable pick if your gut says so!`}`
                    });
                }
            }
        }
    });

    return tradeoffs;
}

export function generateTeam(matchId, userThoughts = {}) {
    const allPlayers = getPlayersForMatch(matchId);
    if (!allPlayers.length) return { team: [], captain: null, viceCaptain: null, tradeoffs: [], bench: [] };

    const sport = matchId.startsWith('c') ? 'cricket' : 'football';

    // Score all players
    const scoredPlayers = allPlayers.map(p => scorePlayer(p, userThoughts));

    // Sort by AI score
    scoredPlayers.sort((a, b) => b.aiScore - a.aiScore);

    // Select team (11 for cricket, 11 for football)
    const teamSize = 11;
    let team = [];
    let bench = [];

    if (sport === 'cricket') {
        // Ensure role balance: min 1 WK, 3 BAT, 1 ALL, 3 BOWL
        const byRole = { WK: [], BAT: [], ALL: [], BOWL: [] };
        scoredPlayers.forEach(p => {
            if (byRole[p.role]) byRole[p.role].push(p);
        });

        // Pick minimums
        team.push(...byRole.WK.slice(0, 1));
        team.push(...byRole.BAT.slice(0, 3));
        team.push(...byRole.ALL.slice(0, 1));
        team.push(...byRole.BOWL.slice(0, 3));

        // Fill remaining spots
        const remaining = scoredPlayers.filter(p => !team.find(t => t.id === p.id));
        while (team.length < teamSize && remaining.length) {
            team.push(remaining.shift());
        }

        bench = remaining.slice(0, 5);
    } else {
        // Football: min 1 GK, 3 DEF, 3 MID, 1 FWD
        const byRole = { GK: [], DEF: [], MID: [], FWD: [] };
        scoredPlayers.forEach(p => {
            if (byRole[p.role]) byRole[p.role].push(p);
        });

        team.push(...byRole.GK.slice(0, 1));
        team.push(...byRole.DEF.slice(0, 3));
        team.push(...byRole.MID.slice(0, 3));
        team.push(...byRole.FWD.slice(0, 1));

        const remaining = scoredPlayers.filter(p => !team.find(t => t.id === p.id));
        while (team.length < teamSize && remaining.length) {
            team.push(remaining.shift());
        }

        bench = remaining.slice(0, 5);
    }

    // Captain = highest scored, Vice-Captain = second highest
    team.sort((a, b) => b.aiScore - a.aiScore);
    const captain = team[0]?.id || null;
    const viceCaptain = team[1]?.id || null;

    // Generate tradeoffs
    const tradeoffs = generateTradeoffs(team, userThoughts, allPlayers);

    return { team, captain, viceCaptain, tradeoffs, bench };
}

// AI Chatbot responses
const chatResponses = {
    greeting: [
        "Hey! I'm your Fantasy XI Assistant 🏆 Ask me about any match, player, or strategy!",
        "Welcome! Ready to build a winning team? Ask me anything about the upcoming matches.",
    ],
    matchAnalysis: {
        c1: "MI vs CSK is always a blockbuster! At Wankhede, expect a high-scoring affair. Dew factor could play a role — chase might be preferable. Bumrah vs Gaikwad will be a key battle.",
        c2: "Chinnaswamy is a batsman's paradise! Kohli has an incredible record here. But watch out for Narine — his mystery spin could be lethal even on this track.",
        c3: "Jaipur pitch tends to be slow and spin-friendly. R Ashwin and Kuldeep could be game-changers. Jaiswal has been in spectacular form though!",
        f1: "Title decider energy! Both teams are in great form. Haaland vs Saliba will be the battle to watch. De Bruyne's creativity could be the X-factor.",
        f2: "El Clásico! Mbappé and Vinícius on the same team is terrifying. But Barca's young guns Yamal and Pedri can tear apart any defense.",
        f3: "Der Klassiker! Kane has been unreal this season — 30 goals! But BVB won't make it easy at Allianz Arena.",
    },
    strategy: [
        "Pro tip: In T20s, all-rounders give you points from both batting and bowling. Always have 2-3 in your XI!",
        "Consider the toss factor — if you expect a team to chase, their batsmen get a slight edge in T20s due to dew.",
        "Differentials can win you contests! Pick 1-2 players with low ownership but high potential.",
        "Captain choice is EVERYTHING. Your captain gets 2x points. Pick someone consistent, not just a big name.",
        "In football, defenders from clean-sheet-likely teams are hidden gems. 4 points for a clean sheet adds up!",
    ],
    fallback: [
        "Great question! Based on the data, I'd say trust the form and conditions over reputation.",
        "Interesting thought! The key is balancing risk and safety in your XI.",
        "That's a solid approach! Just make sure you're not over-investing credits in one area.",
    ],
};

export function getChatResponse(message, matchId) {
    const msg = message.toLowerCase();

    if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
        return chatResponses.greeting[Math.floor(Math.random() * chatResponses.greeting.length)];
    }

    if (msg.includes('analysis') || msg.includes('preview') || msg.includes('about') || msg.includes('match')) {
        if (matchId && chatResponses.matchAnalysis[matchId]) {
            return chatResponses.matchAnalysis[matchId];
        }
        return "Select a match first, and I'll give you a detailed analysis! Head to the dashboard to pick a match.";
    }

    if (msg.includes('tip') || msg.includes('strategy') || msg.includes('advice') || msg.includes('help')) {
        return chatResponses.strategy[Math.floor(Math.random() * chatResponses.strategy.length)];
    }

    if (msg.includes('captain') || msg.includes('cap')) {
        return "For captain, always go with the player who has the highest floor (consistent scorer) rather than highest ceiling (boom or bust). Check recent form + venue record!";
    }

    if (msg.includes('differential') || msg.includes('punt')) {
        return "Differentials are players with <15% ownership who can outscore popular picks. Look for in-form players from the 7-8 credit range!";
    }

    return chatResponses.fallback[Math.floor(Math.random() * chatResponses.fallback.length)];
}
