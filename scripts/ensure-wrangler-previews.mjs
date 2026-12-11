import { readFile, writeFile } from "node:fs/promises";

const configPath = ".output/server/wrangler.json";

let config;
try {
  config = JSON.parse(await readFile(configPath, "utf8"));
} catch (error) {
  throw new Error(
    `No se pudo leer la configuración generada de Wrangler en ${configPath}: ${error.message}`,
  );
}

if (!config || typeof config !== "object" || Array.isArray(config)) {
  throw new TypeError(`La configuración de Wrangler en ${configPath} no es un objeto JSON válido.`);
}

// This site has no preview-specific bindings or secrets. An empty block is
// required by Wrangler to create Worker Previews without changing production.
if (config.previews === undefined) {
  config.previews = {};
} else if (!config.previews || typeof config.previews !== "object" || Array.isArray(config.previews)) {
  throw new TypeError(`La propiedad "previews" de ${configPath} debe ser un objeto.`);
}

await writeFile(configPath, `${JSON.stringify(config, null, 2)}\n`);
console.log(`Wrangler Preview configuration ready: ${configPath}`);
