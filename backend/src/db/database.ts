import sqlite3 from "sqlite3";
import fs from "fs";
import path from "path";

const dbPath = path.join(__dirname, "../../silent-handover.sqlite");
const schemaPath = path.join(__dirname, "schema.sql");

sqlite3.verbose();

export const db = new sqlite3.Database(dbPath, (error) => {
  if (error) {
    console.error("Failed to connect to SQLite database:", error.message);
    process.exit(1);
  }

  console.log("Connected to SQLite database");
});

export function initializeDatabase(): Promise<void> {
  return new Promise((resolve, reject) => {
    const schema = fs.readFileSync(schemaPath, "utf-8");

    db.exec(schema, (error) => {
      if (error) {
        reject(error);
        return;
      }

      console.log("Database schema initialized");
      resolve();
    });
  });
}

export function runQuery(
  sql: string,
  params: unknown[] = []
): Promise<{ lastID: number; changes: number }> {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function callback(error) {
      if (error) {
        reject(error);
        return;
      }

      resolve({
        lastID: this.lastID,
        changes: this.changes
      });
    });
  });
}

export function getQuery<T>(sql: string, params: unknown[] = []): Promise<T | undefined> {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (error, row) => {
      if (error) {
        reject(error);
        return;
      }

      resolve(row as T | undefined);
    });
  });
}

export function allQuery<T>(sql: string, params: unknown[] = []): Promise<T[]> {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (error, rows) => {
      if (error) {
        reject(error);
        return;
      }

      resolve(rows as T[]);
    });
  });
}