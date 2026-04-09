// Mock player data for Cricket and Football
const p = (id, name, role, team, credits, stats) => ({ id, name, role, team, credits, stats, img: role === 'GK' || role === 'WK' ? '🧤' : role === 'DEF' ? '🛡️' : role === 'BOWL' ? '🎯' : role === 'ALL' ? '⭐' : '🏏' });

export const cricketPlayers = {
    c1: {
        team1: [
            p('mi1', 'Rohit Sharma', 'BAT', 'MI', 10, { avg: 31.2, sr: 130.5, recentForm: 'High', matches: 45 }),
            p('mi2', 'Ishan Kishan', 'WK', 'MI', 9, { avg: 28.5, sr: 138.2, recentForm: 'Medium', matches: 35 }),
            p('mi3', 'Suryakumar Yadav', 'BAT', 'MI', 10.5, { avg: 35.8, sr: 145.3, recentForm: 'High', matches: 50 }),
            p('mi4', 'Tilak Varma', 'BAT', 'MI', 8.5, { avg: 33.1, sr: 132, recentForm: 'High', matches: 25 }),
            p('mi5', 'Hardik Pandya', 'ALL', 'MI', 9.5, { avg: 27.4, sr: 142.8, wickets: 15, recentForm: 'Medium', matches: 40 }),
            p('mi6', 'Tim David', 'BAT', 'MI', 8, { avg: 24.6, sr: 158.3, recentForm: 'Medium', matches: 20 }),
            p('mi7', 'Jasprit Bumrah', 'BOWL', 'MI', 10, { wickets: 32, econ: 6.8, recentForm: 'High', matches: 45 }),
            p('mi8', 'Piyush Chawla', 'BOWL', 'MI', 7.5, { wickets: 18, econ: 7.9, recentForm: 'Low', matches: 22 }),
            p('mi9', 'Gerald Coetzee', 'BOWL', 'MI', 8.5, { wickets: 14, econ: 8.2, recentForm: 'High', matches: 12 }),
            p('mi10', 'Naman Dhir', 'ALL', 'MI', 7, { avg: 22.1, sr: 140.5, recentForm: 'Medium', matches: 10 }),
            p('mi11', 'Akash Madhwal', 'BOWL', 'MI', 8, { wickets: 11, econ: 8.5, recentForm: 'Medium', matches: 15 }),
        ],
        team2: [
            p('csk1', 'Ruturaj Gaikwad', 'BAT', 'CSK', 9.5, { avg: 37.2, sr: 128.4, recentForm: 'High', matches: 40 }),
            p('csk2', 'Devon Conway', 'WK', 'CSK', 9, { avg: 32.8, sr: 125.6, recentForm: 'Medium', matches: 30 }),
            p('csk3', 'Shivam Dube', 'ALL', 'CSK', 8.5, { avg: 29.5, sr: 140.2, wickets: 5, recentForm: 'High', matches: 28 }),
            p('csk4', 'Ravindra Jadeja', 'ALL', 'CSK', 9, { avg: 25.3, sr: 130.1, wickets: 22, recentForm: 'High', matches: 50 }),
            p('csk5', 'MS Dhoni', 'WK', 'CSK', 8.5, { avg: 24.8, sr: 135.7, recentForm: 'Medium', matches: 60 }),
            p('csk6', 'Matheesha Pathirana', 'BOWL', 'CSK', 8.5, { wickets: 20, econ: 7.2, recentForm: 'High', matches: 18 }),
            p('csk7', 'Deepak Chahar', 'BOWL', 'CSK', 8, { wickets: 16, econ: 7.5, recentForm: 'Medium', matches: 25 }),
            p('csk8', 'Tushar Deshpande', 'BOWL', 'CSK', 7, { wickets: 12, econ: 8.8, recentForm: 'Low', matches: 15 }),
            p('csk9', 'Maheesh Theekshana', 'BOWL', 'CSK', 8.5, { wickets: 15, econ: 7.1, recentForm: 'Medium', matches: 22 }),
            p('csk10', 'Ajinkya Rahane', 'BAT', 'CSK', 8, { avg: 28.5, sr: 132.4, recentForm: 'Medium', matches: 45 }),
            p('csk11', 'Daryl Mitchell', 'ALL', 'CSK', 9, { avg: 31.2, sr: 128.5, wickets: 4, recentForm: 'High', matches: 20 }),
        ]
    },
    c2: {
        team1: [
            p('rcb1', 'Virat Kohli', 'BAT', 'RCB', 10.5, { avg: 40.2, sr: 131.5, recentForm: 'High', matches: 60 }),
            p('rcb2', 'Faf du Plessis', 'BAT', 'RCB', 9.5, { avg: 33.8, sr: 134.2, recentForm: 'Medium', matches: 35 }),
            p('rcb3', 'Glenn Maxwell', 'ALL', 'RCB', 9, { avg: 26.4, sr: 155.8, wickets: 8, recentForm: 'Low', matches: 30 }),
            p('rcb4', 'Dinesh Karthik', 'WK', 'RCB', 8, { avg: 22.3, sr: 148.5, recentForm: 'Medium', matches: 40 }),
            p('rcb5', 'Mohammed Siraj', 'BOWL', 'RCB', 9, { wickets: 28, econ: 7.8, recentForm: 'High', matches: 35 }),
            p('rcb6', 'Wanindu Hasaranga', 'ALL', 'RCB', 8.5, { avg: 15.2, sr: 120, wickets: 24, recentForm: 'High', matches: 28 }),
            p('rcb7', 'Rajat Patidar', 'BAT', 'RCB', 8.5, { avg: 30.5, sr: 135.2, recentForm: 'High', matches: 20 }),
            p('rcb8', 'Cameron Green', 'ALL', 'RCB', 9, { avg: 28.4, sr: 142.1, wickets: 10, recentForm: 'Medium', matches: 25 }),
            p('rcb9', 'Anuj Rawat', 'WK', 'RCB', 7.5, { avg: 21.2, sr: 128.5, recentForm: 'Medium', matches: 15 }),
            p('rcb10', 'Yash Dayal', 'BOWL', 'RCB', 8, { wickets: 12, econ: 8.6, recentForm: 'Medium', matches: 12 }),
            p('rcb11', 'Lockie Ferguson', 'BOWL', 'RCB', 8.5, { wickets: 18, econ: 8.2, recentForm: 'High', matches: 22 }),
        ],
        team2: [
            p('kkr1', 'Shreyas Iyer', 'BAT', 'KKR', 9.5, { avg: 32.5, sr: 126.8, recentForm: 'High', matches: 38 }),
            p('kkr2', 'Venkatesh Iyer', 'ALL', 'KKR', 8.5, { avg: 26.8, sr: 138.4, wickets: 6, recentForm: 'Medium', matches: 22 }),
            p('kkr3', 'Andre Russell', 'ALL', 'KKR', 10, { avg: 28.6, sr: 170.5, wickets: 18, recentForm: 'Medium', matches: 45 }),
            p('kkr4', 'Sunil Narine', 'ALL', 'KKR', 9, { avg: 18.5, sr: 160.2, wickets: 30, recentForm: 'High', matches: 50 }),
            p('kkr5', 'Phil Salt', 'WK', 'KKR', 9, { avg: 30.2, sr: 152.6, recentForm: 'High', matches: 18 }),
            p('kkr6', 'Varun Chakravarthy', 'BOWL', 'KKR', 8.5, { wickets: 22, econ: 6.9, recentForm: 'High', matches: 30 }),
            p('kkr7', 'Rinku Singh', 'BAT', 'KKR', 9, { avg: 35.8, sr: 148.5, recentForm: 'High', matches: 25 }),
            p('kkr8', 'Mitchell Starc', 'BOWL', 'KKR', 10, { wickets: 25, econ: 8.1, recentForm: 'Medium', matches: 40 }),
            p('kkr9', 'Harshit Rana', 'BOWL', 'KKR', 7.5, { wickets: 14, econ: 8.4, recentForm: 'High', matches: 12 }),
            p('kkr10', 'Angkrish Raghuvanshi', 'BAT', 'KKR', 7, { avg: 25.4, sr: 138.2, recentForm: 'Medium', matches: 8 }),
            p('kkr11', 'Ramandeep Singh', 'ALL', 'KKR', 7.5, { avg: 20.8, sr: 145.4, recentForm: 'Medium', matches: 10 }),
        ]
    },
    c3: {
        team1: [
            p('rr1', 'Yashasvi Jaiswal', 'BAT', 'RR', 10, { avg: 35.5, sr: 148.2, recentForm: 'High', matches: 25 }),
            p('rr2', 'Jos Buttler', 'WK', 'RR', 10, { avg: 36.8, sr: 142.5, recentForm: 'Medium', matches: 40 }),
            p('rr3', 'Sanju Samson', 'WK', 'RR', 9.5, { avg: 29.4, sr: 136.8, recentForm: 'High', matches: 45 }),
            p('rr4', 'Shimron Hetmyer', 'BAT', 'RR', 8, { avg: 25.2, sr: 155.3, recentForm: 'Medium', matches: 22 }),
            p('rr5', 'R Ashwin', 'ALL', 'RR', 8.5, { avg: 15.8, sr: 110.2, wickets: 20, recentForm: 'Medium', matches: 35 }),
            p('rr6', 'Trent Boult', 'BOWL', 'RR', 9, { wickets: 26, econ: 7.5, recentForm: 'High', matches: 35 }),
            p('rr7', 'Yuzvendra Chahal', 'BOWL', 'RR', 9.5, { wickets: 35, econ: 7.2, recentForm: 'High', matches: 50 }),
            p('rr8', 'Riyan Parag', 'BAT', 'RR', 8.5, { avg: 38.2, sr: 142.4, recentForm: 'High', matches: 30 }),
            p('rr9', 'Dhruv Jurel', 'WK', 'RR', 8, { avg: 26.5, sr: 135.8, recentForm: 'Medium', matches: 20 }),
            p('rr10', 'Avesh Khan', 'BOWL', 'RR', 8, { wickets: 18, econ: 8.4, recentForm: 'Medium', matches: 25 }),
            p('rr11', 'Sandeep Sharma', 'BOWL', 'RR', 8.5, { wickets: 22, econ: 7.8, recentForm: 'High', matches: 35 }),
        ],
        team2: [
            p('dc1', 'David Warner', 'BAT', 'DC', 9.5, { avg: 34.2, sr: 140.8, recentForm: 'Medium', matches: 50 }),
            p('dc2', 'Rishabh Pant', 'WK', 'DC', 9.5, { avg: 30.5, sr: 148.2, recentForm: 'High', matches: 42 }),
            p('dc3', 'Axar Patel', 'ALL', 'DC', 8.5, { avg: 22.4, sr: 130.5, wickets: 18, recentForm: 'High', matches: 38 }),
            p('dc4', 'Kuldeep Yadav', 'BOWL', 'DC', 9, { wickets: 25, econ: 7.4, recentForm: 'High', matches: 28 }),
            p('dc5', 'Anrich Nortje', 'BOWL', 'DC', 8.5, { wickets: 18, econ: 7.8, recentForm: 'Medium', matches: 22 }),
            p('dc6', 'Mitchell Marsh', 'ALL', 'DC', 9, { avg: 28.8, sr: 135.6, wickets: 8, recentForm: 'Medium', matches: 20 }),
            p('dc7', 'Tristan Stubbs', 'BAT', 'DC', 8.5, { avg: 34.2, sr: 152.1, recentForm: 'High', matches: 15 }),
            p('dc8', 'Khaleel Ahmed', 'BOWL', 'DC', 8.5, { wickets: 20, econ: 8.2, recentForm: 'Medium', matches: 30 }),
            p('dc9', 'Ishant Sharma', 'BOWL', 'DC', 7.5, { wickets: 12, econ: 8.1, recentForm: 'Low', matches: 25 }),
            p('dc10', 'Prithvi Shaw', 'BAT', 'DC', 8, { avg: 24.5, sr: 138.2, recentForm: 'Low', matches: 35 }),
            p('dc11', 'Abhishek Porel', 'WK', 'DC', 7.5, { avg: 21.8, sr: 130.4, recentForm: 'Medium', matches: 12 }),
        ]
    }
};

