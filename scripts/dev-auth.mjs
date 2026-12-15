import { existsSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const here = dirname(fileURLToPath(import.meta.url))
const localEnvPath = resolve(here, "../.env.local")

const DEV_KEYS = /^\s*VITE_DEV_(AUTO_LOGIN|ADMIN_TOKEN|STUB_ADMIN)\s*=/

const mode = process.argv[2]
if (mode !== "on" && mode !== "off") {
  console.error("Usage: node scripts/dev-auth.mjs <on|off>")
  process.exit(1)
}

const lines = existsSync(localEnvPath)
  ? readFileSync(localEnvPath, "utf8").split(/\r?\n/).filter((line) => !DEV_KEYS.test(line))
  : []

if (mode === "off") {
  lines.push("VITE_DEV_AUTO_LOGIN=true", "VITE_DEV_STUB_ADMIN=true")
}

writeFileSync(localEnvPath, `${lines.filter(Boolean).join("\n")}\n`)

console.log(
  mode === "off"
    ? "Demo mode enabled — refresh the panel to browse without logging in. Restore with: npm run auth:on"
    : "Dev auto-login disabled — the panel requires login again."
)
