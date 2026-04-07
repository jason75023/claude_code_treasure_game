import Database from 'better-sqlite3';
import path from 'path';

const db = new Database(path.join(process.cwd(), 'treasure.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    username   TEXT    NOT NULL UNIQUE,
    password   TEXT    NOT NULL,
    created_at TEXT    DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS game_scores (
    id       INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id  INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    score    INTEGER NOT NULL,
    outcome  TEXT    NOT NULL CHECK(outcome IN ('win','loss','tie')),
    saved_at TEXT    DEFAULT (datetime('now'))
  );
`);

export default db;
