export type StatusState =
  | "idle"
  | "thinking"
  | "working"
  | "completed"
  | "error"

export interface StatusConfig {
  enabled: boolean
  /** HUD de uma linha no rodapé do prompt. */
  showFooter: boolean
  /** Painel do HUD na barra lateral direita (alternável com /hud-sidebar). */
  showSidebar: boolean

  showModel: boolean
  showProvider: boolean
  showGit: boolean
  showContext: boolean
  showContextTokens: boolean
  showTokens: boolean
  showState: boolean
  showCost: boolean

  contextBarWidth: number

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
    cost: string
    tokens: string
    state: string
    separator: string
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
    cost: string
    branch: string
    dirty: string
  }

  labels: {
    model: string
    provider: string
    project: string
    branch: string
    context: string
    tokensIn: string
    tokensOut: string
    state: string
  }
}

export const DEFAULT_CONFIG: StatusConfig = {
  enabled: true,
  showFooter: true,
  showSidebar: true,

  showModel: true,
  showProvider: true,
  showGit: true,
  showContext: true,
  showContextTokens: true,
  showTokens: true,
  showState: true,
  showCost: true,

  contextBarWidth: 11,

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
    cost: "#ff8800",
    tokens: "#777777",
    state: "#777777",
    separator: "#555555",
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
    cost: "$",
    branch: "⑂",
    dirty: "*",
  },

  labels: {
    model: "",
    provider: "",
    project: "",
    branch: "",
    context: "current",
    tokensIn: "in",
    tokensOut: "out",
    state: "",
  },
}

export function mergeConfig(userConfig: Partial<StatusConfig>): StatusConfig {
  return {
    ...DEFAULT_CONFIG,
    ...userConfig,
    colors: { ...DEFAULT_CONFIG.colors, ...userConfig.colors },
    icons: { ...DEFAULT_CONFIG.icons, ...userConfig.icons },
    labels: { ...DEFAULT_CONFIG.labels, ...userConfig.labels },
  }
}
