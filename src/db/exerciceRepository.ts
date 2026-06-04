import db from './database';

export function saveExercice(exercice: { id: string; title: string; type: string; answer: string }) {
  db.transaction((tx) => {
    tx.executeSql(
      'INSERT OR REPLACE INTO exercices (id, title, type, answer) VALUES (?, ?, ?, ?)',
      [exercice.id, exercice.title, exercice.type, exercice.answer]
    );
  });
}

export function getExercices(callback: (rows: any[]) => void) {
  db.transaction((tx) => {
    tx.executeSql('SELECT * FROM exercices', [], (_, result) => {
      callback(result.rows._array);
    });
  });
}
