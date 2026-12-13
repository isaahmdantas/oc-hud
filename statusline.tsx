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

interface StatusLineProps {
  /** Contexto recebido em `setup(ctx)` do plugin TUI v2 do opencode. */
  context: any
  sessionID?: string
  config?: Partial<StatusConfig>
}

/** HUD em uma linha, no rodapé do prompt. */
export function StatusLine(props: StatusLineProps) {
  const config = mergeConfig(props.config ?? {})
  const hud = createHudData(props)
  const sep = () => <text fg={config.colors.separator}>{config.separator}</text>

  return (
    <Show when={config.enabled && config.showFooter}>
      <box flexDirection="row" gap={1} flexShrink={0}>
        <Show when={config.showModel && hud.model()}>
          <text fg={config.colors.model}>
            {(config.labels.model ? `${config.labels.model} ` : "") + shortenModel(hud.model()!.name)}
          </text>
          <Show when={config.showProvider}>
            <text fg={config.colors.provider}>
              {(config.labels.provider ? `${config.labels.provider} ` : "") + hud.model()!.provider}
            </text>
          </Show>
        </Show>

        <Show when={config.showGit && (hud.project() || hud.branch())}>
          {sep()}
          <text fg={config.colors.git}>{config.icons.git}</text>
          <text fg={config.colors.project}>{hud.project()}</text>
          <Show when={hud.branch()}>
            <text fg={config.colors.branch}>{`(${config.icons.branch} ${shortenBranch(hud.branch()!)})`}</text>
          </Show>
        </Show>

        <Show when={config.showState}>
          {sep()}
          <text fg={config.colors.state}>
            {`${getStateIcon(hud.state(), config.icons)} ${config.labels.state ? `${config.labels.state} ` : ""}${hud.state()}`}
          </text>
        </Show>

        <Show when={config.showContext && hud.model()}>
          {sep()}
          <text fg={config.colors.context}>{`${config.icons.context} ${config.labels.context}`}</text>
          <text fg={config.colors.contextBar}>
            {`${progressBar(hud.contextPercentage(), config.contextBarWidth, config.icons.context, "○")} ${formatPercentage(hud.contextPercentage())}${config.showContextTokens ? hud.contextTokensText() : ""}`}
          </text>
        </Show>

        <Show when={config.showTokens && (hud.totals().input > 0 || hud.totals().output > 0)}>
          {sep()}
          <text fg={config.colors.tokens}>
            {`${formatTokens(hud.totals().input)} ${config.labels.tokensIn} / ${formatTokens(hud.totals().output)} ${config.labels.tokensOut}`}
          </text>
        </Show>

        <Show when={config.showCost && hud.cost() > 0}>
          {sep()}
          <text fg={config.colors.cost}>{`${config.icons.cost}${formatCost(hud.cost())}`}</text>
        </Show>
      </box>
    </Show>
  )
}
