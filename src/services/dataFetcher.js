/**
 * Data Fetcher Service — PlayWise 11
 * Handles real-time data from Cricket and Football APIs
 */

const CRICBUZZ_API_KEY = import.meta.env.VITE_CRICBUZZ_API_KEY || '7625190d2dmshd635fc818788574p10abb8jsn0d54a96133f4';
const FOOTBALL_API_KEY = import.meta.env.VITE_FOOTBALL_API_KEY || 'd75668a6a59610514110804f345dee43';

const CRICBUZZ_BASE_URL = 'https://cricbuzz-cricket.prapidapi.com';
const FOOTBALL_BASE_URL = 'https://api.football-data.org/v4';

// Simple in-memory cache to prevent excessive API calls
const cache = {
    matches: { data: null, timestamp: 0 },
    playerStats: {},
};

const CACHE_TTL = 1000 * 60 * 15; // 15 minutes

/**
 * Fetch upcoming cricket matches using Cricbuzz RapidAPI
 */
export async function fetchCricketMatches() {
    const now = Date.now();
    if (cache.matches.data && (now - cache.matches.timestamp < CACHE_TTL)) {
        return cache.matches.data;
    }

    try {
        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-key': CRICBUZZ_API_KEY,
                'x-rapidapi-host': 'cricbuzz-cricket.prapidapi.com'
            }
        };

        const response = await fetch(`${CRICBUZZ_BASE_URL}/matches/v1/recent`, options);
        const result = await response.json();

        // Cricbuzz response mapping
        const formatted = result.typeMatches?.flatMap(type =>
            type.seriesMatches?.flatMap(series =>
                series.seriesAdWrapper?.matches?.map(m => ({
                    id: `c-${m.matchInfo.matchId}`,
                    sport: 'cricket',
                    teamHome: m.matchInfo.team1.teamName,
                    teamAway: m.matchInfo.team2.teamName,
                    time: new Date(parseInt(m.matchInfo.startDate)).toISOString(),
                    venue: m.matchInfo.venueInfo.ground,
                    status: m.matchInfo.status,
                    series: series.seriesAdWrapper.seriesName
                }))
            )
        ).filter(Boolean).slice(0, 10) || [];

        cache.matches.data = formatted;
        cache.matches.timestamp = now;
        return formatted;
    } catch (error) {
        console.error('Error fetching cricket matches:', error);
        return [];
    }
}

/**
 * Fetch lineups/squads for a specific match
 */
export async function fetchCricketSquads(matchId) {
    const numericId = matchId.replace('c-', '');
    if (cache.playerStats[numericId]) return cache.playerStats[numericId];

    try {
        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-key': CRICBUZZ_API_KEY,
                'x-rapidapi-host': 'cricbuzz-cricket.prapidapi.com'
            }
        };

        // Attempt to get lineups from scorecard first (most accurate for live/recent)
        const response = await fetch(`${CRICBUZZ_BASE_URL}/mcenter/v1/${numericId}/scard`, options);
        const result = await response.json();

        if (result.scoreCard) {
            // Map playing 11 reliably from both teams
            const players = [];
            result.scoreCard.forEach(innings => {
                const teamName = innings.batTeamDetails.batTeamName;
                // Get all batsmen (including those who didn't bat if API provides them)
                if (innings.batTeamDetails.batsmenData) {
                    Object.values(innings.batTeamDetails.batsmenData).forEach(b => {
                        if (!players.find(p => p.id === b.batId)) {
                            players.push({ id: b.batId, name: b.batName, role: b.role || 'BAT', team: teamName });
                        }
                    });
                }
                // Also check bowlers for the other team
                if (innings.bowlTeamDetails && innings.bowlTeamDetails.bowlersData) {
                    const bowlTeamName = innings.bowlTeamDetails.bowlTeamName;
                    Object.values(innings.bowlTeamDetails.bowlersData).forEach(b => {
                        if (!players.find(p => p.id === b.bowlerId)) {
                            players.push({ id: b.bowlerId, name: b.bowlerName, role: b.role || 'BOWL', team: bowlTeamName });
                        }
                    });
                }
            });

            if (players.length >= 16) { // Heuristic check for two teams
                cache.playerStats[numericId] = players;
                return players;
            }
        }

        // Fallback to squads if scorecard not complete
        const squadsRes = await fetch(`${CRICBUZZ_BASE_URL}/matches/v1/${numericId}/squads`, options);
        const squadsResult = await squadsRes.json();

        // Better mapping for squads
        const allSquadPlayers = [];
        if (squadsResult.players) {
            Object.keys(squadsResult.players).forEach(teamKey => {
                const teamPlayers = squadsResult.players[teamKey];
                const teamName = teamKey === 'team1' ? squadsResult.team1Name : squadsResult.team2Name;
                teamPlayers.forEach(p => {
                    allSquadPlayers.push({
                        id: p.id,
                        name: p.name,
                        role: p.role || 'BAT',
                        team: teamName || (teamKey === 'team1' ? 'Team 1' : 'Team 2')
                    });
                });
            });
        }

        const finalPlayers = allSquadPlayers.length > 0 ? allSquadPlayers : null;
        cache.playerStats[numericId] = finalPlayers;
        return finalPlayers;
    } catch (error) {
        console.error('Error fetching squads:', error);
        return null;
    }
}

/**
 * Fetch football matches (PL, CL, etc.)
 */
export async function fetchFootballMatches() {
    try {
        const response = await fetch(`${FOOTBALL_BASE_URL}/matches`, {
            headers: { 'X-Auth-Token': FOOTBALL_API_KEY }
        });
        const result = await response.json();

        return result.matches?.map(m => ({
            id: `f-${m.id}`,
            sport: 'football',
            teamHome: m.homeTeam.name,
            teamAway: m.awayTeam.name,
            time: m.utcDate,
            venue: m.venue || 'TBA',
            status: m.status,
            league: m.competition.name
        })) || [];
    } catch (error) {
        console.error('Error fetching football matches:', error);
        return [];
    }
}

/**
 * Fetch detailed player stats for ML analysis
 * In a real app, this would hit a specific player stats endpoint
 */
export async function fetchPlayerStats(playerId, sport) {
    const cacheKey = `${sport}-${playerId}`;
    if (cache.playerStats[cacheKey]) return cache.playerStats[cacheKey];

    // Logic to fetch from respective API endpoints...
    // For now, we return a mock that mimics the real API structure
    // but would be replaced with actual fetch() calls
    return null;
}
