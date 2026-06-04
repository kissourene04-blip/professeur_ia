import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase('professeur_ia.db');

export function initializeDatabase() {
  db.transaction((tx) => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS lecons (id TEXT PRIMARY KEY NOT NULL, title TEXT, description TEXT, level TEXT);`
    );
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS exercices (id TEXT PRIMARY KEY NOT NULL, title TEXT, type TEXT, answer TEXT);`
    );
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS progression (id TEXT PRIMARY KEY NOT NULL, score INTEGER, updatedAt TEXT);`
    );
  });
}

export default db;
