from __future__ import annotations

import hashlib
import secrets
from datetime import datetime, timedelta, timezone

from flask import Blueprint, g, jsonify, request
from werkzeug.security import check_password_hash

from app.db import get_db

auth_bp = Blueprint("auth", __name__)


def token_digest(token: str) -> str:
    return hashlib.sha256(token.encode("utf-8")).hexdigest()


@auth_bp.before_app_request
def load_authenticated_user() -> None:
    if not request.path.startswith("/api/") or request.endpoint in {"auth.login", "health"} or request.method == "OPTIONS":
        return
    authorization = request.headers.get("Authorization", "")
    scheme, _, token = authorization.partition(" ")
    if scheme.lower() != "bearer" or not token:
        g.user = None
        return
    session = get_db().execute(
        "SELECT users.id, users.username, users.full_name, users.role, sessions.expires_at "
        "FROM sessions JOIN users ON users.id = sessions.user_id "
        "WHERE sessions.token_hash = ?",
        (token_digest(token),),
    ).fetchone()
    if session is None:
        g.user = None
        return
    if datetime.fromisoformat(session["expires_at"]) <= datetime.now(timezone.utc):
        get_db().execute("DELETE FROM sessions WHERE token_hash = ?", (token_digest(token),))
        get_db().commit()
        g.user = None
        return
    g.user = session


@auth_bp.before_app_request
def require_session() -> None:
    if not request.path.startswith("/api/") or request.endpoint in {"auth.login", "health"} or request.method == "OPTIONS":
        return
    if getattr(g, "user", None) is None:
        return jsonify({"success": False, "message": "Inicia sesión para continuar."}), 401


@auth_bp.post("/api/login")
def login():
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict):
        return jsonify({"success": False, "message": "Se requiere un objeto JSON válido."}), 400

    username = payload.get("username")
    password = payload.get("password")
    if not isinstance(username, str) or not isinstance(password, str) or not username.strip() or not password:
        return jsonify({"success": False, "message": "Correo y contraseña son obligatorios."}), 400

    user = get_db().execute(
        "SELECT id, username, password_hash, full_name, role FROM users WHERE username = ?",
        (username.strip().lower(),),
    ).fetchone()
    if user is None or not check_password_hash(user["password_hash"], password):
        return jsonify({"success": False, "message": "Correo o contraseña incorrectos."}), 401

    token = secrets.token_urlsafe(36)
    expires_at = datetime.now(timezone.utc) + timedelta(hours=8)
    get_db().execute(
        "INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)",
        (token_digest(token), user["id"], expires_at.isoformat()),
    )
    get_db().commit()
    return jsonify(
        {
            "success": True,
            "token": token,
            "user": {
                "id": user["id"],
                "username": user["username"],
                "full_name": user["full_name"],
                "role": user["role"],
            },
        }
    )


@auth_bp.get("/api/me")
def current_user():
    return jsonify(
        {
            "success": True,
            "user": {
                "id": g.user["id"],
                "username": g.user["username"],
                "full_name": g.user["full_name"],
                "role": g.user["role"],
            },
        }
    )


@auth_bp.post("/api/logout")
def logout():
    authorization = request.headers.get("Authorization", "")
    _, _, token = authorization.partition(" ")
    get_db().execute("DELETE FROM sessions WHERE token_hash = ?", (token_digest(token),))
    get_db().commit()
    return jsonify({"success": True, "message": "Sesión cerrada."})
