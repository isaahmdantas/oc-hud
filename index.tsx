import type { Plugin, PluginInput, Hooks, PluginOptions } from "@opencode-ai/plugin"
import type { StatusConfig } from "./types"

export type { StatusConfig } from "./types"

const serverPlugin: Plugin = async (input: PluginInput, options?: PluginOptions) => {
  console.log("[oc-hud] server plugin initialized")

  const hooks: Hooks = {
    dispose: () => {
      console.log("[oc-hud] server plugin disposed")
    },
  }

  return hooks
}

export default {
  id: "oc-hud",
  server: serverPlugin,
}