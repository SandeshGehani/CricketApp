import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('sandeshjoapp.db');

export const DatabaseService = {
    init: () => {
        db.execSync(`
      CREATE TABLE IF NOT EXISTS matches (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT,
        overs INTEGER,
        location TEXT,
        date TEXT,
        tossWinner TEXT,
        decision TEXT,
        status TEXT DEFAULT 'ongoing',
        syncStatus TEXT DEFAULT 'pending'
      );
    `);
        db.execSync(`
      CREATE TABLE IF NOT EXISTS balls (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        matchId INTEGER,
        overNo INTEGER,
        ballNo INTEGER,
        striker TEXT,
        nonStriker TEXT,
        bowler TEXT,
        runs INTEGER,
        extras TEXT,
        wicketType TEXT,
        syncStatus TEXT DEFAULT 'pending'
      );
    `);
        console.log("Database initialized");
    },

    createMatch: (matchData) => {
        const { title, overs, location, date, tossWinner, decision } = matchData;
        const result = db.runSync(
            'INSERT INTO matches (title, overs, location, date, tossWinner, decision) VALUES (?, ?, ?, ?, ?, ?)',
            [title, overs, location, date, tossWinner, decision]
        );
        return result.lastInsertRowId;
    },

    getMatches: () => {
        return db.getAllSync('SELECT * FROM matches ORDER BY date DESC');
    },

    getMatch: (id) => {
        return db.getFirstSync('SELECT * FROM matches WHERE id = ?', [id]);
    }
};
