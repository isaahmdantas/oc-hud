import { Plugin } from "@opencode/plugin/tui"

import { StatusLine } from "./statusline"
import type { StatusConfig } from "./types"

export default Plugin.define({
  id: "oc-hud",

  setup(context: any) {
    const config = (context.config?.get?.("oc-hud") ?? {}) as Partial<StatusConfig>

    const unregister = context.ui.slot({
      append: "prompt.footer.status",

      render: ({ sessionID }: { sessionID?: string }) => (
        <StatusLine context={context} sessionID={sessionID} config={config} />
      ),
    })

    return () => {
      unregister?.()
    }
  },
})