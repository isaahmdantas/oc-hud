# CLAUDE.md

Este repositório usa um guia único para agentes. O conteúdo canônico está em `AGENTS.md`.

@AGENTS.md

## Notas específicas do Claude Code

- O guia acima é a fonte da verdade: leia-o antes de editar. Não duplique regras aqui.
- Comandos de verificação obrigatórios antes de concluir: `npm run typecheck && npm test`.
  Se a mudança afetar o render do plugin, rode também `npm run smoke` (requer `opencode` no `PATH` e Python 3).
- O projeto é um plugin TUI do opencode v2 em SolidJS; não há build nem servidor. Não rode `npm run build`/`dev`.
- Responda e escreva comentários em pt-BR; mantenha identificadores e APIs em inglês.
