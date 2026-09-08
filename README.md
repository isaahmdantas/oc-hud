# oc-hud

Uma status line personalizável (HUD) para o [opencode](https://opencode.ai) que exibe informações em tempo real sobre o modelo atual, uso de contexto, status do git, tokens, uso semanal e muito mais.

## Funcionalidades

- **Modelo atual** - Nome do modelo e provider em uso
- **Git** - Branch atual, nome do projeto e indicador de alterações não commitadas
- **Estado da sessão** - idle, thinking, working, completed, error com ícones
- **Barra de contexto** - Uso atual de tokens com barra visual e porcentagem
- **Reset de contexto** - Tempo restante até o reset do contexto
- **Uso semanal** - Tokens usados na semana com barra visual e porcentagem
- **Reset semanal** - Tempo até o reset semanal
- **Tokens** - Input/output tokens da sessão atual
- **Totalmente configurável** - Mostrar/esconder componentes, cores, ícones, labels, separadores

## Instalação

```bash
# Clone ou copie o plugin para o diretório de plugins do opencode
git clone https://github.com/isadoradantas/oc-hud.git ~/.config/opencode/plugins/oc-hud
```

Ou instale via npm se publicado:

```bash
npm install oc-hud
```

## Configuração

Crie ou edite `~/.config/opencode/plugin/oc-hud.json`:

```json
{
  "enabled": true,
  "showModel": true,
  "showProvider": true,
  "showGit": true,
  "showContext": true,
  "showTokens": true,
  "showState": true,
  "showWeekly": true,
  "showContextReset": true,
  "contextBarWidth": 11,
  "weeklyBarWidth": 11,
  "separator": "│",
  "colors": {
    "model": "#00aaff",
    "provider": "#8888ff",
    "git": "#ffcc00",
    "project": "#00cc77",
    "branch": "#00cc77",
    "dirty": "#ffcc00",
    "context": "#dddddd",
    "contextBar": "#00cc66",
    "weekly": "#dddddd",
    "weeklyBar": "#ff8800",
    "tokens": "#777777",
    "state": "#777777",
    "separator": "#555555",
    "contextReset": "#888888",
    "weeklyReset": "#888888"
  },
  "icons": {
    "thinking": "●",
    "working": "◉",
    "idle": "○",
    "completed": "✓",
    "error": "!",
    "context": "●",
    "git": "✍",
    "token": "◆",
    "weekly": "▓",
    "reset": "⟳",
    "branch": "⑂",
    "dirty": "*"
  },
  "labels": {
    "model": "",
    "provider": "",
    "project": "",
    "branch": "",
    "context": "current",
    "weekly": "weekly",
    "contextReset": "ctx reset",
    "weeklyReset": "wk reset",
    "tokensIn": "in",
    "tokensOut": "out",
    "state": ""
  }
}
```

### Opções de Configuração

| Opção | Tipo | Padrão | Descrição |
|-------|------|--------|-----------|
| `enabled` | boolean | `true` | Habilita/desabilita a statusline |
| `showModel` | boolean | `true` | Mostra o modelo atual |
| `showProvider` | boolean | `true` | Mostra o provider do modelo |
| `showGit` | boolean | `true` | Mostra info do git (branch, projeto, dirty) |
| `showContext` | boolean | `true` | Mostra barra de contexto |
| `showTokens` | boolean | `true` | Mostra tokens in/out |
| `showState` | boolean | `true` | Mostra estado da sessão |
| `showWeekly` | boolean | `true` | Mostra uso semanal |
| `showContextReset` | boolean | `true` | Mostra tempo de reset do contexto |
| `contextBarWidth` | number | `11` | Largura da barra de contexto (5-50) |
| `weeklyBarWidth` | number | `11` | Largura da barra semanal (5-50) |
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
| `weekly` | Cor do label "weekly" |
| `weeklyBar` | Cor da barra semanal |
| `tokens` | Cor dos tokens in/out |
| `state` | Cor do estado |
| `separator` | Cor do separador |
| `contextReset` | Cor do reset de contexto |
| `weeklyReset` | Cor do reset semanal |

### Ícones

| Ícone | Descrição | Padrão |
|-------|-----------|--------|
| `thinking` | Estado thinking | `●` |
| `working` | Estado working | `◉` |
| `idle` | Estado idle | `○` |
| `completed` | Estado completed | `✓` |
| `error` | Estado error | `!` |
| `context` | Caractere preenchido da barra contexto | `●` |
| `git` | Ícone git | `✍` |
| `token` | Ícone token (não usado diretamente) | `◆` |
| `weekly` | Caractere preenchido da barra semanal | `▓` |
| `reset` | Ícone de reset | `⟳` |
| `branch` | Ícone de branch | `⑂` |
| `dirty` | Ícone de dirty | `*` |

### Labels

Textos personalizáveis para cada seção.

## Exemplos de Configuração

### Minimalista

```json
{
  "showProvider": false,
  "showWeekly": false,
  "showContextReset": false,
  "showTokens": false,
  "separator": "·",
  "contextBarWidth": 8,
  "icons": {
    "thinking": "⟳",
    "idle": "○",
    "completed": "✓",
    "error": "✗",
    "context": "█",
    "git": "🌿",
    "reset": "↻"
  }
}
```

### Estilo "Powerline"

```json
{
  "separator": "",
  "colors": {
    "model": "#ffffff",
    "provider": "#ffffff",
    "git": "#ffffff",
    "project": "#ffffff",
    "branch": "#ffffff",
    "dirty": "#ffcc00",
    "context": "#ffffff",
    "contextBar": "#00ff88",
    "weekly": "#ffffff",
    "weeklyBar": "#ffaa00",
    "tokens": "#aaaaaa",
    "state": "#ffffff",
    "separator": "#333333",
    "contextReset": "#888888",
    "weeklyReset": "#888888"
  },
  "icons": {
    "thinking": "⚡",
    "working": "⚙",
    "idle": "⏸",
    "completed": "✓",
    "error": "✗",
    "context": "▰",
    "git": "",
    "weekly": "▰",
    "reset": "⟳",
    "branch": "",
    "dirty": "●"
  },
  "labels": {
    "model": "model",
    "provider": "via",
    "project": "proj",
    "branch": "",
    "context": "ctx",
    "weekly": "wk",
    "contextReset": "reset",
    "weeklyReset": "reset",
    "tokensIn": "↓",
    "tokensOut": "↑"
  }
}
```

### Modo Compacto (uma linha)

```json
{
  "showProvider": false,
  "showState": false,
  "showWeekly": false,
  "showContextReset": false,
  "contextBarWidth": 6,
  "separator": " ",
  "icons": {
    "context": "▰",
    "git": "",
    "thinking": "●",
    "idle": "○",
    "completed": "✓",
    "error": "✗",
    "reset": "↻",
    "branch": "",
    "dirty": "±"
  },
  "labels": {
    "context": "",
    "tokensIn": "",
    "tokensOut": ""
  }
}
```

## Estrutura do Projeto

```
oc-hud/
├── index.ts          # Entry point do plugin (config schema)
├── tui.tsx           # Integração com TUI do opencode
├── statusline.tsx    # Componente principal da statusline
├── types.ts          # Tipos TypeScript e configuração padrão
├── utils.ts          # Funções utilitárias
├── jsx.d.ts          # Declarações JSX para @opentui/solid
├── tsconfig.json     # Config TypeScript
├── package.json      # Dependências e metadados
├── README.md         # Esta documentação
├── CONTRIBUTING.md   # Guia de contribuição
├── LICENSE           # Licença MIT
└── .gitignore        # Arquivos ignorados pelo git
```

## Como Funciona

O plugin escuta eventos do opencode via `context.data.listen()`:

- `session.created` → estado idle
- `session.busy`, `message.started`, `step.started` → estado thinking
- `session.idle`, `message.completed` → estado completed
- `error` → estado error
- `details.model` / `details.properties.model` → modelo atual
- `details.provider` / `details.properties.provider` → provider
- `details.git.branch`, `details.git.dirty` → info do git
- `details.usage.input/output` → tokens
- `details.context.used/limit` → uso de contexto
- `details.contextReset` → timestamp do reset de contexto
- `details.weekly.used/limit/resetTime` → uso semanal

## Desenvolvimento

```bash
# Instalar dependências
npm install

# Build (se usando TypeScript)
npm run build

# Testar localmente
# O plugin é carregado automaticamente pelo opencode
```

## API de Eventos Esperados

O plugin espera que o opencode emita eventos com a seguinte estrutura em `details`:

```typescript
interface EventDetails {
  type: string
  model?: string | { name?: string; id?: string }
  provider?: string
  usage?: { input: number; output: number }
  properties?: {
    model?: string | { name?: string; id?: string }
    provider?: string
    usage?: { input: number; output: number }
  }
  git?: { branch?: string; dirty?: boolean }
  context?: { used: number; limit: number }
  contextReset?: number  // timestamp em ms
  weekly?: {
    used: number
    limit: number
    resetTime: number  // timestamp em ms
  }
}
```

## Contribuindo

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

## Licença

MIT