import db from './database';

export function saveLecon(lecon: { id: string; title: string; description: string; level: string }) {
  db.transaction((tx) => {
    tx.executeSql(
      'INSERT OR REPLACE INTO lecons (id, title, description, level) VALUES (?, ?, ?, ?)',
      [lecon.id, lecon.title, lecon.description, lecon.level]
    );
  });
}

export function getLecons(callback: (rows: any[]) => void) {
  db.transaction((tx) => {
    tx.executeSql('SELECT * FROM lecons', [], (_, result) => {
      callback(result.rows._array);
    });
  });
}
