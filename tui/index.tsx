/** @jsxImportSource @opentui/solid */
import { readFileSync } from "node:fs"
import { homedir } from "node:os"
import { join } from "node:path"
import { Show } from "solid-js"
import { StatusLine } from "../statusline"
import { HudSidebar } from "../sidebar"
import { mergeConfig } from "../types"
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
 * - rodapé do prompt: HUD de uma linha (`showFooter`)
 * - barra lateral direita: painel do HUD (`showSidebar`), alternável com `/hud-sidebar`
 */
export default {
  id: "oc-hud",
  setup(ctx: any) {
    const config = { ...loadFileConfig(), ...(ctx.options ?? {}) } as Partial<StatusConfig>
    const resolved = mergeConfig(config)

    // Preferência persistida do usuário (comando /hud-sidebar) sobrepõe a config.
    const [prefs, setPrefs] = ctx.storage.store("prefs", {
      initial: { sidebar: undefined as boolean | undefined },
    })
    const sidebarOn = () => prefs.sidebar ?? resolved.showSidebar

    ctx.ui.slot({
      append: "prompt.footer",
      render: (props: { sessionID?: string }) => (
        <StatusLine context={ctx} sessionID={props.sessionID} config={config} />
      ),
    })

    ctx.ui.slot({
      append: "sidebar.content",
      render: (props: { sessionID?: string }) => (
        <Show when={sidebarOn()}>
          <HudSidebar context={ctx} sessionID={props.sessionID} config={config} />
        </Show>
      ),
    })

    ctx.ui.slot({
      append: "app",
      render() {
        ctx.keymap.layer(() => ({
          mode: "global",
          commands: [
            {
              id: "oc-hud.sidebar.toggle",
              title: "Toggle oc-hud sidebar",
              description: "Mostra ou esconde o painel do oc-hud na barra lateral",
              group: "oc-hud",
              palette: true,
              slash: { name: "hud-sidebar" },
              run() {
                const next = !sidebarOn()
                setPrefs((draft: { sidebar?: boolean }) => {
                  draft.sidebar = next
                })
                ctx.ui.toast.show({
                  message: `oc-hud sidebar ${next ? "ativada" : "desativada"}`,
                  variant: "info",
                })
              },
            },
          ],
        }))
        return null
      },
    })
  },
}
