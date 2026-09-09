import { TuiPlugin, TuiPluginApi, TuiPluginMeta, PluginOptions } from "@opencode-ai/plugin/tui"
import { StatusLine } from "../statusline"
import type { StatusConfig } from "../types"

const tuiPlugin: TuiPlugin = async (api: TuiPluginApi, options?: PluginOptions, meta?: TuiPluginMeta) => {
  console.log("[oc-hud-tui] TUI plugin initialized")

  const config = (options ?? {}) as Partial<StatusConfig>

  const unregister = api.slots.register({
    name: "prompt.footer.status",
    mode: "append",
    children: ({ sessionID }: { sessionID?: string }) => (
      <StatusLine context={api} sessionID={sessionID} config={config} />
    ),
  })

  console.log("[oc-hud-tui] slot registered")

  api.lifecycle.onDispose(() => {
    unregister()
    console.log("[oc-hud-tui] TUI plugin disposed")
  })
}

export default {
  id: "oc-hud-tui",
  tui: tuiPlugin,
}