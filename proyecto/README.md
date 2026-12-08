# DIF Familiar · Unidad de Asistencia Jurídica

Sistema de demostración para gestionar personas atendidas, expedientes familiares, citas y equipo profesional. La interfaz está construida con React y Vite; la API usa Python y Flask, con SQLite por defecto y opción de MySQL. El frontend se comunica únicamente con la API: nunca accede a la base de datos directamente.

> **Aviso:** utiliza solo los datos ficticios incluidos para pruebas. No captures datos personales, casos reales ni información confidencial. Antes de un uso institucional se requieren revisión de seguridad, controles de acceso por perfil, cifrado, bitácora de auditoría, respaldos y validación de cumplimiento aplicable.

## Requisitos

- Python 3.10 o posterior.
- Node.js 20.19 o posterior y npm.

No necesitas instalar MySQL para ejecutar esta versión. SQLite crea la base de datos local automáticamente en `backend/data/dif_familiar.db`.
Si vas a trabajar con MySQL, el backend también lo admite y crea las tablas al iniciar. Importa `database/dif_familiar.sql` para crear la base `dif_familiar` y configura las variables indicadas abajo.

## Inicio en Windows

### Compilar la interfaz React

Ejecuta estos comandos desde la carpeta `proyecto` cuando configures el proyecto o cambies el frontend:

```powershell
cd frontend
npm.cmd install
npm.cmd run build
```

Vite compila React a JavaScript y CSS en `frontend/dist`; no genera un archivo `index.html`.

### Iniciar el servidor Python

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m app.main
```

Flask sirve la interfaz React compilada y la API en `http://127.0.0.1:5055`. La primera ejecución crea el esquema e inserta registros ficticios para explorar el sistema. En tiempo de ejecución solo necesitas Python; npm se usa para compilar cambios en React.

### Acceso de demostración

- Correo: `admin@dif.local`
- Contraseña: `DIF2026!`

Configura `DIF_ADMIN_USER` y `DIF_ADMIN_PASSWORD` **antes del primer arranque** para usar credenciales distintas. La clave inicial se guarda con hash; las contraseñas y los tokens no se almacenan en texto plano.

## Módulos

- **Resumen:** conteo de personas, expedientes activos, citas del día y profesionales; próximas citas y expedientes recientes.
- **Personas atendidas:** datos de contacto y municipio.
- **Expedientes:** tipo de atención, responsable, estado, prioridad y fecha de seguimiento.
- **Agenda:** citas relacionadas con personas, profesionales y expedientes.
- **Equipo jurídico:** directorio de profesionales y área de atención.

Todos los módulos incluyen búsqueda, validación del formulario, estados de carga, mensajes de resultado, edición y confirmación antes de eliminar. El backend valida los datos y las relaciones; también protege los endpoints con una sesión Bearer de ocho horas.

## API principal

| Método | Ruta | Uso |
|---|---|---|
| `POST` | `/api/login` | Crear sesión |
| `GET` | `/api/me` | Consultar la sesión activa |
| `POST` | `/api/logout` | Cerrar sesión |
| `GET` | `/api/dashboard` | Resumen y actividad |
| `GET`, `POST` | `/api/personas` | Listar y crear personas |
| `PUT`, `DELETE` | `/api/personas/<id>` | Editar o eliminar persona |
| `GET`, `POST` | `/api/expedientes` | Listar y crear expedientes |
| `PUT`, `DELETE` | `/api/expedientes/<id>` | Editar o eliminar expediente |
| `GET`, `POST` | `/api/citas` | Listar y crear citas |
| `PUT`, `DELETE` | `/api/citas/<id>` | Editar o eliminar cita |
| `GET`, `POST` | `/api/profesionales` | Listar y crear profesionales |
| `PUT`, `DELETE` | `/api/profesionales/<id>` | Editar o eliminar profesional |
| `GET` | `/api/health` | Comprobar disponibilidad de la API |

## Configuración opcional

Variables de entorno del backend:

- `DIF_DATABASE_PATH`: ubicación del archivo SQLite.
- `DIF_DB_DRIVER`: `sqlite` (por defecto) o `mysql`.
- `DIF_MYSQL_HOST`, `DIF_MYSQL_PORT`, `DIF_MYSQL_USER`, `DIF_MYSQL_PASSWORD`, `DIF_MYSQL_DATABASE`: conexión MySQL; los valores predeterminados son `localhost`, `3306`, `root`, sin contraseña y `dif_familiar`.
- `DIF_ADMIN_USER`: correo de la cuenta inicial.
- `DIF_ADMIN_PASSWORD`: contraseña inicial de la cuenta, si aún no existe.
- `DIF_ALLOWED_ORIGINS`: orígenes autorizados para CORS, separados por comas.
- `PORT`: puerto HTTP del backend (por defecto `5055`).
- `VITE_API_URL`: raíz de la API para el frontend; por defecto `http://127.0.0.1:5055/api`.

Para usar MySQL en PowerShell, después de crear la base con `database/dif_familiar.sql`, configura el controlador antes de iniciar Flask:

```powershell
$env:DIF_DB_DRIVER = "mysql"
$env:DIF_MYSQL_HOST = "localhost"
$env:DIF_MYSQL_USER = "root"
$env:DIF_MYSQL_PASSWORD = "tu-clave-local"
$env:DIF_MYSQL_DATABASE = "dif_familiar"
.\.venv\Scripts\python.exe -m app.main
```

## Pruebas

Desde la carpeta `backend`, con las dependencias instaladas:

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
```

Para comprobar la compilación del frontend:

```powershell
cd frontend
npm.cmd run build
```
