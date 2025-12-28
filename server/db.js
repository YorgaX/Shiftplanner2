const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');
const path = require('path');

let db;

async function initDB() {
  db = await open({
    filename: path.join(__dirname, 'scheduler.sqlite'),
    driver: sqlite3.Database
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE,
      password TEXT
    );

    CREATE TABLE IF NOT EXISTS settings (
      user_id INTEGER PRIMARY KEY,
      shift_mode INTEGER DEFAULT 8,
      guards_morning INTEGER DEFAULT 1,
      guards_afternoon INTEGER DEFAULT 1,
      guards_night INTEGER DEFAULT 1,
      guards_day INTEGER DEFAULT 1,
      monthly_target INTEGER DEFAULT 20,
      setup_completed INTEGER DEFAULT 0,
      FOREIGN KEY(user_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS workers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      first_name TEXT,
      last_name TEXT,
      email TEXT,
      phone TEXT,
      contract_type TEXT,
      min_monthly_fund INTEGER,
      shift_preferences TEXT,
      relationship_preferences TEXT,
      FOREIGN KEY(user_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS shifts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      worker_id INTEGER,
      date TEXT,
      shift_type TEXT,
      FOREIGN KEY(user_id) REFERENCES users(id),
      FOREIGN KEY(worker_id) REFERENCES workers(id)
    );
  `);

  console.log('Database initialized');
  return db;
}

function getDB() {
  if (!db) {
    throw new Error('Database not initialized');
  }
  return db;
}

module.exports = { initDB, getDB };
