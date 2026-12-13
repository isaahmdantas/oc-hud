/** @jsxImportSource @opentui/solid */
import { readFileSync } from "node:fs"
import { homedir } from "node:os"
import { join } from "node:path"
import { StatusLine } from "../statusline"
import type { StatusConfig } from "../types"

/** Lê `oc-hud.json` da pasta de configuração do opencode (se existir). */
function loadFileConfig(): Partial<StatusConfig> {
  const dir = process.env.OPENCODE_CONFIG_DIR || join(homedir(), ".config", "opencode")
  try {
    return JSON.parse(readFileSync(join(dir, "oc-hud.json"), "utf-8"))
  } catch {
    return {}
  }
}

/**
 * Plugin TUI do opencode v2: o `default` exporta `{ id, setup(ctx) }`.
 * O HUD é anexado ao rodapé do prompt (tela inicial e sessões).
 */
export default {
  id: "oc-hud",
  setup(ctx: any) {
    const config = { ...loadFileConfig(), ...(ctx.options ?? {}) } as Partial<StatusConfig>

    ctx.ui.slot({
      append: "prompt.footer",
      render: (props: { sessionID?: string }) => (
        <StatusLine context={ctx} sessionID={props.sessionID} config={config} />
      ),
    })
  },
}
