import { Plugin } from "@opencode/plugin"
import type { StatusConfig } from "./types"

export type { StatusConfig } from "./types"

export default Plugin.define({
  id: "oc-hud",

  async setup(ctx) {
    console.log("[oc-hud] loaded")

    return () => {
      console.log("[oc-hud] unloaded")
    }
  },
})