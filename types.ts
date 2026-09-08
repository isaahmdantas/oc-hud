export type StatusState =
  | "idle"
  | "thinking"
  | "working"
  | "completed"
  | "error"

export interface StatusData {
  model: string
  provider?: string

  project: string
  branch: string
  dirty: boolean

  state: StatusState

  contextUsed: number
  contextLimit: number

  inputTokens: number
  outputTokens: number

  percentage: number

  weeklyUsed: number
  weeklyLimit: number
  weeklyResetTime: number

  contextResetTime: number
}

export interface StatusConfig {
  enabled: boolean

  showModel: boolean
  showProvider: boolean
  showGit: boolean
  showContext: boolean
  showTokens: boolean
  showState: boolean
  showWeekly: boolean
  showContextReset: boolean

  contextBarWidth: number
  weeklyBarWidth: number

  separator: string

  colors: {
    model: string
    provider: string
    git: string
    project: string
    branch: string
    dirty: string
    context: string
    contextBar: string
    weekly: string
    weeklyBar: string
    tokens: string
    state: string
    separator: string
    contextReset: string
    weeklyReset: string
  }

  icons: {
    thinking: string
    working: string
    idle: string
    completed: string
    error: string
    context: string
    git: string
    token: string
    weekly: string
    reset: string
    branch: string
    dirty: string
  }

  labels: {
    model: string
    provider: string
    project: string
    branch: string
    context: string
    weekly: string
    contextReset: string
    weeklyReset: string
    tokensIn: string
    tokensOut: string
    state: string
  }
}

export const DEFAULT_CONFIG: StatusConfig = {
  enabled: true,

  showModel: true,
  showProvider: true,
  showGit: true,
  showContext: true,
  showTokens: true,
  showState: true,
  showWeekly: true,
  showContextReset: true,

  contextBarWidth: 11,
  weeklyBarWidth: 11,

  separator: "│",

  colors: {
    model: "#00aaff",
    provider: "#8888ff",
    git: "#ffcc00",
    project: "#00cc77",
    branch: "#00cc77",
    dirty: "#ffcc00",
    context: "#dddddd",
    contextBar: "#00cc66",
    weekly: "#dddddd",
    weeklyBar: "#ff8800",
    tokens: "#777777",
    state: "#777777",
    separator: "#555555",
    contextReset: "#888888",
    weeklyReset: "#888888",
  },

  icons: {
    thinking: "●",
    working: "◉",
    idle: "○",
    completed: "✓",
    error: "!",
    context: "●",
    git: "✍",
    token: "◆",
    weekly: "▓",
    reset: "⟳",
    branch: "⑂",
    dirty: "*",
  },

  labels: {
    model: "",
    provider: "",
    project: "",
    branch: "",
    context: "current",
    weekly: "weekly",
    contextReset: "ctx reset",
    weeklyReset: "wk reset",
    tokensIn: "in",
    tokensOut: "out",
    state: "",
  },
}