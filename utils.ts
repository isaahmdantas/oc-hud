export function clamp(
  value: number,
  min = 0,
  max = 100,
): number {
  return Math.min(Math.max(value, min), max)
}

export function formatTokens(value: number): string {
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1)}m`
  }

  if (value >= 1_000) {
    return `${(value / 1_000).toFixed(1)}k`
  }

  return String(value)
}

export function formatPercentage(value: number): string {
  return `${Math.round(clamp(value))}%`
}

export function renderDots(
  percentage: number,
  width = 11,
): {
  filled: number
  empty: number
} {
  const normalized = clamp(percentage)

  const filled = Math.round(
    (normalized / 100) * width,
  )

  return {
    filled,
    empty: width - filled,
  }
}

export function progressBar(
  percentage: number,
  width = 11,
  filledChar = "●",
  emptyChar = "○",
): string {
  const { filled, empty } = renderDots(
    percentage,
    width,
  )

  return (
    filledChar.repeat(filled) +
    emptyChar.repeat(empty)
  )
}

export function shortenModel(
  model: string,
): string {
  if (!model) return "Unknown"

  const parts = model.split("/")

  if (parts.length > 1) {
    return parts[parts.length - 1]
  }

  return model
}

export function shortenBranch(
  branch: string,
  max = 24,
): string {
  if (branch.length <= max) {
    return branch
  }

  return `${branch.slice(0, max - 1)}…`
}

export function getStateIcon(
  state: string,
  icons: StatusConfig["icons"],
): string {
  switch (state) {
    case "thinking":
      return icons.thinking

    case "working":
      return icons.working

    case "completed":
      return icons.completed

    case "error":
      return icons.error

    default:
      return icons.idle
  }
}

export function formatTimeRemaining(timestamp: number): string {
  const now = Date.now()
  const diff = timestamp - now

  if (diff <= 0) return "now"

  const hours = Math.floor(diff / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))

  if (hours > 0) {
    return `${hours}h ${minutes}m`
  }

  return `${minutes}m`
}

export function formatDateTime(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })
}

import type { StatusConfig } from "./types"

export function parseUsageDetails(details: any): {
  inputTokens?: number
  outputTokens?: number
  model?: string
  provider?: string
  git?: { branch?: string; dirty?: boolean }
  usage?: { input?: number; output?: number }
  contextUsed?: number
  contextLimit?: number
  weeklyUsed?: number
  weeklyLimit?: number
  weeklyResetTime?: number
  contextResetTime?: number
} {
  const result: any = {}

  if (details.usage) {
    result.inputTokens = details.usage.input
    result.outputTokens = details.usage.output
  }

  if (details.properties?.usage) {
    result.inputTokens = details.properties.usage.input
    result.outputTokens = details.properties.usage.output
  }

  if (details.model) {
    result.model = details.model
  } else if (details.properties?.model) {
    const m = details.properties.model
    result.model = typeof m === "string" ? m : m.name ?? m.id
  }

  if (details.provider) {
    result.provider = details.provider
  } else if (details.properties?.provider) {
    result.provider = details.properties.provider
  }

  if (details.git) {
    result.git = {
      branch: details.git.branch,
      dirty: details.git.dirty,
    }
  }

  if (details.context) {
    result.contextUsed = details.context.used
    result.contextLimit = details.context.limit
  }

  if (details.weekly) {
    result.weeklyUsed = details.weekly.used
    result.weeklyLimit = details.weekly.limit
    result.weeklyResetTime = details.weekly.resetTime
  }

  if (details.contextReset) {
    result.contextResetTime = details.contextReset
  }

  return result
}