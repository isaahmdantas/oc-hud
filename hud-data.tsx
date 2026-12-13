import { createMemo } from "solid-js"
import type { StatusState } from "./types"
import { formatTokens } from "./utils"

export interface HudDataProps {
  /** Contexto recebido em `setup(ctx)` do plugin TUI v2 do opencode. */
  context: any
  sessionID?: string
}

export function createHudData(props: HudDataProps) {
  const data = () => props.context.data

  // Alguns slots não repassam `sessionID`; nesse caso usa a sessão da rota atual.
  const sessionID = createMemo<string | undefined>(() => {
    if (props.sessionID) return props.sessionID
    const route = props.context.ui?.router?.current?.()
    return route?.type === "session" ? route.sessionID : undefined
  })

  const session = createMemo(() => (sessionID() ? data().session.get(sessionID()!) : undefined))
  const location = () => session()?.location ?? props.context.location ?? data().location.default()

  const messages = createMemo<any[]>(() => {
    const id = sessionID()
    return id ? [...(data().session.message.list(id) ?? [])] : []
  })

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

  const cost = createMemo(() => {
    const id = sessionID()
    return id ? data().session.cost(id) : 0
  })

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
    if (limit <= 0 || contextUsed() <= 0) return ""
    return ` (${formatTokens(contextUsed())}/${formatTokens(limit)})`
  })

  const state = createMemo<StatusState>(() => {
    const id = sessionID()
    if (!id) return "idle"
    if (data().session.status(id) === "running") return "thinking"
    const last = messages().at(-1)
    if (last?.type === "assistant" && last.finish === "error") return "error"
    return lastAssistant() ? "completed" : "idle"
  })

  const project = createMemo(() => String(location()?.directory ?? "").split("/").filter(Boolean).pop() ?? "")
  const branch = createMemo<string | undefined>(() => data().location.vcs.info(location())?.branch?.current)

  return {
    model,
    project,
    branch,
    state,
    contextPercentage,
    contextTokensText,
    totals,
    cost,
  }
}
