import db from './database';

export function saveProgression(progression: { id: string; score: number; updatedAt: string }) {
  db.transaction((tx) => {
    tx.executeSql(
      'INSERT OR REPLACE INTO progression (id, score, updatedAt) VALUES (?, ?, ?)',
      [progression.id, progression.score, progression.updatedAt]
    );
  });
}

export function getProgression(callback: (rows: any[]) => void) {
  db.transaction((tx) => {
    tx.executeSql('SELECT * FROM progression', [], (_, result) => {
      callback(result.rows._array);
    });
  });
}
