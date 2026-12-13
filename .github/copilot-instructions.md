# Instruções para agentes (GitHub Copilot)

A fonte da verdade deste repositório é o [`AGENTS.md`](../AGENTS.md) na raiz. Leia-o antes de
sugerir ou alterar código.

Resumo:

- `oc-hud` é um plugin TUI do opencode v2 (TypeScript + SolidJS/`@opentui/solid`), sem build.
- Entry point: `tui/index.tsx`; render: `statusline.tsx`; defaults/merge: `types.ts`; funções puras: `utils.ts`.
- Verificação: `npm run typecheck && npm test` (e `npm run smoke` se mexer no render).
- Código e comentários em pt-BR; identificadores em inglês; UTF-8 sem BOM; preservar glifos do HUD.
- Não adicione dependências nem trailers de coautoria em commits sem necessidade explícita.
