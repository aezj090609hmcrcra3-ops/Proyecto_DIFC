from __future__ import annotations

import os
import sqlite3
from datetime import date, datetime, timedelta
from pathlib import Path

from flask import g
from mysql.connector import connect as mysql_connect
from werkzeug.security import generate_password_hash


DATABASE_PATH = Path(
    os.environ.get(
        "DIF_DATABASE_PATH",
        str(Path(__file__).resolve().parents[1] / "data" / "dif_familiar.db"),
    )
)
DATABASE_DRIVER = os.environ.get("DIF_DB_DRIVER", "sqlite").strip().lower()

SQLITE_SCHEMA = """
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    full_name TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'Administración',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS people (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL DEFAULT '',
    email TEXT NOT NULL DEFAULT '',
    municipality TEXT NOT NULL,
    notes TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS professionals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    position TEXT NOT NULL,
    email TEXT NOT NULL DEFAULT '',
    phone TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS cases (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    person_id INTEGER NOT NULL REFERENCES people(id) ON DELETE RESTRICT,
    assigned_to_id INTEGER REFERENCES professionals(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    case_type TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'En valoración',
    priority TEXT NOT NULL DEFAULT 'Media',
    opened_at TEXT NOT NULL,
    next_action TEXT NOT NULL DEFAULT '',
    summary TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS appointments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    case_id INTEGER REFERENCES cases(id) ON DELETE SET NULL,
    person_id INTEGER NOT NULL REFERENCES people(id) ON DELETE RESTRICT,
    professional_id INTEGER NOT NULL REFERENCES professionals(id) ON DELETE RESTRICT,
    start_at TEXT NOT NULL,
    appointment_type TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Programada',
    notes TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
"""

MYSQL_SCHEMA = """
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(120) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(160) NOT NULL,
    role VARCHAR(80) NOT NULL DEFAULT 'Administración',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS sessions (
    token_hash CHAR(64) PRIMARY KEY,
    user_id BIGINT NOT NULL,
    expires_at VARCHAR(40) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS people (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(180) NOT NULL,
    phone VARCHAR(40) NOT NULL DEFAULT '',
    email VARCHAR(180) NOT NULL DEFAULT '',
    municipality VARCHAR(120) NOT NULL,
    notes TEXT NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS professionals (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(180) NOT NULL,
    position VARCHAR(160) NOT NULL,
    email VARCHAR(180) NOT NULL DEFAULT '',
    phone VARCHAR(40) NOT NULL DEFAULT '',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS cases (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    person_id BIGINT NOT NULL,
    assigned_to_id BIGINT NULL,
    title VARCHAR(240) NOT NULL,
    case_type VARCHAR(100) NOT NULL,
    status VARCHAR(40) NOT NULL DEFAULT 'En valoración',
    priority VARCHAR(20) NOT NULL DEFAULT 'Media',
    opened_at DATE NOT NULL,
    next_action VARCHAR(10) NOT NULL DEFAULT '',
    summary TEXT NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (person_id) REFERENCES people(id) ON DELETE RESTRICT,
    FOREIGN KEY (assigned_to_id) REFERENCES professionals(id) ON DELETE SET NULL
);
CREATE TABLE IF NOT EXISTS appointments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    case_id BIGINT NULL,
    person_id BIGINT NOT NULL,
    professional_id BIGINT NOT NULL,
    start_at DATETIME NOT NULL,
    appointment_type VARCHAR(100) NOT NULL,
    status VARCHAR(40) NOT NULL DEFAULT 'Programada',
    notes TEXT NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (case_id) REFERENCES cases(id) ON DELETE SET NULL,
    FOREIGN KEY (person_id) REFERENCES people(id) ON DELETE RESTRICT,
    FOREIGN KEY (professional_id) REFERENCES professionals(id) ON DELETE RESTRICT
);
"""


class MySQLConnection:
    def __init__(self, connection):
        self.connection = connection

    def execute(self, statement: str, parameters: tuple = ()):
        cursor = self.connection.cursor(dictionary=True)
        cursor.execute(statement.replace("?", "%s"), parameters)
        return MySQLCursor(cursor)

    def executemany(self, statement: str, parameters: list[tuple]) -> None:
        cursor = self.connection.cursor()
        cursor.executemany(statement.replace("?", "%s"), parameters)
        cursor.close()

    def commit(self) -> None:
        self.connection.commit()

    def rollback(self) -> None:
        self.connection.rollback()

    def close(self) -> None:
        self.connection.close()


class MySQLCursor:
    def __init__(self, cursor):
        self.cursor = cursor

    def fetchone(self):
        try:
            return self.cursor.fetchone()
        finally:
            self.cursor.close()

    def fetchall(self):
        try:
            return self.cursor.fetchall()
        finally:
            self.cursor.close()

    @property
    def lastrowid(self):
        value = self.cursor.lastrowid
        self.cursor.close()
        return value

    def close(self) -> None:
        self.cursor.close()


