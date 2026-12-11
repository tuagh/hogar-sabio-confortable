# Comprobaciones antes de publicar

Workers Builds ejecuta estas comprobaciones en cada rama de cambio, antes de
crear la vista previa:

1. `bun run lint`: análisis estático con ESLint.
2. `bun run test`: pruebas automatizadas con Vitest.
3. `bun run build`: compilación de producción con Vite y Nitro.
4. `node scripts/ensure-wrangler-previews.mjs`: prepara la configuración
   generada para que Wrangler pueda crear una vista previa aislada.

Si alguna comprobación falla, el proceso se detiene antes de crear la vista
previa. La publicación en producción sigue siendo un paso independiente.
