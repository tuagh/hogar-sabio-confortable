# Comprobaciones antes de publicar

Workers Builds ejecuta estas comprobaciones en cada rama de cambio, antes de
crear la vista previa:

1. ESLint con la regla de formato Prettier desactivada:
   `bunx eslint . --rule 'prettier/prettier: off'`. El repositorio ya contiene
   archivos heredados que no cumplen el formato Prettier; no se reformatean
   archivos ajenos al cambio como parte de esta publicación.
2. `bun run test`: pruebas automatizadas con Vitest.
3. `bun run build`: compilación de producción con Vite y Nitro.
4. `node scripts/ensure-wrangler-previews.mjs`: prepara la configuración
   generada para que Wrangler pueda crear una vista previa aislada.

Si alguna comprobación falla, el proceso se detiene antes de crear la vista
previa. La publicación en producción sigue siendo un paso independiente.
