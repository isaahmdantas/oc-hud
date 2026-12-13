/** @jsxImportSource @opentui/solid */
import { Show } from "solid-js"

import { createHudData } from "./hud-data"
import {
  formatCost,
  formatPercentage,
  formatTokens,
  getStateIcon,
  progressBar,
  shortenBranch,
  shortenModel,
} from "./utils"
import { mergeConfig } from "./types"
import type { StatusConfig } from "./types"

interface SidebarProps {
  context: any
  sessionID?: string
  config?: Partial<StatusConfig>
}

/** HUD em formato de painel, para a barra lateral direita do opencode. */
export function HudSidebar(props: SidebarProps) {
  const config = mergeConfig(props.config ?? {})
  const hud = createHudData(props)

  return (
    <Show when={config.enabled && hud.model()}>
      <box flexDirection="column" flexShrink={0}>
        <text fg={config.colors.model}>
          <b>oc-hud</b>
        </text>
        <Show when={config.showModel}>
          <text fg={config.colors.model}>{shortenModel(hud.model()!.name)}</text>
          <Show when={config.showProvider}>
            <text fg={config.colors.provider}>{hud.model()!.provider}</text>
          </Show>
        </Show>
        <Show when={config.showGit && (hud.project() || hud.branch())}>
          <text fg={config.colors.project}>{`${config.icons.git} ${hud.project()}`}</text>
          <Show when={hud.branch()}>
            <text fg={config.colors.branch}>{`${config.icons.branch} ${shortenBranch(hud.branch()!, 30)}`}</text>
          </Show>
        </Show>
        <Show when={config.showState}>
          <text fg={config.colors.state}>{`${getStateIcon(hud.state(), config.icons)} ${hud.state()}`}</text>
        </Show>
        <Show when={config.showContext}>
          <text fg={config.colors.contextBar}>
            {`${progressBar(hud.contextPercentage(), config.contextBarWidth, config.icons.context, "○")} ${formatPercentage(hud.contextPercentage())}`}
          </text>
          <Show when={config.showContextTokens && hud.contextTokensText()}>
            <text fg={config.colors.tokens}>{`context${hud.contextTokensText()}`}</text>
          </Show>
        </Show>
        <Show when={config.showTokens && (hud.totals().input > 0 || hud.totals().output > 0)}>
          <text fg={config.colors.tokens}>
            {`${formatTokens(hud.totals().input)} ${config.labels.tokensIn} / ${formatTokens(hud.totals().output)} ${config.labels.tokensOut}`}
          </text>
        </Show>
        <Show when={config.showCost && hud.cost() > 0}>
          <text fg={config.colors.cost}>{`${config.icons.cost}${formatCost(hud.cost())}`}</text>
        </Show>
      </box>
    </Show>
  )
}
