# Laboratorio 11 - JWT (JSON Web Token)

Sistema de autenticación JWT con Django REST Framework y Angular.

## Tecnologías

- **Backend:** Python + Django + Django REST Framework
- **Frontend:** Angular 21
- **Autenticación:** JWT (SimpleJWT)
- **Base de datos:** SQLite

## Requisitos Previos

- Python 3.10 o superior
- Node.js 18 o superior
- npm

## Instalación

### Backend (Django)

1. Navegar al directorio del backend:
```bash
cd backend
```

2. Crear entorno virtual:
```bash
python -m venv env
```

3. Activar entorno virtual:
```bash
# Windows
env\Scripts\activate

# Linux/Mac
source env/bin/activate
```

4. Instalar dependencias:
```bash
pip install django
pip install djangorestframework
pip install djangorestframework-simplejwt
pip install django-cors-headers
```

5. Aplicar migraciones:
```bash
python manage.py migrate
```

6. Crear usuario administrador:
```bash
python manage.py createsuperuser
```
- Usuario: `admin`
- Contraseña: `123456`

### Frontend (Angular)

1. Navegar al directorio raíz:
```bash
cd ..
```

2. Instalar dependencias:
```bash
npm install
```

## Ejecución

### Iniciar Backend

```bash
cd backend
env\Scripts\activate
python manage.py runserver
```

El servidor Django estará disponible en: `http://127.0.0.1:8000`

### Iniciar Frontend

En otra terminal:
```bash
npm start
```

Angular estará disponible en: `http://localhost:4200`

## Credenciales de Prueba

| Campo | Valor |
|-------|-------|
| Usuario | `admin` |
| Contraseña | `123456` |

## Endpoints de la API

| Método | URL | Descripción | Autenticación |
|--------|-----|-------------|---------------|
| POST | `/api/token/` | Obtener token JWT | No |
| POST | `/api/token/refresh/` | Refrescar token | No |
| GET | `/api/saludo/` | Mensaje de bienvenida | Sí |
| GET | `/api/productos/` | Listar productos | Sí |
| POST | `/api/productos/` | Crear producto | Sí |
| PUT | `/api/productos/{id}/` | Actualizar producto | Sí |
| DELETE | `/api/productos/{id}/` | Eliminar producto | Sí |

## Uso

1. Abrir `http://localhost:4200` en el navegador
2. Iniciar sesión con las credenciales de prueba
3. Gestiona los productos (crear, editar, eliminar)
4. Usa "Cerrar Sesión" para salir

## Estructura del Proyecto

```
LAB11/
├── backend/
│   ├── api/
│   │   ├── models.py          # Modelo Producto
│   │   ├── serializers.py     # Serializador REST
│   │   ├── views.py           # Vistas y ViewSet
│   │   └── urls.py            # Rutas de la API
│   ├── jwt_project/
│   │   └── settings.py        # Configuración Django
│   └── manage.py
├── src/
│   └── app/
│       ├── components/
│       │   ├── login/         # Componente de login
│       │   └── productos/     # CRUD de productos
│       ├── services/
│       │   ├── auth.service.ts
│       │   └── productos.service.ts
│       └── interceptors/
│           └── auth.interceptor.ts
└── package.json
```
