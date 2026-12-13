import { test } from "node:test"
import assert from "node:assert/strict"
import {
  clamp,
  formatCost,
  formatPercentage,
  formatTokens,
  getStateIcon,
  progressBar,
  shortenBranch,
  shortenModel,
} from "../utils.ts"
import { DEFAULT_CONFIG, mergeConfig } from "../types.ts"

test("clamp limita ao intervalo", () => {
  assert.equal(clamp(150), 100)
  assert.equal(clamp(-5), 0)
  assert.equal(clamp(42), 42)
})

test("formatTokens usa k e m", () => {
  assert.equal(formatTokens(999), "999")
  assert.equal(formatTokens(10_600), "10.6k")
  assert.equal(formatTokens(2_500_000), "2.5m")
})

test("formatPercentage arredonda e limita", () => {
  assert.equal(formatPercentage(33.4), "33%")
  assert.equal(formatPercentage(250), "100%")
})

test("formatCost", () => {
  assert.equal(formatCost(0.004), "<0.01")
  assert.equal(formatCost(1.236), "1.24")
})

test("progressBar preenche proporcionalmente", () => {
  assert.equal(progressBar(0, 4, "#", "-"), "----")
  assert.equal(progressBar(50, 4, "#", "-"), "##--")
  assert.equal(progressBar(100, 4, "#", "-"), "####")
  assert.equal(progressBar(999, 4, "#", "-"), "####")
  assert.equal(progressBar(1, 11, "#", "-"), "#----------")
})

test("shortenModel e shortenBranch", () => {
  assert.equal(shortenModel("nvidia/nemotron"), "nemotron")
  assert.equal(shortenModel(""), "Unknown")
  assert.equal(shortenBranch("feature/muito-longa-demais-para-caber-aqui", 10), "feature/m…")
  assert.equal(shortenBranch("main"), "main")
})

test("getStateIcon usa idle como padrão", () => {
  assert.equal(getStateIcon("thinking", DEFAULT_CONFIG.icons), DEFAULT_CONFIG.icons.thinking)
  assert.equal(getStateIcon("qualquer", DEFAULT_CONFIG.icons), DEFAULT_CONFIG.icons.idle)
})

test("mergeConfig faz merge profundo sem mutar o padrão", () => {
  const merged = mergeConfig({ separator: "|", colors: { model: "#fff" } as any })
  assert.equal(merged.separator, "|")
  assert.equal(merged.colors.model, "#fff")
  assert.equal(merged.colors.git, DEFAULT_CONFIG.colors.git)
  assert.notEqual(DEFAULT_CONFIG.colors.model, "#fff")
})
