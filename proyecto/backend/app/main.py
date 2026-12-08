from __future__ import annotations

import os
from datetime import date, datetime
from pathlib import Path

from flask import Flask, Response, abort, jsonify, send_from_directory
from flask_cors import CORS
from flask.json.provider import DefaultJSONProvider

from app.db import initialize_app
from app.routes.auth import auth_bp
from app.routes.records import records_bp

FRONTEND_DIST = Path(__file__).resolve().parents[2] / "frontend" / "dist"


class ISODateJSONProvider(DefaultJSONProvider):
    def default(self, value):
        if isinstance(value, (date, datetime)):
            return value.isoformat()
        return super().default(value)


def create_app() -> Flask:
    app = Flask(__name__)
    app.json = ISODateJSONProvider(app)
    app.config["JSON_SORT_KEYS"] = False
    allowed_origins = os.environ.get(
        "DIF_ALLOWED_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173,http://localhost:8501,http://127.0.0.1:8501",
    )
    CORS(app, resources={r"/api/*": {"origins": [origin.strip() for origin in allowed_origins.split(",")]}})

    @app.get("/api/health")
    def health():
        return jsonify({"success": True, "message": "API DIF Familiar disponible."})

    @app.get("/assets/<path:filename>")
    def frontend_asset(filename: str):
        return send_from_directory(FRONTEND_DIST / "assets", filename)

    @app.get("/app.css")
    def frontend_stylesheet():
        return send_from_directory(FRONTEND_DIST, "app.css")

    def react_entrypoint():
        if not (FRONTEND_DIST / "assets" / "app.js").is_file():
            abort(503, description="Compila el frontend con npm run build dentro de frontend.")
        return Response(
            """<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#f7f8f5">
    <title>DIF Familiar · Asistencia Jurídica</title>
    <link rel="stylesheet" href="/app.css">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/assets/app.js"></script>
  </body>
</html>""",
            mimetype="text/html",
        )

    @app.get("/")
    def frontend_home():
        return react_entrypoint()

    @app.get("/<path:client_path>")
    def frontend_route(client_path: str):
        if client_path == "api" or client_path.startswith("api/"):
            abort(404)
        if client_path == "assets" or client_path.startswith("assets/"):
            abort(404)
        return react_entrypoint()

    app.register_blueprint(auth_bp)
    app.register_blueprint(records_bp)
    initialize_app(app)
    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=int(os.environ.get("PORT", "5055")), debug=False)
