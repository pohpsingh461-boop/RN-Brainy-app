import * as SQLite from 'expo-sqlite';
import { v4 as uuidv4 } from 'uuid';

const db = SQLite.openDatabase('smartoffice.db');

export interface Document {
  id: string;
  title: string;
  type: 'document' | 'spreadsheet';
  content: string;
  createdAt: number;
  updatedAt: number;
  isSynced: boolean;
}

export interface File {
  id: string;
  fileName: string;
  fileUri: string;
  fileSize: number;
  mimeType: string;
  createdAt: number;
  isSynced: boolean;
}

export interface SpreadsheetCell {
  id: string;
  documentId: string;
  rowIndex: number;
  columnIndex: number;
  value: string;
  formula?: string;
}

export async function initializeDatabase() {
  return new Promise<void>((resolve, reject) => {
    db.transaction((tx) => {
      // Create documents table
      tx.executeSql(
        `CREATE TABLE IF NOT EXISTS documents (
          id TEXT PRIMARY KEY,
          title TEXT NOT NULL,
          type TEXT NOT NULL,
          content TEXT,
          createdAt INTEGER NOT NULL,
          updatedAt INTEGER NOT NULL,
          isSynced INTEGER DEFAULT 0
        );`,
        [],
        () => console.log('Documents table created'),
        (_, error) => {
          console.error('Error creating documents table:', error);
          return false;
        }
      );

      // Create files table
      tx.executeSql(
        `CREATE TABLE IF NOT EXISTS files (
          id TEXT PRIMARY KEY,
          fileName TEXT NOT NULL,
          fileUri TEXT NOT NULL,
          fileSize INTEGER NOT NULL,
          mimeType TEXT,
          createdAt INTEGER NOT NULL,
          isSynced INTEGER DEFAULT 0
        );`,
        [],
        () => console.log('Files table created'),
        (_, error) => {
          console.error('Error creating files table:', error);
          return false;
        }
      );

      // Create spreadsheet_data table
      tx.executeSql(
        `CREATE TABLE IF NOT EXISTS spreadsheet_data (
          id TEXT PRIMARY KEY,
          documentId TEXT NOT NULL,
          rowIndex INTEGER NOT NULL,
          columnIndex INTEGER NOT NULL,
          value TEXT,
          formula TEXT,
          FOREIGN KEY(documentId) REFERENCES documents(id)
        );`,
        [],
        () => console.log('Spreadsheet data table created'),
        (_, error) => {
          console.error('Error creating spreadsheet_data table:', error);
          return false;
        }
      );
    }, reject, resolve);
  });
}

// Document operations
export async function createDocument(
  title: string,
  type: 'document' | 'spreadsheet'
): Promise<Document> {
  const id = uuidv4();
  const now = Date.now();

  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        'INSERT INTO documents (id, title, type, content, createdAt, updatedAt, isSynced) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [id, title, type, '', now, now, 0],
        () => {
          resolve({
            id,
            title,
            type,
            content: '',
            createdAt: now,
            updatedAt: now,
            isSynced: false,
          });
        },
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
}

export async function getDocuments(): Promise<Document[]> {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        'SELECT * FROM documents ORDER BY updatedAt DESC',
        [],
        (_, result) => {
          const documents = result.rows._array.map((row: any) => ({
            ...row,
            isSynced: Boolean(row.isSynced),
          }));
          resolve(documents);
        },
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
}

export async function getDocument(id: string): Promise<Document | null> {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        'SELECT * FROM documents WHERE id = ?',
        [id],
        (_, result) => {
          if (result.rows.length > 0) {
            const row = result.rows._array[0];
            resolve({
              ...row,
              isSynced: Boolean(row.isSynced),
            });
          } else {
            resolve(null);
          }
        },
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
}

export async function updateDocument(
  id: string,
  title: string,
  content: string
): Promise<void> {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        'UPDATE documents SET title = ?, content = ?, updatedAt = ?, isSynced = ? WHERE id = ?',
        [title, content, Date.now(), 0, id],
        () => resolve(),
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
}

export async function deleteDocument(id: string): Promise<void> {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        'DELETE FROM documents WHERE id = ?',
        [id],
        () => resolve(),
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
}

// File operations
export async function createFile(
  fileName: string,
  fileUri: string,
  fileSize: number,
  mimeType: string
): Promise<File> {
  const id = uuidv4();
  const now = Date.now();

  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        'INSERT INTO files (id, fileName, fileUri, fileSize, mimeType, createdAt, isSynced) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [id, fileName, fileUri, fileSize, mimeType, now, 0],
        () => {
          resolve({
            id,
            fileName,
            fileUri,
            fileSize,
            mimeType,
            createdAt: now,
            isSynced: false,
          });
        },
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
}

export async function getFiles(): Promise<File[]> {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        'SELECT * FROM files ORDER BY createdAt DESC',
        [],
        (_, result) => {
          const files = result.rows._array.map((row: any) => ({
            ...row,
            isSynced: Boolean(row.isSynced),
          }));
          resolve(files);
        },
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
}

export async function deleteFile(id: string): Promise<void> {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        'DELETE FROM files WHERE id = ?',
        [id],
        () => resolve(),
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
}

// Spreadsheet operations
export async function updateSpreadsheetCell(
  documentId: string,
  rowIndex: number,
  columnIndex: number,
  value: string,
  formula?: string
): Promise<void> {
  const id = uuidv4();

  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        'INSERT OR REPLACE INTO spreadsheet_data (id, documentId, rowIndex, columnIndex, value, formula) VALUES (?, ?, ?, ?, ?, ?)',
        [id, documentId, rowIndex, columnIndex, value, formula || null],
        () => resolve(),
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
}

export async function getSpreadsheetData(documentId: string): Promise<SpreadsheetCell[]> {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        'SELECT * FROM spreadsheet_data WHERE documentId = ? ORDER BY rowIndex, columnIndex',
        [documentId],
        (_, result) => {
          resolve(result.rows._array);
        },
        (_, error) => {
          reject(error);
          return false;
        }
      );
    });
  });
}