export const footballPlayers = {
    f1: {
        team1: [
            p('mci1', 'Ederson', 'GK', 'MCI', 9, { cleanSheets: 12, saves: 68, recentForm: 'High', matches: 30 }),
            p('mci2', 'Rúben Dias', 'DEF', 'MCI', 9, { tackles: 45, interceptions: 32, goals: 2, recentForm: 'High', matches: 28 }),
            p('mci3', 'Kyle Walker', 'DEF', 'MCI', 8, { tackles: 38, assists: 3, recentForm: 'Medium', matches: 25 }),
            p('mci4', 'Rodri', 'MID', 'MCI', 9.5, { goals: 6, assists: 8, passAcc: 92, recentForm: 'High', matches: 30 }),
            p('mci5', 'Kevin De Bruyne', 'MID', 'MCI', 10.5, { goals: 8, assists: 16, recentForm: 'High', matches: 28 }),
            p('mci6', 'Bernardo Silva', 'MID', 'MCI', 9, { goals: 5, assists: 7, recentForm: 'Medium', matches: 30 }),
            p('mci7', 'Phil Foden', 'MID', 'MCI', 9.5, { goals: 12, assists: 8, recentForm: 'High', matches: 28 }),
            p('mci8', 'Erling Haaland', 'FWD', 'MCI', 11, { goals: 28, assists: 5, recentForm: 'High', matches: 30 }),
        ],
        team2: [
            p('ars1', 'David Raya', 'GK', 'ARS', 8.5, { cleanSheets: 14, saves: 72, recentForm: 'High', matches: 30 }),
            p('ars2', 'William Saliba', 'DEF', 'ARS', 9, { tackles: 52, interceptions: 40, recentForm: 'High', matches: 30 }),
            p('ars3', 'Gabriel', 'DEF', 'ARS', 8.5, { tackles: 42, goals: 4, recentForm: 'High', matches: 28 }),
            p('ars4', 'Declan Rice', 'MID', 'ARS', 9.5, { goals: 5, assists: 6, tackles: 65, recentForm: 'High', matches: 30 }),
            p('ars5', 'Martin Ødegaard', 'MID', 'ARS', 10, { goals: 9, assists: 12, recentForm: 'High', matches: 28 }),
            p('ars6', 'Bukayo Saka', 'MID', 'ARS', 10, { goals: 14, assists: 11, recentForm: 'High', matches: 30 }),
            p('ars7', 'Gabriel Jesus', 'FWD', 'ARS', 8.5, { goals: 8, assists: 6, recentForm: 'Medium', matches: 25 }),
            p('ars8', 'Kai Havertz', 'FWD', 'ARS', 9, { goals: 10, assists: 5, recentForm: 'High', matches: 28 }),
        ]
    },
    f2: {
        team1: [
            p('rma1', 'Thibaut Courtois', 'GK', 'RMA', 9, { cleanSheets: 11, saves: 62, recentForm: 'High', matches: 25 }),
            p('rma2', 'Dani Carvajal', 'DEF', 'RMA', 8, { tackles: 35, assists: 4, recentForm: 'Medium', matches: 22 }),
            p('rma3', 'Antonio Rüdiger', 'DEF', 'RMA', 8.5, { tackles: 48, interceptions: 38, recentForm: 'High', matches: 28 }),
            p('rma4', 'Jude Bellingham', 'MID', 'RMA', 10.5, { goals: 15, assists: 8, recentForm: 'High', matches: 28 }),
            p('rma5', 'Luka Modrić', 'MID', 'RMA', 8.5, { goals: 3, assists: 7, recentForm: 'Medium', matches: 25 }),
            p('rma6', 'Vinícius Jr.', 'FWD', 'RMA', 11, { goals: 18, assists: 10, recentForm: 'High', matches: 28 }),
            p('rma7', 'Kylian Mbappé', 'FWD', 'RMA', 11.5, { goals: 22, assists: 6, recentForm: 'High', matches: 28 }),
        ],
        team2: [
            p('bar1', 'ter Stegen', 'GK', 'BAR', 8.5, { cleanSheets: 10, saves: 70, recentForm: 'Medium', matches: 26 }),
            p('bar2', 'Ronald Araújo', 'DEF', 'BAR', 8.5, { tackles: 46, interceptions: 35, recentForm: 'High', matches: 24 }),
            p('bar3', 'Jules Koundé', 'DEF', 'BAR', 8, { tackles: 40, assists: 3, recentForm: 'Medium', matches: 26 }),
            p('bar4', 'Pedri', 'MID', 'BAR', 9.5, { goals: 6, assists: 9, recentForm: 'High', matches: 26 }),
            p('bar5', 'Gavi', 'MID', 'BAR', 8.5, { goals: 4, assists: 5, recentForm: 'Medium', matches: 20 }),
            p('bar6', 'Lamine Yamal', 'FWD', 'BAR', 10, { goals: 12, assists: 14, recentForm: 'High', matches: 28 }),
            p('bar7', 'Robert Lewandowski', 'FWD', 'BAR', 10.5, { goals: 20, assists: 4, recentForm: 'High', matches: 28 }),
        ]
    },
    f3: {
        team1: [
            p('bay1', 'Manuel Neuer', 'GK', 'BAY', 8.5, { cleanSheets: 10, saves: 55, recentForm: 'Medium', matches: 25 }),
            p('bay2', 'Dayot Upamecano', 'DEF', 'BAY', 8, { tackles: 42, interceptions: 30, recentForm: 'Medium', matches: 26 }),
            p('bay3', 'Joshua Kimmich', 'MID', 'BAY', 9.5, { goals: 4, assists: 12, recentForm: 'High', matches: 28 }),
            p('bay4', 'Jamal Musiala', 'MID', 'BAY', 10, { goals: 14, assists: 9, recentForm: 'High', matches: 28 }),
            p('bay5', 'Leroy Sané', 'FWD', 'BAY', 9, { goals: 10, assists: 8, recentForm: 'Medium', matches: 26 }),
            p('bay6', 'Harry Kane', 'FWD', 'BAY', 11, { goals: 30, assists: 8, recentForm: 'High', matches: 28 }),
        ],
        team2: [
            p('bvb1', 'Gregor Kobel', 'GK', 'BVB', 8, { cleanSheets: 8, saves: 65, recentForm: 'High', matches: 26 }),
            p('bvb2', 'Nico Schlotterbeck', 'DEF', 'BVB', 8, { tackles: 48, interceptions: 36, recentForm: 'High', matches: 26 }),
            p('bvb3', 'Julian Brandt', 'MID', 'BVB', 9, { goals: 7, assists: 10, recentForm: 'High', matches: 26 }),
            p('bvb4', 'Marco Reus', 'MID', 'BVB', 8, { goals: 5, assists: 6, recentForm: 'Medium', matches: 20 }),
            p('bvb5', 'Donyell Malen', 'FWD', 'BVB', 8.5, { goals: 9, assists: 4, recentForm: 'Medium', matches: 24 }),
            p('bvb6', 'Niclas Füllkrug', 'FWD', 'BVB', 9, { goals: 12, assists: 3, recentForm: 'High', matches: 26 }),
        ]
    }
};

export function getPlayersForMatch(matchId) {
    const data = matchId.startsWith('c') ? cricketPlayers[matchId] : footballPlayers[matchId];
    if (!data) return [];
    return [...data.team1, ...data.team2];
}

export function getPlayersByTeam(matchId) {
    const data = matchId.startsWith('c') ? cricketPlayers[matchId] : footballPlayers[matchId];
    return data || { team1: [], team2: [] };
}
