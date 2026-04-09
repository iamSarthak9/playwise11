// Dream11 Scoring Engine

// Cricket scoring rules (per Dream11 format)
export const cricketScoringRules = {
    batting: {
        run: 1,
        boundary: 1, // bonus per 4
        six: 2, // bonus per 6
        halfCentury: 8,
        century: 16,
        duck: -2, // BAT/WK/ALL only
        thirtyBonus: 4,
    },
    bowling: {
        wicket: 25,
        maidenOver: 8,
        threeWickets: 4,
        fourWickets: 8,
        fiveWickets: 16,
        bonusEcon: { // per over bowled, bonus/penalty
            below5: 6,
            below6: 4,
            below7: 2,
            above10: -2,
            above11: -4,
            above12: -6,
        }
    },
    fielding: {
        catch: 8,
        stumping: 12,
        runOut: 6, // direct
    },
    captain: 2, // multiplier
    viceCaptain: 1.5,
};

// Football scoring rules
export const footballScoringRules = {
    forward: { goal: 6, assist: 3, cleanSheet: 0 },
    midfielder: { goal: 5, assist: 3, cleanSheet: 1 },
    defender: { goal: 6, assist: 3, cleanSheet: 4 },
    goalkeeper: { goal: 6, assist: 3, cleanSheet: 4, penaltySave: 3, saves3: 1 },
    penalties: { yellowCard: -1, redCard: -3, ownGoal: -2, penaltyMiss: -2 },
    captain: 2,
    viceCaptain: 1.5,
};

// Simulate fantasy points for a player
export function simulatePlayerPoints(player, sport) {
    const isHighForm = player.stats.recentForm === 'High';
    const isMedForm = player.stats.recentForm === 'Medium';
    const baseMultiplier = isHighForm ? 1.3 : isMedForm ? 1.0 : 0.7;

    let points = 0;

    if (sport === 'cricket') {
        const role = player.role;
        if (role === 'BAT' || role === 'WK' || role === 'ALL') {
            const runs = Math.floor((Math.random() * 60 + 10) * baseMultiplier);
            points += runs * cricketScoringRules.batting.run;
            if (runs >= 100) points += cricketScoringRules.batting.century;
            else if (runs >= 50) points += cricketScoringRules.batting.halfCentury;
            else if (runs >= 30) points += cricketScoringRules.batting.thirtyBonus;
            else if (runs === 0 && role !== 'BOWL') points += cricketScoringRules.batting.duck;
            points += Math.floor(runs / 15) * cricketScoringRules.batting.boundary;
        }
        if (role === 'BOWL' || role === 'ALL') {
            const wickets = Math.floor(Math.random() * 4 * baseMultiplier);
            points += wickets * cricketScoringRules.bowling.wicket;
            if (wickets >= 5) points += cricketScoringRules.bowling.fiveWickets;
            else if (wickets >= 4) points += cricketScoringRules.bowling.fourWickets;
            else if (wickets >= 3) points += cricketScoringRules.bowling.threeWickets;
        }
        if (role === 'WK') points += Math.floor(Math.random() * 2) * cricketScoringRules.fielding.stumping;
        points += Math.floor(Math.random() * 2) * cricketScoringRules.fielding.catch;
    } else {
        const role = player.role;
        if (role === 'FWD') {
            const goals = Math.random() < 0.3 * baseMultiplier ? Math.ceil(Math.random() * 2) : 0;
            const assists = Math.random() < 0.25 * baseMultiplier ? 1 : 0;
            points += goals * footballScoringRules.forward.goal + assists * footballScoringRules.forward.assist;
        } else if (role === 'MID') {
            const goals = Math.random() < 0.2 * baseMultiplier ? 1 : 0;
            const assists = Math.random() < 0.3 * baseMultiplier ? 1 : 0;
            const cs = Math.random() < 0.35 ? 1 : 0;
            points += goals * footballScoringRules.midfielder.goal + assists * footballScoringRules.midfielder.assist + cs * footballScoringRules.midfielder.cleanSheet;
        } else if (role === 'DEF') {
            const goals = Math.random() < 0.08 * baseMultiplier ? 1 : 0;
            const assists = Math.random() < 0.15 * baseMultiplier ? 1 : 0;
            const cs = Math.random() < 0.4 ? 1 : 0;
            points += goals * footballScoringRules.defender.goal + assists * footballScoringRules.defender.assist + cs * footballScoringRules.defender.cleanSheet;
        } else if (role === 'GK') {
            const cs = Math.random() < 0.4 ? 1 : 0;
            const saves = Math.floor(Math.random() * 6 + 2);
            points += cs * footballScoringRules.goalkeeper.cleanSheet + Math.floor(saves / 3) * footballScoringRules.goalkeeper.saves3;
        }
        // Yellow card chance
        if (Math.random() < 0.15) points += footballScoringRules.penalties.yellowCard;
    }

    // Base appearance points
    points += 4;

    return Math.max(0, Math.round(points));
}

// Calculate total team points
export function calculateTeamPoints(team, captain, viceCaptain, sport) {
    let total = 0;
    team.forEach(player => {
        let pts = simulatePlayerPoints(player, sport);
        if (player.id === captain) pts *= cricketScoringRules.captain;
        else if (player.id === viceCaptain) pts *= cricketScoringRules.viceCaptain;
        total += pts;
    });
    return Math.round(total);
}
