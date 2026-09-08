import {
  For,
  Show,
  createMemo,
  createSignal,
  onCleanup,
  onMount,
} from "solid-js"

import {
  formatPercentage,
  formatTimeRemaining,
  formatTokens,
  getStateIcon,
  parseUsageDetails,
  progressBar,
  shortenBranch,
  shortenModel,
} from "./utils"
import { DEFAULT_CONFIG } from "./types"
import type { StatusConfig } from "./types"

interface StatusLineProps {
  context: any
  sessionID?: string
  config?: Partial<StatusConfig>
}

function mergeConfig(userConfig: Partial<StatusConfig>): StatusConfig {
  const defaultConfig = DEFAULT_CONFIG as StatusConfig
  return {
    ...defaultConfig,
    ...userConfig,
    colors: { ...defaultConfig.colors, ...userConfig.colors },
    icons: { ...defaultConfig.icons, ...userConfig.icons },
    labels: { ...defaultConfig.labels, ...userConfig.labels },
  }
}

export function StatusLine(props: StatusLineProps) {
  const config = mergeConfig(props.config ?? {})

  const [state, setState] = createSignal<
    "idle" | "thinking" | "working" | "completed" | "error"
  >("idle")

  const [model, setModel] = createSignal("Unknown")
  const [provider, setProvider] = createSignal<string | undefined>(undefined)

  const [project, setProject] = createSignal("OpenCode")
  const [branch, setBranch] = createSignal("main")
  const [dirty, setDirty] = createSignal(false)

  const [contextUsed, setContextUsed] = createSignal(0)
  const [contextLimit, setContextLimit] = createSignal(200_000)
  const [contextResetTime, setContextResetTime] = createSignal<number | undefined>(undefined)

  const [inputTokens, setInputTokens] = createSignal(0)
  const [outputTokens, setOutputTokens] = createSignal(0)

  const [weeklyUsed, setWeeklyUsed] = createSignal(0)
  const [weeklyLimit, setWeeklyLimit] = createSignal(1_000_000)
  const [weeklyResetTime, setWeeklyResetTime] = createSignal<number | undefined>(undefined)

  const contextPercentage = createMemo(() => {
    const limit = contextLimit()
    if (limit <= 0) return 0
    return Math.min(100, Math.round((contextUsed() / limit) * 100))
  })

  const weeklyPercentage = createMemo(() => {
    const limit = weeklyLimit()
    if (limit <= 0) return 0
    return Math.min(100, Math.round((weeklyUsed() / limit) * 100))
  })

  const stateIcon = createMemo(() => getStateIcon(state(), config.icons))
  const modelName = createMemo(() => shortenModel(model()))
  const branchName = createMemo(() => shortenBranch(branch()))

  const contextDots = createMemo(() =>
    progressBar(contextPercentage(), config.contextBarWidth, config.icons.context, "○"),
  )

  const weeklyDots = createMemo(() =>
    progressBar(weeklyPercentage(), config.weeklyBarWidth, config.icons.weekly, "░"),
  )

  const tokenText = createMemo(() => {
    const input = formatTokens(inputTokens())
    const output = formatTokens(outputTokens())
    return `${input} ${config.labels.tokensIn} / ${output} ${config.labels.tokensOut}`
  })

  const contextResetText = createMemo(() => {
    const time = contextResetTime()
    if (!time) return ""
    return `${config.icons.reset} ${formatTimeRemaining(time)}`
  })

  const weeklyResetText = createMemo(() => {
    const time = weeklyResetTime()
    if (!time) return ""
    return `${config.icons.reset} ${formatTimeRemaining(time)}`
  })

  const sep = createMemo(() => (
    <text fg={config.colors.separator}>{config.separator}</text>
  ))

  onMount(() => {
    const ctx = props.context

    try {
      const location = ctx.location
      if (location?.project) {
        setProject(location.project.name ?? "OpenCode")
      }
    } catch {
    }

    const stop = ctx.data.listen(({ details }: any) => {
      if (!details) return

      const type = details.type ?? ""

      if (type.includes("session.created")) {
        setState("idle")
      }

      if (
        type.includes("session.busy") ||
        type.includes("message.started") ||
        type.includes("step.started")
      ) {
        setState("thinking")
      }

      if (
        type.includes("session.idle") ||
        type.includes("message.completed")
      ) {
        setState("completed")
      }

      if (type.includes("error")) {
        setState("error")
      }

      const parsed = parseUsageDetails(details)

      if (parsed.model) setModel(parsed.model)
      if (parsed.provider) setProvider(parsed.provider)

      if (parsed.inputTokens !== undefined) setInputTokens(parsed.inputTokens)
      if (parsed.outputTokens !== undefined) setOutputTokens(parsed.outputTokens)

      if (parsed.git) {
        if (parsed.git.branch) setBranch(parsed.git.branch)
        if (parsed.git.dirty !== undefined) setDirty(parsed.git.dirty)
      }

      if (parsed.contextUsed !== undefined) setContextUsed(parsed.contextUsed)
      if (parsed.contextLimit !== undefined) setContextLimit(parsed.contextLimit)
      if (parsed.contextResetTime !== undefined) setContextResetTime(parsed.contextResetTime)

      if (parsed.weeklyUsed !== undefined) setWeeklyUsed(parsed.weeklyUsed)
      if (parsed.weeklyLimit !== undefined) setWeeklyLimit(parsed.weeklyLimit)
      if (parsed.weeklyResetTime !== undefined) setWeeklyResetTime(parsed.weeklyResetTime)
    })

    onCleanup(() => {
      stop?.()
    })
  })

  const renderModel = () => (
    <text fg={config.colors.model}>
      {config.labels.model && <>{config.labels.model} </>}
      {modelName()}
    </text>
  )

  const renderProvider = () => (
    <Show when={config.showProvider && provider()}>
      <>
        {sep()}
        <text fg={config.colors.provider}>
          {config.labels.provider && <>{config.labels.provider} </>}
          {provider()}
        </text>
      </>
    </Show>
  )

  const renderGit = () => (
    <Show when={config.showGit}>
      <>
        {sep()}
        <text fg={config.colors.git}>{config.icons.git}</text>
        <text fg={config.colors.project}>
          {config.labels.project && <>{config.labels.project} </>}
          {project()}
        </text>
        <text fg={config.colors.separator}> (</text>
        <text fg={config.colors.branch}>
          {config.icons.branch} {branchName()}
        </text>
        <Show when={dirty()}>
          <text fg={config.colors.dirty}> {config.icons.dirty}</text>
        </Show>
        <text fg={config.colors.separator}>)</text>
      </>
    </Show>
  )

  const renderState = () => (
    <Show when={config.showState}>
      <>
        {sep()}
        <text fg={config.colors.state}>{stateIcon()}</text>
        <text fg={config.colors.state}>
          {config.labels.state && <>{config.labels.state} </>}
          {state()}
        </text>
      </>
    </Show>
  )

  const renderContextBar = () => (
    <Show when={config.showContext}>
      <box flexDirection="row" gap={1}>
        <text fg={config.colors.context}>
          {config.icons.context} {config.labels.context}
        </text>
        <text fg={config.colors.contextBar}>{contextDots()}</text>
        <text fg={config.colors.contextBar}>{formatPercentage(contextPercentage())}</text>
        <Show when={contextResetText()}>
          <text fg={config.colors.contextReset}>
            {config.icons.reset} {contextResetText()}
          </text>
        </Show>
        <Show when={inputTokens() > 0 || outputTokens() > 0}>
          {sep()}
          <text fg={config.colors.tokens}>{tokenText()}</text>
        </Show>
      </box>
    </Show>
  )

  const renderWeeklyBar = () => (
    <Show when={config.showWeekly}>
      <box flexDirection="row" gap={1}>
        <text fg={config.colors.weekly}>
          {config.icons.weekly} {config.labels.weekly}
        </text>
        <text fg={config.colors.weeklyBar}>{weeklyDots()}</text>
        <text fg={config.colors.weeklyBar}>{formatPercentage(weeklyPercentage())}</text>
        <Show when={weeklyResetText()}>
          <text fg={config.colors.weeklyReset}>
            {config.icons.reset} {weeklyResetText()}
          </text>
        </Show>
      </box>
    </Show>
  )

  return (
    <box flexDirection="column" width="100%">
      <box flexDirection="row" gap={1}>
        <Show when={config.showModel}>
          {renderModel()}
          {renderProvider()}
        </Show>
        {renderGit()}
        {renderState()}
      </box>
      <box flexDirection="column" gap={0}>
        {renderContextBar()}
        {renderWeeklyBar()}
      </box>
    </box>
  )
}