import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import Mock

_test_directory = tempfile.TemporaryDirectory(prefix="dif-familiar-tests-")
os.environ["DIF_DATABASE_PATH"] = str(Path(_test_directory.name) / "test.db")
os.environ["DIF_ADMIN_USER"] = "admin@test.local"
os.environ["DIF_ADMIN_PASSWORD"] = "test-password"

from app.db import MySQLConnection
from app.main import create_app


class ApiTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.app = create_app()
        cls.app.config["TESTING"] = True

    def setUp(self):
        self.client = self.app.test_client()

    def authenticated_client(self):
        response = self.client.post(
            "/api/login",
            json={"username": "admin@test.local", "password": "test-password"},
        )
        self.assertEqual(response.status_code, 200)
        token = response.get_json()["token"]
        self.client.environ_base["HTTP_AUTHORIZATION"] = f"Bearer {token}"
        return response.get_json()["user"]

    def test_health_is_public_and_records_require_authentication(self):
        self.assertEqual(self.client.get("/api/health").status_code, 200)
        response = self.client.get("/api/personas")
        self.assertEqual(response.status_code, 401)

    def test_mysql_adapter_translates_parameter_placeholders(self):
        connection = Mock()
        cursor = Mock()
        connection.cursor.return_value = cursor
        adapter = MySQLConnection(connection)

        result = adapter.execute("SELECT id FROM people WHERE id = ?", (7,))

        connection.cursor.assert_called_once_with(dictionary=True)
        cursor.execute.assert_called_once_with("SELECT id FROM people WHERE id = %s", (7,))
        cursor.fetchone.return_value = {"id": 7}
        self.assertEqual(result.fetchone(), {"id": 7})
        cursor.close.assert_called_once()

    def test_login_rejects_invalid_credentials(self):
        response = self.client.post(
            "/api/login",
            json={"username": "admin@test.local", "password": "wrong"},
        )
        self.assertEqual(response.status_code, 401)
        self.assertFalse(response.get_json()["success"])

    def test_person_record_can_be_created_read_updated_and_deleted(self):
        self.authenticated_client()
        created = self.client.post(
            "/api/personas",
            json={
                "full_name": "Registro CRUD",
                "municipality": "Prueba",
                "phone": "",
                "email": "",
                "notes": "",
            },
        )
        self.assertEqual(created.status_code, 201)
        record_id = created.get_json()["id"]

        records = self.client.get("/api/personas").get_json()["items"]
        self.assertTrue(any(item["id"] == record_id for item in records))

        updated = self.client.put(
            f"/api/personas/{record_id}",
            json={
                "full_name": "Registro actualizado",
                "municipality": "Prueba",
                "phone": "",
                "email": "",
                "notes": "",
            },
        )
        self.assertEqual(updated.status_code, 200)

        deleted = self.client.delete(f"/api/personas/{record_id}")
        self.assertEqual(deleted.status_code, 200)

    def test_linked_records_and_referential_delete_protection(self):
        self.authenticated_client()
        person = self.client.post(
            "/api/personas",
            json={
                "full_name": "Persona de prueba",
                "municipality": "Municipio de prueba",
                "phone": "",
                "email": "",
                "notes": "",
            },
        )
        self.assertEqual(person.status_code, 201)
        person_id = person.get_json()["id"]

        professional = self.client.post(
            "/api/profesionales",
            json={
                "full_name": "Profesional de prueba",
                "position": "Asesoría jurídica",
                "email": "",
                "phone": "",
            },
        )
        self.assertEqual(professional.status_code, 201)
        professional_id = professional.get_json()["id"]

        case = self.client.post(
            "/api/expedientes",
            json={
                "person_id": person_id,
                "assigned_to_id": professional_id,
                "title": "Expediente de prueba",
                "case_type": "Orientación jurídica",
                "status": "Abierto",
                "priority": "Media",
                "opened_at": "2026-10-15",
                "next_action": "",
                "summary": "",
            },
        )
        self.assertEqual(case.status_code, 201)
        case_id = case.get_json()["id"]

        listing = self.client.get("/api/expedientes").get_json()["items"]
        linked_case = next(item for item in listing if item["id"] == case_id)
        self.assertEqual(linked_case["person_name"], "Persona de prueba")
        self.assertEqual(linked_case["professional_name"], "Profesional de prueba")

        blocked_delete = self.client.delete(f"/api/personas/{person_id}")
        self.assertEqual(blocked_delete.status_code, 409)

        appointment = self.client.post(
            "/api/citas",
            json={
                "case_id": case_id,
                "person_id": person_id,
                "professional_id": professional_id,
                "start_at": "2026-10-16T10:30",
                "appointment_type": "Seguimiento",
                "status": "Programada",
                "notes": "",
            },
        )
        self.assertEqual(appointment.status_code, 201)
        stats = self.client.get("/api/dashboard").get_json()["stats"]
        self.assertGreaterEqual(stats["people"], 1)
        self.assertGreaterEqual(stats["open_cases"], 1)

    @classmethod
    def tearDownClass(cls):
        _test_directory.cleanup()


if __name__ == "__main__":
    unittest.main()
