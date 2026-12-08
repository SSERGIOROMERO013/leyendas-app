# Leyendas Ecom: app real

- `index.html` es la app completa (un solo archivo). Se conecta al proyecto de Supabase **leyendas-comunidad** (`wpuwvjjvbmuqeoqntwdl`).
- Para publicarla: sube esta carpeta a un repositorio de GitHub y conéctalo a Vercel (o Netlify) como sitio estático. No necesita compilarse.

## Después de publicar (en el panel de Supabase)
1. **Authentication → URL Configuration:** pon la dirección de la app (por ejemplo `https://leyendas-ecom.vercel.app`) en *Site URL* y en *Redirect URLs*.
2. **Authentication → Emails → SMTP:** conecta un servicio de correo (por ejemplo Resend, gratis hasta 3.000 correos al mes). El correo que trae Supabase por defecto solo envía unos pocos correos por hora y no alcanza para 500 miembros.
3. **Authentication → Email Templates → Magic Link:** cambia el texto del correo a español.

## Quién puede entrar
- Solo los correos que estén en la tabla `allowed_emails`. Los admins los cargan desde **Admin → Correos**.
- Los admins se marcan con `is_admin = true` en `allowed_emails` **antes** de su primer ingreso.

## Cómo se edita (para el equipo técnico)
- El código fuente está en `src/` (`app.js`, `app.css`, `shell.html`, `demo.js`, `seed.json`).
- Después de cambiar algo, corre `python3 src/build.py`: genera `index.html` (app real) y `demo.html` (muestra con datos de ejemplo, sin Supabase).

## Videos y portadas
- Las clases se publican pegando o arrastrando el link de YouTube en **Admin → Publicar**. Se reproducen dentro de la app.
- Sube los videos a YouTube como **No listado** y con la opción de insertar activada.
- Portada: por defecto usa la miniatura de YouTube (si le pones portada personalizada en YouTube Studio, se usa esa). También se puede subir una propia de 1280 × 720 px.
