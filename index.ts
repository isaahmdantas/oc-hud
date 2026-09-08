import { Plugin } from "@opencode/plugin"
import type { StatusConfig } from "./types"

export type { StatusConfig } from "./types"

export default Plugin.define({
  id: "opencode-statusline",

  async setup(ctx) {
    console.log("[opencode-statusline] loaded")

    return () => {
      console.log("[opencode-statusline] unloaded")
    }
  },
})