// Mock match data for Cricket and Football

export const cricketMatches = [
  {
    id: 'c1',
    sport: 'cricket',
    team1: { name: 'Mumbai Indians', short: 'MI', color: '#004BA0', logo: '🔵' },
    team2: { name: 'Chennai Super Kings', short: 'CSK', color: '#FFCB05', logo: '🟡' },
    date: '2026-04-10T19:30:00',
    venue: 'Wankhede Stadium, Mumbai',
    matchType: 'IPL 2026 - Match 23',
    status: 'upcoming',
    pitch: 'Batting-friendly, dew expected',
    weather: 'Clear, 32°C',
  },
  {
    id: 'c2',
    sport: 'cricket',
    team1: { name: 'Royal Challengers', short: 'RCB', color: '#EC1C24', logo: '🔴' },
    team2: { name: 'Kolkata Knight Riders', short: 'KKR', color: '#3A225D', logo: '🟣' },
    date: '2026-04-11T15:30:00',
    venue: 'M. Chinnaswamy Stadium, Bengaluru',
    matchType: 'IPL 2026 - Match 24',
    status: 'upcoming',
    pitch: 'High-scoring, short boundaries',
    weather: 'Partly cloudy, 29°C',
  },
  {
    id: 'c3',
    sport: 'cricket',
    team1: { name: 'Rajasthan Royals', short: 'RR', color: '#EA1A85', logo: '🩷' },
    team2: { name: 'Delhi Capitals', short: 'DC', color: '#004C93', logo: '🔷' },
    date: '2026-04-12T19:30:00',
    venue: 'Sawai Mansingh Stadium, Jaipur',
    matchType: 'IPL 2026 - Match 25',
    status: 'upcoming',
    pitch: 'Spin-friendly, slow track',
    weather: 'Hot, 38°C',
  },
];

export const footballMatches = [
  {
    id: 'f1',
    sport: 'football',
    team1: { name: 'Manchester City', short: 'MCI', color: '#6CABDD', logo: '🩵' },
    team2: { name: 'Arsenal', short: 'ARS', color: '#EF0107', logo: '🔴' },
    date: '2026-04-10T22:00:00',
    venue: 'Etihad Stadium, Manchester',
    matchType: 'Premier League - GW 33',
    status: 'upcoming',
    pitch: 'Excellent condition',
    weather: 'Overcast, 14°C',
  },
  {
    id: 'f2',
    sport: 'football',
    team1: { name: 'Real Madrid', short: 'RMA', color: '#FEBE10', logo: '⚪' },
    team2: { name: 'Barcelona', short: 'BAR', color: '#A50044', logo: '🔵' },
    date: '2026-04-11T00:30:00',
    venue: 'Santiago Bernabéu, Madrid',
    matchType: 'La Liga - El Clásico',
    status: 'upcoming',
    pitch: 'Perfect condition',
    weather: 'Clear, 22°C',
  },
  {
    id: 'f3',
    sport: 'football',
    team1: { name: 'Bayern Munich', short: 'BAY', color: '#DC052D', logo: '🔴' },
    team2: { name: 'Borussia Dortmund', short: 'BVB', color: '#FDE100', logo: '🟡' },
    date: '2026-04-12T21:30:00',
    venue: 'Allianz Arena, Munich',
    matchType: 'Bundesliga - Der Klassiker',
    status: 'upcoming',
    pitch: 'Good condition',
    weather: 'Light rain, 12°C',
  },
];

export const allMatches = [...cricketMatches, ...footballMatches];

export function getMatchById(id) {
  return allMatches.find(m => m.id === id);
}

export function getMatchesBySport(sport) {
  return sport === 'cricket' ? cricketMatches : footballMatches;
}
