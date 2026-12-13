/** @jsxImportSource @opentui/solid */
import { Show, createMemo } from "solid-js"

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
import type { StatusConfig, StatusState } from "./types"

interface StatusLineProps {
  /** Contexto recebido em `setup(ctx)` do plugin TUI v2 do opencode. */
  context: any
  sessionID?: string
  config?: Partial<StatusConfig>
}

export function StatusLine(props: StatusLineProps) {
  const config = mergeConfig(props.config ?? {})
  const data = () => props.context.data

  const session = createMemo(() => (props.sessionID ? data().session.get(props.sessionID) : undefined))
  const location = () => session()?.location ?? props.context.location ?? data().location.default()

  const messages = createMemo<any[]>(() =>
    props.sessionID ? (data().session.message.list(props.sessionID) ?? []) : [],
  )

  const lastAssistant = createMemo(() => {
    const list = messages()
    for (let i = list.length - 1; i >= 0; i--) {
      if (list[i].type === "assistant" && list[i].tokens) return list[i]
    }
    return undefined
  })

  const totals = createMemo(() => {
    let input = 0
    let output = 0
    for (const m of messages()) {
      if (m.type !== "assistant" || !m.tokens) continue
      input += m.tokens.input + m.tokens.cache.read + m.tokens.cache.write
      output += m.tokens.output + m.tokens.reasoning
    }
    return { input, output }
  })

  const cost = createMemo(() => (props.sessionID ? data().session.cost(props.sessionID) : 0))

  const model = createMemo(() => {
    const last = lastAssistant()
    const models: any[] = data().location.model.list(location()) ?? []
    const providers: any[] = data().location.provider.list(location()) ?? []
    if (!last) return undefined
    const found = models.find((m) => m.providerID === last.model.providerID && m.id === last.model.id)
    const provider = providers.find((p) => p.id === last.model.providerID)
    return {
      name: found?.name ?? last.model.id,
      provider: provider?.name ?? last.model.providerID,
      limit: (found?.limit?.context as number | undefined) ?? 0,
    }
  })

  const contextUsed = createMemo(() => {
    const t = lastAssistant()?.tokens
    if (!t) return 0
    return t.input + t.output + t.reasoning + t.cache.read + t.cache.write
  })

  const contextPercentage = createMemo(() => {
    const limit = model()?.limit ?? 0
    if (limit <= 0) return 0
    return Math.min(100, (contextUsed() / limit) * 100)
  })

  const contextTokensText = createMemo(() => {
    const limit = model()?.limit ?? 0
    if (!config.showContextTokens || limit <= 0 || contextUsed() <= 0) return ""
    return ` (${formatTokens(contextUsed())}/${formatTokens(limit)})`
  })

  const state = createMemo<StatusState>(() => {
    if (!props.sessionID) return "idle"
    if (data().session.status(props.sessionID) === "running") return "thinking"
    const last = messages().at(-1)
    if (last?.type === "assistant" && last.finish === "error") return "error"
    return lastAssistant() ? "completed" : "idle"
  })

  const project = createMemo(() => String(location()?.directory ?? "").split("/").filter(Boolean).pop() ?? "")
  const branch = createMemo<string | undefined>(() => data().location.vcs.info(location())?.branch?.current)

  const sep = () => <text fg={config.colors.separator}>{config.separator}</text>

  return (
    <Show when={config.enabled}>
      <box flexDirection="row" gap={1} flexShrink={0}>
        <Show when={config.showModel && model()}>
          <text fg={config.colors.model}>
            {(config.labels.model ? `${config.labels.model} ` : "") + shortenModel(model()!.name)}
          </text>
          <Show when={config.showProvider}>
            <text fg={config.colors.provider}>
              {(config.labels.provider ? `${config.labels.provider} ` : "") + model()!.provider}
            </text>
          </Show>
        </Show>

        <Show when={config.showGit && (project() || branch())}>
          {sep()}
          <text fg={config.colors.git}>{config.icons.git}</text>
          <text fg={config.colors.project}>{project()}</text>
          <Show when={branch()}>
            <text fg={config.colors.branch}>{`(${config.icons.branch} ${shortenBranch(branch()!)})`}</text>
          </Show>
        </Show>

        <Show when={config.showState}>
          {sep()}
          <text fg={config.colors.state}>
            {`${getStateIcon(state(), config.icons)} ${config.labels.state ? `${config.labels.state} ` : ""}${state()}`}
          </text>
        </Show>

        <Show when={config.showContext && model()}>
          {sep()}
          <text fg={config.colors.context}>{`${config.icons.context} ${config.labels.context}`}</text>
          <text fg={config.colors.contextBar}>
            {`${progressBar(contextPercentage(), config.contextBarWidth, config.icons.context, "○")} ${formatPercentage(contextPercentage())}${contextTokensText()}`}
          </text>
        </Show>

        <Show when={config.showTokens && (totals().input > 0 || totals().output > 0)}>
          {sep()}
          <text fg={config.colors.tokens}>
            {`${formatTokens(totals().input)} ${config.labels.tokensIn} / ${formatTokens(totals().output)} ${config.labels.tokensOut}`}
          </text>
        </Show>

        <Show when={config.showCost && cost() > 0}>
          {sep()}
          <text fg={config.colors.cost}>{`${config.icons.cost}${formatCost(cost())}`}</text>
        </Show>
      </box>
    </Show>
  )
}
