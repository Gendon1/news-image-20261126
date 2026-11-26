// Copies entry.png to the output directory. Deterministic: same bytes every run.
// Creates output directory if missing.
import { copyFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output'
mkdirSync(outDir, { recursive: true })
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'))