---
name: oc-hud
description: Instala e configura o oc-hud, um HUD/status line para o opencode (v2) que mostra modelo, provider, branch git, estado da sessão, barra de contexto, tokens e custo. Use quando o usuário pedir uma status line, HUD ou barra de contexto/tokens/custo no opencode.
---

# oc-hud — HUD para opencode

## Instalar

1. Confirme que o opencode é v2 (`opencode --version`).
2. Adicione `"oc-hud"` à lista `plugins` de `~/.config/opencode/cli.json` (preserve os plugins já existentes; leia, acrescente e grave de volta):
   ```json
   { "plugins": ["oc-hud"] }
   ```
   Alternativa sem npm: `git clone https://github.com/isaahmdantas/oc-hud.git ~/.config/opencode/plugins/oc-hud` (descoberta automática).
3. Peça ao usuário para reiniciar o opencode. Se aparecer "Plugin failed", rode `/plugins` para ver o erro.

## Configurar (opcional)

Crie `~/.config/opencode/oc-hud.json` apenas com as chaves a alterar. Exemplos:

```json
{ "showProvider": false, "showCost": false, "separator": "·", "contextBarWidth": 8 }
```

Barra lateral: `/hud-sidebar` liga/desliga o painel na lateral direita; `showSidebar` e `showFooter` definem o estado inicial.

Chaves: `showFooter`, `showSidebar`, `showModel`, `showProvider`, `showGit`, `showContext`, `showTokens`, `showState`, `showCost`,
`contextBarWidth`, `separator`, e os objetos `colors`, `icons` e `labels` (lista completa no README).

## Regras

- Se usar `cli.json` (instalação fora da pasta de plugins), nunca o sobrescreva: leia, adicione a entrada e grave de volta.
- Altere somente as chaves que o usuário pediu.
