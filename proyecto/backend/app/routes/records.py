from __future__ import annotations

import sqlite3
from datetime import date, datetime

from flask import Blueprint, jsonify, request
from mysql.connector import IntegrityError as MySQLIntegrityError

from app.db import DATABASE_DRIVER, get_db

records_bp = Blueprint("records", __name__)
FOLIO_EXPRESSION = (
    "CONCAT('AJF-', YEAR(c.opened_at), '-', LPAD(c.id, 4, '0'))"
    if DATABASE_DRIVER == "mysql"
    else "'AJF-' || strftime('%Y', c.opened_at) || '-' || printf('%04d', c.id)"
)

RESOURCES = {
"personas": {
        "table": "people",
        "fields": ("full_name", "phone", "email", "municipality", "notes"),
        "required": ("full_name", "phone", "email", "municipality", "notes"),
        "select": "SELECT p.*, (SELECT COUNT(*) FROM cases c WHERE c.person_id = p.id) AS case_count "
        "FROM people p ORDER BY p.id DESC",
    },
    "profesionales": {
        "table": "professionals",
        "fields": ("full_name", "position", "email", "phone"),
        "required": ("full_name", "position", "email", "phone"),
        "select": "SELECT p.*, (SELECT COUNT(*) FROM cases c WHERE c.assigned_to_id = p.id) AS case_count "
        "FROM professionals p ORDER BY p.full_name",
    },
    "expedientes": {
        "table": "cases",
        "fields": ("person_id", "assigned_to_id", "title", "case_type", "status", "priority", "opened_at", "next_action", "summary"),
        "required": ("person_id", "assigned_to_id", "title", "case_type", "status", "priority", "opened_at", "next_action", "summary"),
        "select": f"SELECT c.*, {FOLIO_EXPRESSION} AS folio, "
        "p.full_name AS person_name, pr.full_name AS professional_name "
        "FROM cases c JOIN people p ON p.id = c.person_id "
        "LEFT JOIN professionals pr ON pr.id = c.assigned_to_id ORDER BY c.id DESC",
    },
    "citas": {
        "table": "appointments",
        "fields": ("case_id", "person_id", "professional_id", "start_at", "appointment_type", "status", "notes"),
        "required": ("case_id", "person_id", "professional_id", "start_at", "appointment_type", "status", "notes"),
        "select": "SELECT a.*, p.full_name AS person_name, pr.full_name AS professional_name, "
        "c.title AS case_title FROM appointments a "
        "JOIN people p ON p.id = a.person_id "
        "JOIN professionals pr ON pr.id = a.professional_id "
        "LEFT JOIN cases c ON c.id = a.case_id ORDER BY a.start_at",
    },
}


def validate_payload(resource: dict, payload: object) -> tuple[dict | None, str | None]:
    if not isinstance(payload, dict):
        return None, "Se requiere un objeto JSON válido."
    cleaned: dict = {}
    for field in resource["fields"]:
        value = payload.get(field, "")
        if field in {"person_id", "assigned_to_id", "professional_id", "case_id"}:
            if value in (None, ""):
                cleaned[field] = None
            else:
                try:
                    if isinstance(value, bool):
                        raise ValueError
                    cleaned[field] = int(value)
                    if cleaned[field] < 1:
                        return None, "Selecciona una relación válida."
                except (TypeError, ValueError):
                    return None, "Selecciona una relación válida."
        elif isinstance(value, str):
            cleaned[field] = value.strip()
        else:
            return None, f"El campo {field} debe ser texto."

    for field in resource["required"]:
        if cleaned.get(field) in (None, ""):
            return None, "Completa todos los campos obligatorios."
    if "status" in cleaned and resource["table"] == "cases" and cleaned["status"] not in {
        "Abierto", "En valoración", "En seguimiento", "Concluido", "Canalizado"
    }:
        return None, "Selecciona un estado de expediente válido."
    if "priority" in cleaned and cleaned["priority"] not in {"Baja", "Media", "Alta"}:
        return None, "Selecciona una prioridad válida."
    if resource["table"] == "appointments" and cleaned["status"] not in {
        "Programada", "Por confirmar", "Atendida", "Cancelada"
    }:
        return None, "Selecciona un estado de cita válido."
    if resource["table"] == "cases":
        try:
            date.fromisoformat(cleaned["opened_at"])
            if cleaned["next_action"]:
                date.fromisoformat(cleaned["next_action"])
        except ValueError:
            return None, "Las fechas del expediente no son válidas."
    if resource["table"] == "appointments" and len(cleaned["start_at"]) < 16:
        return None, "Indica la fecha y hora de la cita."
    if resource["table"] == "appointments":
        try:
            cleaned["start_at"] = datetime.fromisoformat(cleaned["start_at"]).replace(
                tzinfo=None
            ).isoformat(timespec="minutes")
        except ValueError:
            return None, "La fecha y hora de la cita no son válidas."
    return cleaned, None


