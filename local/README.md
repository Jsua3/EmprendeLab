# Copia local de emprendelab.co (Docker)

Sirve para probar cambios (colores, logos, enlaces, actualizaciones de plugins) **sin tocar el sitio publicado**. Replica lo de producción: PHP 8.2 y MariaDB 10.11. Queda en http://localhost:8088, accesible solo desde este portátil.

> La copia trae **datos personales reales** (usuarios, pedidos, inscripciones, formularios). Se queda en este portátil: no se sube a Jira, Drive ni chats (Ley 1581 de 2012).

## 1. Levantar el WordPress vacío

Con Docker Desktop abierto, desde esta carpeta (`local/`):

```bash
docker compose up -d
```

Abrir http://localhost:8088 e instalar WordPress con un usuario **local de pruebas** (no el de producción).

## 2. Restaurar la copia de WPvivid

1. Plugins → Añadir nuevo → **WPvivid Backup** → Instalar → Activar.
2. WPvivid Backup → Copia de seguridad y restauración → pestaña **Subir** → arrastrar **todos** los archivos `.zip` de la copia.
3. En la lista de copias, **Restaurar**. WPvivid detecta el cambio de dominio (emprendelab.co → localhost:8088) y reemplaza las URL. Así se migró el sitio en sep 2025.
4. Al terminar, la base de datos es la de producción: se entra con un usuario de producción (lo escribe Sua).

Si después de restaurar sale «Error al establecer la conexión con la base de datos»: `docker compose exec wordpress rm /var/www/html/wp-config.php` y `docker compose restart wordpress` (la imagen regenera `wp-config.php` con los datos locales).

## 3. Ajustes obligatorios en la copia local (antes de probar nada)

- **WP Mail SMTP** → desactivar el plugin. Si no, los formularios de prueba envían correos reales con la cuenta SMTP de producción.
- **WooCommerce → Pagos → ePayco** → desactivar, o modo prueba. Nunca completar una compra.
- **Plugins de caché y de seguridad del hosting** → desactivar si dan errores (dependen del servidor de producción).
- Ajustes → Lectura → *Disuadir a los motores de búsqueda* (por si acaso).

## 4. Comandos útiles (WP-CLI)

```bash
docker compose run --rm cli wp db search "facuadministrativas.local" --all-tables
```

```bash
docker compose run --rm cli wp plugin list --update=available
```

## 5. Apagar o borrar

```bash
docker compose down
```

`docker compose down` apaga la copia y conserva los datos. Para borrarla por completo, también los datos: `docker compose down -v`.

## Notas

- Las claves de base de datos de `docker-compose.yml` son solo locales. Se pueden cambiar con un archivo `.env` (`DB_PASSWORD=...`, `DB_ROOT_PASSWORD=...`) antes del primer `up`.
- Los cambios que funcionen aquí se repiten a mano en producción, con una copia nueva justo antes. Nunca se sube la copia local completa a producción: se perderían los pedidos o inscripciones nuevos.

## Estado (11 nov 2026)

- **Copia restaurada y funcionando** en http://localhost:8088 con la copia de WPvivid del 11 nov (16:50).
- Usuario de pruebas local: `LOCAL_WP_ADMIN_USER` / `LOCAL_WP_ADMIN_PASSWORD` en `local/.env` (solo existe en esta copia). También sirven los usuarios de producción, porque la base de datos es la de producción.
- Ya desactivados en local: correo saliente, pasarela de pagos, caché y plugins de seguridad del hosting. Search engines: `noindex`. WP-Cron apagado.
- Puerto 8088 porque el 8080 lo usa otro programa del portátil (se cambia con `LOCAL_PORT` en `.env`).

## Cambios del 16 nov 2026 (ELAB-22, prueba de cursos y carrito)

- **Blindaje de la copia:** `mu-plugins/elab-local-seguridad.php`, copiado al contenedor en `wp-content/mu-plugins/`.
  - Ningún correo sale; se guardan en `wp-content/uploads/elab-local/correos.jsonl`.
  - Ninguna petición del servidor llega a internet; se registran en `http_bloqueado.jsonl`.
  - Solo actúa si la dirección del sitio es localhost. **Nunca subirlo a producción.**
  - El contenedor de WP-CLI sí tiene `sendmail`: sin este mu-plugin, un cambio de estado de pedido hecho con WP-CLI podría intentar enviar correo.
- **ePayco activo en la copia** («modo de prueba = sí», como en producción), sin salida a internet gracias al mu-plugin. Para pagar se simula con `wc_get_order(N)->payment_complete('PRUEBA-LOCAL')`.
- **Estudiante de prueba:** usuario 10 `estudiante.prueba` (@example.test). Sus credenciales están en `.env` (`LOCAL_TEST_STUDENT_*`).
- **Navegador de pruebas:** `scripts/elab22_navegador.js`. Solo abre localhost y bloquea los dominios externos.
- **Datos de prueba que quedaron:**
  - usuarios 10, 11, 18 y 28 (@example.test);
  - pedidos 2564, 2572, 2588 y 2591, más 8 borradores;
  - curso gratuito de prueba 2623, en borrador.
- **Respaldo previo:** `respaldos/2026-11-16_antes_ELAB-22.sql` (datos personales: no sale del portátil). Para restaurarlo: `docker compose exec -T db sh -c 'mariadb -uroot -p"$MARIADB_ROOT_PASSWORD" wordpress' < respaldos/2026-11-16_antes_ELAB-22.sql`.

## Notas para Windows (Git Bash)

- Antes de `docker compose exec/cp` con rutas del contenedor: `export MSYS_NO_PATHCONV=1`. Si no, Git Bash convierte `/var/www/...` en `C:/Program Files/Git/var/www/...`.
- `wp db query` falla («SSL is required») porque el cliente de MariaDB de la imagen de WP-CLI exige TLS. Para consultas, usar PHP: `docker compose run --rm -T cli wp eval-file - <<'PHP' ... PHP` con `$wpdb`.
