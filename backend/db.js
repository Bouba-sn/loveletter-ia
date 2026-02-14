const sqlite3 = require("sqlite3").verbose();

// crée le fichier database.db s'il n'existe pas
const db = new sqlite3.Database("./database.db", (err) => {
  if (err) {
    console.error("Erreur connexion DB :", err);
  } else {
    console.log("Connecté à SQLite ✅");
  }
});

db.serialize(() => {

  // Table USERS (important pour le futur)
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE,
      is_premium INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Table LETTERS
  db.run(`
    CREATE TABLE IF NOT EXISTS letters (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      sender TEXT NOT NULL,
      recipient TEXT NOT NULL,
      relation TEXT,
      tone TEXT,
      memory TEXT,
      content TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

      user_id INTEGER,
      FOREIGN KEY(user_id) REFERENCES users(id)
    )
  `);

});

module.exports = db;
