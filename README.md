# Emerson Mendoza · Remodelación de Casas · Reparaciones y Obras

Mockup de app (ES/EN) para organizar trabajos de Emerson Mendoza en El Salvador:
precio, materiales, tiempo, fotos de antes/después y compartir trabajos con botón de WhatsApp (+503 6063 7322).

- `index.html` – toda la app (sin build). Página pública en `#/`, trabajo compartido en `#/trabajo/<id>`, panel privado en `#/admin`.
- Datos: Supabase (proyecto *Directory Local*), tabla `em_jobs`, acceso del panel por código vía funciones `em_*`.
- Hosting: Render static site (publish path `./`).