def connect_database():
    if DATABASE_DRIVER == "sqlite":
        DATABASE_PATH.parent.mkdir(parents=True, exist_ok=True)
        connection = sqlite3.connect(DATABASE_PATH)
        connection.row_factory = sqlite3.Row
        connection.execute("PRAGMA foreign_keys = ON")
        return connection
    if DATABASE_DRIVER == "mysql":
        return MySQLConnection(
            mysql_connect(
                host=os.environ.get("DIF_MYSQL_HOST", "localhost"),
                port=int(os.environ.get("DIF_MYSQL_PORT", "3306")),
                user=os.environ.get("DIF_MYSQL_USER", "root"),
                password=os.environ.get("DIF_MYSQL_PASSWORD", ""),
                database=os.environ.get("DIF_MYSQL_DATABASE", "dif_familiar"),
                charset="utf8mb4",
            )
        )
    raise ValueError("DIF_DB_DRIVER debe ser 'sqlite' o 'mysql'.")


def get_db():
    if "db" not in g:
        g.db = connect_database()
    return g.db


def close_db(error: BaseException | None = None) -> None:
    del error
    connection = g.pop("db", None)
    if connection is not None:
        connection.close()


def initialize_database() -> None:
    connection = connect_database()
    if DATABASE_DRIVER == "sqlite":
        connection.executescript(SQLITE_SCHEMA)
    else:
        for statement in MYSQL_SCHEMA.split(";"):
            if statement.strip():
                cursor = connection.execute(statement)
                cursor.close()

    username = os.environ.get("DIF_ADMIN_USER", "admin@dif.local").strip().lower()
    password = os.environ.get("DIF_ADMIN_PASSWORD", "DIF2026!")
    user_exists = connection.execute(
        "SELECT id FROM users WHERE username = ?", (username,)
    ).fetchone()
    if user_exists is None:
        connection.execute(
            "INSERT INTO users (username, password_hash, full_name, role) "
            "VALUES (?, ?, ?, ?)",
            (
                username,
                generate_password_hash(password),
                "Coordinación Jurídica",
                "Administración",
            ),
        )

    if connection.execute("SELECT COUNT(*) AS total FROM people").fetchone()["total"] == 0:
        people = [
            ("María Elena Torres", "555 010 2040", "m.torres@example.test", "Centro", "Registro de demostración."),
            ("José Luis Ramírez", "555 010 3188", "j.ramirez@example.test", "San Miguel", "Registro de demostración."),
            ("Ana Sofía Cruz", "555 010 4821", "a.cruz@example.test", "Las Flores", "Registro de demostración."),
        ]
        connection.executemany(
            "INSERT INTO people (full_name, phone, email, municipality, notes) "
            "VALUES (?, ?, ?, ?, ?)",
            people,
        )

    if connection.execute("SELECT COUNT(*) AS total FROM professionals").fetchone()["total"] == 0:
        connection.executemany(
            "INSERT INTO professionals (full_name, position, email, phone) "
            "VALUES (?, ?, ?, ?)",
            [
                ("Lic. Daniela Reyes", "Asesora jurídica familiar", "daniela.reyes@example.test", "555 020 1130"),
                ("Lic. Mateo Salgado", "Trabajo social", "mateo.salgado@example.test", "555 020 2270"),
            ],
        )

    if connection.execute("SELECT COUNT(*) AS total FROM cases").fetchone()["total"] == 0:
        today = date.today()
        connection.executemany(
            "INSERT INTO cases "
            "(person_id, assigned_to_id, title, case_type, status, priority, opened_at, next_action, summary) "
            "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
            [
                (1, 1, "Orientación por convenio familiar", "Orientación jurídica", "En seguimiento", "Alta", today.isoformat(), (today + timedelta(days=2)).isoformat(), "Caso ficticio para conocer el flujo de atención."),
                (2, 2, "Acompañamiento y canalización", "Trabajo social", "En valoración", "Media", (today - timedelta(days=3)).isoformat(), (today + timedelta(days=4)).isoformat(), "Registro de demostración sin información real."),
                (3, 1, "Asesoría en convivencia familiar", "Convivencia familiar", "Abierto", "Baja", (today - timedelta(days=1)).isoformat(), (today + timedelta(days=6)).isoformat(), "Caso ficticio de ejemplo."),
            ],
        )

    if connection.execute("SELECT COUNT(*) AS total FROM appointments").fetchone()["total"] == 0:
        now = datetime.now().replace(second=0, microsecond=0)
        connection.executemany(
            "INSERT INTO appointments "
            "(case_id, person_id, professional_id, start_at, appointment_type, status, notes) "
            "VALUES (?, ?, ?, ?, ?, ?, ?)",
            [
                (1, 1, 1, (now + timedelta(hours=3)).isoformat(), "Primera asesoría", "Programada", "Cita ficticia de demostración."),
                (2, 2, 2, (now + timedelta(days=1)).isoformat(), "Seguimiento", "Programada", "Cita ficticia de demostración."),
                (3, 3, 1, (now + timedelta(days=2)).isoformat(), "Orientación", "Por confirmar", "Cita ficticia de demostración."),
            ],
        )

    connection.commit()
    connection.close()


def initialize_app(app) -> None:
    app.teardown_appcontext(close_db)
    with app.app_context():
        initialize_database()
