// AI Engine — Simulated team generation with explainability

import { getPlayersForMatch } from '../data/players';
import { calculateMLScore, findOptimalXI } from '../services/mlEngine';

export function generateTeam(matchId, userThoughts = {}) {
    const allPlayers = getPlayersForMatch(matchId);
    if (!allPlayers.length) return { team: [], captain: null, viceCaptain: null, tradeoffs: [], bench: [] };

    const sport = matchId.startsWith('c') ? 'cricket' : 'football';

    // Use ML Engine to find the optimal 11
    const team = findOptimalXI(allPlayers, sport, userThoughts);

    // Remaining players become bench
    const teamIds = new Set(team.map(p => p.id));
    const bench = allPlayers
        .filter(p => !teamIds.has(p.id))
        .map(p => ({ ...p, mlScore: calculateMLScore(p, sport, userThoughts) }))
        .sort((a, b) => b.mlScore - a.mlScore)
        .slice(0, 5);

    // Captain = highest ML score, Vice-Captain = second highest
    const captain = team[0]?.id || null;
    const viceCaptain = team[1]?.id || null;

    // Tradeoffs remain manual/simulated for now for high-quality English feedback
    const tradeoffs = [];
    if (userThoughts?.selectedPlayers) {
        const selectedIds = team.map(p => p.id);
        userThoughts.selectedPlayers.forEach(pickId => {
            if (!selectedIds.includes(pickId)) {
                const userPlayer = allPlayers.find(p => p.id === pickId);
                const replacement = team.find(p => p.role === userPlayer?.role && !userThoughts.selectedPlayers.includes(p.id));
                if (userPlayer && replacement) {
                    tradeoffs.push({
                        userPick: userPlayer,
                        aiPick: replacement,
                        reason: `Our ML model prioritizes ${replacement.name} (WEM Score: ${replacement.mlScore}) over ${userPlayer.name} due to better projected efficiency and venue favorability.`
                    });
                }
            }
        });
    }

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
