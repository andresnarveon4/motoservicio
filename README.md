# MotoServicio

App para registrar pedidos de mototaxi/mensajería: formulario, mapa con ruta (Google Maps) y lista de pedidos.

- `backend/`: API en Node.js + Express + PostgreSQL (puerto 3001)
- `frontend/`: React + Vite + Tailwind (puerto 5173)

## Requisitos

- Node.js 20 o superior
- PostgreSQL 14 o superior
- Una clave de Google Maps con **Maps JavaScript API**, **Places API (New)** y **Routes API** habilitadas, y un **Map ID**

## 1. Base de datos

Desde la carpeta `backend/`:

```bash
createdb motoservicio
psql -d motoservicio -f motoservicio.sql
psql -d motoservicio -f datos_iniciales.sql
```

- `motoservicio.sql` crea las tablas.
- `datos_iniciales.sql` carga estados, categorías, 1 repartidor, 25 clientes y 200 pedidos.
- Los dos se pueden volver a ejecutar sin duplicar datos.

Si tu PostgreSQL pide usuario, agrega `-U postgres` (o tu usuario) a cada comando.

## 2. Backend

```bash
cd backend
cp .env.example .env    # en Windows: copy .env.example .env
npm install
npm run dev
```

Edita `.env` con tu usuario y contraseña de PostgreSQL. Comprueba en http://localhost:3001/api/pedidos que responda una lista.

## 3. Frontend

En otra terminal:

```bash
cd frontend
cp .env.example .env    # en Windows: copy .env.example .env
npm install
npm run dev
```

Pon tu clave y tu Map ID de Google Maps en `.env` y abre http://localhost:5173.

## Problemas comunes

| Síntoma | Causa |
|---|---|
| `role "postgres" does not exist` en el backend | En `.env`, `DB_USER` debe ser un usuario que exista en tu PostgreSQL (en Mac con Homebrew suele ser tu usuario de sistema). |
| "No se pudieron cargar los clientes" | El backend no está corriendo o no se conecta a la base. Revisa su terminal. |
| `Port 5173 is in use` | Cierra el otro proceso que usa ese puerto: el backend solo acepta peticiones de `localhost:5173`. |
| "Configura tu apikey correctamente" en el mapa | Falta `VITE_GOOGLE_MAPS_API_KEY` en `frontend/.env`. Reinicia `npm run dev` después de cambiarlo. |
