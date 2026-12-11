# Vistas previas de Cloudflare Workers

El proyecto se compila con Nitro y genera su configuración de Wrangler en
`.output/server/wrangler.json`. Esa configuración generada no incluye por sí
sola la propiedad `previews` que exige `npx wrangler preview`.

El comando de compilación de Workers Builds ejecuta
`scripts/ensure-wrangler-previews.mjs` después de `bun run build`. El script
añade un bloque vacío `previews: {}` de forma idempotente, sin modificar las
opciones de producción ni introducir bindings, secretos o recursos compartidos.

Si en el futuro se añaden recursos al Worker, revisar la configuración de
previews para que use recursos de prueba separados de producción antes de
publicar cambios.

Referencia: https://developers.cloudflare.com/workers/previews/configuration/
