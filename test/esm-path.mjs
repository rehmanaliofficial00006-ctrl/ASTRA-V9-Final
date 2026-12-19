import { fileURLToPath } from 'node:url'
// Resolve the actual entry point of import-only root dependencies.
export const resolveFile = specifier => fileURLToPath(import.meta.resolve(specifier))
