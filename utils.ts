import type { StatusConfig } from "./types"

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

  // Garante ao menos uma célula preenchida quando há algum uso (evita "1%" com barra vazia).
  const filled = normalized > 0
    ? Math.max(1, Math.round((normalized / 100) * width))
    : 0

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

export function formatCost(value: number): string {
  return value < 0.01 ? "<0.01" : value.toFixed(2)
}
