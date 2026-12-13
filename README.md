# oc-hud

Uma status line personalizável (HUD) para o [opencode](https://opencode.ai) que exibe informações em tempo real sobre o modelo atual, uso de contexto, status do git, tokens, uso semanal e muito mais.

## Funcionalidades

- **Modelo atual** - Nome do modelo e provider em uso
- **Git** - Branch atual, nome do projeto e indicador de alterações não commitadas
- **Estado da sessão** - idle, thinking, working, completed, error com ícones
- **Barra de contexto** - Uso atual de tokens com barra visual e porcentagem
- **Custo** - Custo acumulado da sessão
- **Tokens** - Input/output tokens da sessão atual
- **Totalmente configurável** - Mostrar/esconder componentes, cores, ícones, labels, separadores

## Como fica

![oc-hud no rodapé do prompt do opencode](docs/hud.png)

_Ilustração: a linha do HUD abaixo foi capturada de uma sessão real; a imagem a reproduz com as cores padrão do plugin._

Saída real capturada numa sessão do opencode 2.5.0:

```
Big Pickle OpenCode │ ✍ oc-hud (⑂ main) │ ✓ completed │ ● current ●○○○○○○○○○○ 5% (10.1k/200.0k) │ 10.1k in / 3 out
```

Modelo e provider · projeto e branch git · estado da sessão · barra de contexto (`usado/limite`) · tokens in/out · custo (quando o modelo tem preço).

## Instalação

Requer opencode **v2** (testado com 2.5.0). Não é necessário `npm install` para usar.

Adicione o pacote em `~/.config/opencode/cli.json` e reinicie o opencode (ele baixa o plugin sozinho):

```json
{ "plugins": ["oc-hud"] }
```

Se já houver outros plugins na lista, apenas acrescente `"oc-hud"`.

**Alternativas**
- Clone em `~/.config/opencode/plugins/oc-hud` (descoberta automática, sem editar config):
  `git clone https://github.com/isaahmdantas/oc-hud.git ~/.config/opencode/plugins/oc-hud`
- Clone em qualquer pasta e registre o caminho: `{ "plugins": ["~/caminho/para/oc-hud"] }`. O opencode v2 migra um `tui.json` antigo para o `cli.json` automaticamente.

Se aparecer "Plugin failed", rode `/plugins` dentro do opencode para ver o erro.

## Configuração

Tudo é opcional. Há duas formas equivalentes de passar opções (a segunda tem prioridade em caso de conflito):

**1. Em `cli.json`**, usando o formato objeto:

```json
{
  "plugins": [
    {
      "package": "oc-hud",
      "options": { "showProvider": false, "separator": "·", "colors": { "model": "#00aaff" } }
    }
  ]
}
```

**2. Em `~/.config/opencode/oc-hud.json`** (ou `$OPENCODE_CONFIG_DIR/oc-hud.json`), útil quando o plugin é descoberto automaticamente na pasta `plugins/` ou você prefere manter a config separada:

```json
{ "showProvider": false, "separator": "·", "contextBarWidth": 8, "colors": { "cost": "#ff8800" } }
```

Veja todas as chaves abaixo (qualquer chave omitida usa o padrão).

### Barra lateral

Além da linha no rodapé do prompt, o HUD tem um painel na **barra lateral direita** do opencode (modelo, git, estado, barra de contexto, tokens e custo, um por linha).

- Ligar/desligar na hora: digite `/hud-sidebar` ou use a paleta de comandos (`ctrl+p` → "Toggle oc-hud sidebar"). A escolha fica salva entre sessões.
- Valor inicial: `showSidebar` (padrão `true`). Para ter só a barra lateral, use `"showFooter": false`.
- A barra lateral só aparece onde o opencode mostra a sua (sessões, com largura suficiente).

### Opções de Configuração

| Opção | Tipo | Padrão | Descrição |
|-------|------|--------|-----------|
| `enabled` | boolean | `true` | Habilita/desabilita a statusline |
| `showFooter` | boolean | `true` | HUD de uma linha no rodapé do prompt |
| `showSidebar` | boolean | `true` | Painel do HUD na barra lateral direita (alternável com `/hud-sidebar`) |
| `showModel` | boolean | `true` | Mostra o modelo atual |
| `showProvider` | boolean | `true` | Mostra o provider do modelo |
| `showGit` | boolean | `true` | Mostra info do git (branch, projeto, dirty) |
| `showContext` | boolean | `true` | Mostra barra de contexto |
| `showContextTokens` | boolean | `true` | Mostra `usado/limite` de tokens ao lado da barra de contexto |
| `showTokens` | boolean | `true` | Mostra tokens in/out |
| `showState` | boolean | `true` | Mostra estado da sessão |
| `showCost` | boolean | `true` | Mostra o custo acumulado da sessão |
| `contextBarWidth` | number | `11` | Largura da barra de contexto (5-50) |
| `separator` | string | `"│"` | Separador entre seções |

### Cores

Todas as cores aceitam valores hex (`#rrggbb` ou `#rgb`) ou nomes de cores CSS.

| Cor | Descrição |
|-----|-----------|
| `model` | Cor do nome do modelo |
| `provider` | Cor do provider |
| `git` | Cor do ícone git |
| `project` | Cor do nome do projeto |
| `branch` | Cor da branch |
| `dirty` | Cor do indicador de alterações |
| `context` | Cor do label "current" |
| `contextBar` | Cor da barra de contexto |
| `cost` | Cor do custo |
| `tokens` | Cor dos tokens in/out |
| `state` | Cor do estado |
| `separator` | Cor do separador |

### Ícones

| Ícone | Descrição | Padrão |
|-------|-----------|--------|
| `thinking` | Estado thinking (sessão rodando) | `●` |
| `working` | Estado working | `◉` |
| `idle` | Estado idle | `○` |
| `completed` | Estado completed | `✓` |
| `error` | Estado error | `!` |
| `context` | Caractere preenchido da barra de contexto | `●` |
| `git` | Ícone git | `✍` |
| `cost` | Prefixo do custo | `$` |
| `branch` | Ícone de branch | `⑂` |
| `dirty` | Ícone de dirty | `*` |

### Labels

Textos opcionais antes de cada seção: `model`, `provider`, `project`, `branch`, `context`, `tokensIn`, `tokensOut`, `state`.

## Exemplo minimalista

```json
{
  "showProvider": false,
  "showCost": false,
  "separator": "·",
  "contextBarWidth": 8,
  "icons": { "context": "█", "git": "🌿" },
  "labels": { "context": "" }
}
```

## Estrutura do Projeto

```
oc-hud/
├── tui/index.tsx     # Entry point: plugin TUI v2 ({ id, setup(ctx) })
├── statusline.tsx    # HUD de uma linha (rodapé do prompt)
├── sidebar.tsx       # Painel do HUD (barra lateral direita)
├── hud-data.tsx      # Dados reativos compartilhados (modelo, contexto, tokens, custo...)
├── types.ts          # Tipos e configuração padrão
├── utils.ts          # Funções utilitárias
├── skills/oc-hud/    # Skill (SKILL.md) para instalar/configurar o HUD
├── tsconfig.json
└── package.json
```

## Como Funciona

O plugin registra os slots `prompt.footer` e `sidebar.content` via `ctx.ui.slot`, e o comando `/hud-sidebar` via `ctx.keymap.layer`. Os dados vêm, de forma reativa, de de `ctx.data`:

- `session.message.list` → modelo, tokens in/out e uso de contexto (último turno do assistente / limite de contexto do modelo)
- `session.cost` → custo da sessão
- `session.status` → estado (`running` → thinking)
- `location.vcs.info` → branch git
- `location.model.list` / `location.provider.list` → nome do modelo, provider e limite de contexto

## Desenvolvimento e testes

```bash
npm install          # só para desenvolvimento (typecheck e testes)
npm run typecheck    # tsc --noEmit
npm test             # testes unitários (node:test) de utils e mergeConfig
npm run smoke        # abre o opencode num pty com config isolada e confere que o HUD aparece
```

O `smoke` requer `opencode` no PATH e Python 3; não altera a sua configuração. Ele testa uma cópia do plugin **sem `node_modules`**, como numa instalação real. Importante: os arquivos que importam `solid-js` precisam ser `.tsx` (o opencode só resolve o `solid-js` dele nesses arquivos).
Para testar à mão, clone/aponte o plugin como na instalação e abra o opencode.

## Skill (Agensi e outros agentes)

A pasta [`skills/oc-hud`](skills/oc-hud/SKILL.md) contém uma skill no formato `SKILL.md` que instala e configura o HUD pelo agente.

## Para agentes de IA

O arquivo [`AGENTS.md`](AGENTS.md) descreve a arquitetura, o contrato do plugin, o fluxo de dados e
as convenções do projeto. É lido por opencode, Codex, Cursor e afins; o [`CLAUDE.md`](CLAUDE.md)
importa o mesmo conteúdo para o Claude Code.

## Licença

MIT