@records_bp.get("/api/dashboard")
def dashboard():
    db = get_db()
    appointment_date_filter = (
        "DATE(start_at) = CURRENT_DATE" if DATABASE_DRIVER == "mysql"
        else "date(start_at) = date('now', 'localtime')"
    )
    upcoming_date_filter = (
        "a.start_at >= NOW()" if DATABASE_DRIVER == "mysql"
        else "datetime(a.start_at) >= datetime('now', 'localtime')"
    )
    stats = {
        "people": db.execute("SELECT COUNT(*) AS total FROM people").fetchone()["total"],
        "open_cases": db.execute(
            "SELECT COUNT(*) AS total FROM cases WHERE status NOT IN ('Concluido', 'Canalizado')"
        ).fetchone()["total"],
        "professionals": db.execute("SELECT COUNT(*) AS total FROM professionals").fetchone()["total"],
        "today_appointments": db.execute(
            f"SELECT COUNT(*) AS total FROM appointments WHERE {appointment_date_filter} "
            "AND status != 'Cancelada'"
        ).fetchone()["total"],
    }
    upcoming = db.execute(
        "SELECT a.id, a.start_at, a.appointment_type, a.status, p.full_name AS person_name, "
        "pr.full_name AS professional_name FROM appointments a "
        "JOIN people p ON p.id = a.person_id "
        "JOIN professionals pr ON pr.id = a.professional_id "
        f"WHERE {upcoming_date_filter} "
        "AND a.status != 'Cancelada' ORDER BY a.start_at LIMIT 5"
    ).fetchall()
    latest_cases = db.execute(
        "SELECT c.id, c.title, c.case_type, c.status, c.priority, p.full_name AS person_name "
        "FROM cases c JOIN people p ON p.id = c.person_id ORDER BY c.id DESC LIMIT 5"
    ).fetchall()
    return jsonify(
        {
            "success": True,
            "stats": stats,
            "upcoming_appointments": [dict(row) for row in upcoming],
            "latest_cases": [dict(row) for row in latest_cases],
        }
    )


@records_bp.route("/api/<resource>", methods=["GET", "POST"])
def collection(resource: str):
    config = RESOURCES.get(resource)
    if config is None:
        return jsonify({"success": False, "message": "El módulo solicitado no existe."}), 404
    db = get_db()
    if request.method == "GET":
        rows = db.execute(config["select"]).fetchall()
        return jsonify({"success": True, "items": [dict(row) for row in rows]})

    cleaned, error = validate_payload(config, request.get_json(silent=True))
    if error:
        return jsonify({"success": False, "message": error}), 400
    fields = config["fields"]
    columns = ", ".join(fields)
    placeholders = ", ".join("?" for _ in fields)
    try:
        cursor = db.execute(
            f"INSERT INTO {config['table']} ({columns}) VALUES ({placeholders})",
            tuple(cleaned[field] for field in fields),
        )
        db.commit()
    except (sqlite3.IntegrityError, MySQLIntegrityError):
        db.rollback()
        return jsonify(
            {"success": False, "message": "No se pudo guardar: revisa las relaciones y elimina primero las citas o expedientes vinculados."}
        ), 409
    return jsonify({"success": True, "message": "Registro creado correctamente.", "id": cursor.lastrowid}), 201


@records_bp.route("/api/<resource>/<int:record_id>", methods=["PUT", "DELETE"])
def record(resource: str, record_id: int):
    config = RESOURCES.get(resource)
    if config is None:
        return jsonify({"success": False, "message": "El módulo solicitado no existe."}), 404
    db = get_db()
    table = config["table"]
    exists = db.execute(f"SELECT id FROM {table} WHERE id = ?", (record_id,)).fetchone()
    if exists is None:
        return jsonify({"success": False, "message": "No se encontró el registro."}), 404

    if request.method == "DELETE":
        try:
            db.execute(f"DELETE FROM {table} WHERE id = ?", (record_id,))
            db.commit()
        except (sqlite3.IntegrityError, MySQLIntegrityError):
            db.rollback()
            return jsonify(
                {"success": False, "message": "Este registro tiene expedientes o citas relacionados; actualízalos antes de eliminarlo."}
            ), 409
        return jsonify({"success": True, "message": "Registro eliminado correctamente."})

    cleaned, error = validate_payload(config, request.get_json(silent=True))
    if error:
        return jsonify({"success": False, "message": error}), 400
    assignments = ", ".join(f"{field} = ?" for field in config["fields"])
    try:
        db.execute(
            f"UPDATE {table} SET {assignments} WHERE id = ?",
            (*[cleaned[field] for field in config["fields"]], record_id),
        )
        db.commit()
    except (sqlite3.IntegrityError, MySQLIntegrityError):
        db.rollback()
        return jsonify({"success": False, "message": "No se pudo actualizar: revisa las relaciones seleccionadas."}), 409
    return jsonify({"success": True, "message": "Registro actualizado correctamente."})
