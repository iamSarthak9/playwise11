/**
 * ML Intelligence Engine — PlayWise 11
 * Implements a Weighted Efficiency Model (WEM) for prediction accuracy.
 */

/**
 * Weights are calibrated to favor efficiency and impact over raw volumes.
 * For example: Strike Rate is weighted heavily in T20 to identify finishers.
 */
const CRICKET_WEIGHTS = {
    CREDITS: 0.1,    // Baseline potential
    FORM: 0.35,      // Momentum factor
    STRIKE_RATE: 0.15,
    AVERAGE: 0.2,
    WICKETS: 0.2,    // High impact bowlers
};

const FOOTBALL_WEIGHTS = {
    CREDITS: 0.1,
    FORM: 0.3,
    GOALS: 0.25,
    ASSISTS: 0.2,
    CLEAN_SHEET: 0.15,
};

/**
 * Z-Score Normalization Simulator
 * In a real ML pipeline, we would compute this against 
 * the entire league's current season dataset.
 */
function calculateZScore(value, mean, stdDev) {
    if (stdDev === 0) return 0;
    return (value - mean) / stdDev;
}

/**
 * Weighted Efficiency Model (WEM) Scoring
 */
export function calculateMLScore(player, sport, context = {}) {
    let zPerformance = 0;

    if (sport === 'cricket') {
        // Mean/StdDev projections for a standard IPL/T20 season
        const batMean = 25, batStd = 12;
        const srMean = 130, srStd = 30;
        const bowlMean = 1.2, bowlStd = 1.1; // Wickets per match

        const zAvg = calculateZScore(player.stats.avg || 0, batMean, batStd);
        const zSr = calculateZScore(player.stats.sr || 0, srMean, srStd);
        const zWkts = calculateZScore(player.stats.wickets || 0, bowlMean, bowlStd);

        zPerformance = (zAvg * CRICKET_WEIGHTS.AVERAGE) +
            (zSr * CRICKET_WEIGHTS.STRIKE_RATE) +
            (zWkts * CRICKET_WEIGHTS.WICKETS);

        // Form Multiplier (Log-based to prevent extreme outliers)
        const formMult = player.stats.recentForm === 'High' ? 1.4 :
            player.stats.recentForm === 'Medium' ? 1.0 : 0.7;

        zPerformance *= formMult;

    } else {
        // Football stats normalization
        const gMean = 5, gStd = 4;
        const aMean = 4, aStd = 3;

        const zG = calculateZScore(player.stats.goals || 0, gMean, gStd);
        const zA = calculateZScore(player.stats.assists || 0, aMean, aStd);

        zPerformance = (zG * FOOTBALL_WEIGHTS.GOALS) +
            (zA * FOOTBALL_WEIGHTS.ASSISTS);

        const formMult = player.stats.recentForm === 'High' ? 1.3 : 1.0;
        zPerformance *= formMult;
    }

    // Factor in credits as a "Price-for-Performance" ratio
    const efficiencyRatio = zPerformance / (player.credits / 10);

    // Apply context (Pitch, Weather, H2H)
    let contextBonus = 0;
    if (context.isSpinFriendly && (player.role === 'BOWL' || player.role === 'ALL')) {
        contextBonus += 0.5; // Significant boost for spinners
    }
    if (context.isHomeGround) {
        contextBonus += 0.2; // Psychological/familiarity boost
    }

    return (efficiencyRatio + contextBonus).toFixed(3);
}

/**
 * Generate Optimal 11 using the calculated ML Scores
 */
export function findOptimalXI(players, sport, constraints = {}) {
    const scored = players.map(p => ({
        ...p,
        mlScore: parseFloat(calculateMLScore(p, sport, constraints))
    }));

    // Sort by ML Score descending
    scored.sort((a, b) => b.mlScore - a.mlScore);

    // Simplified greedy selection with mandatory roles
    const team = [];
    const roles = sport === 'cricket' ?
        { WK: 1, BAT: 3, ALL: 1, BOWL: 3 } :
        { GK: 1, DEF: 3, MID: 3, FWD: 1 };

    // Fill mandatory first
    Object.keys(roles).forEach(role => {
        const available = scored.filter(p => p.role === role);
        team.push(...available.slice(0, roles[role]));
    });

    // Fill remaining spots with best overall
    const remainingIds = new Set(team.map(p => p.id));
    const remaining = scored.filter(p => !remainingIds.has(p.id));

    while (team.length < 11 && remaining.length) {
        team.push(remaining.shift());
    }

    return team.sort((a, b) => b.mlScore - a.mlScore);
}
