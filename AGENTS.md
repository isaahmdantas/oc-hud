# AGENTS.md

Guia canônico do repositório para agentes de IA (opencode, Claude Code, Codex, Cursor e afins).
Leia este arquivo antes de explorar o código. Ele descreve o sistema, os contratos externos e as
convenções que precisam ser respeitadas.

## O que é este projeto

`oc-hud` é um **plugin TUI do opencode v2** que desenha uma status line (HUD) no rodapé do prompt.
Ele é escrito em TypeScript com SolidJS sobre `@opentui/solid` e não tem servidor, banco nem build:
o opencode carrega o `tui/index.tsx` diretamente.

O plugin é **somente leitura**: ele observa dados da sessão via `ctx.data` (modelo, tokens, custo,
estado, git) e renderiza texto. Não altera estado da sessão, não faz rede e não escreve em disco
exceto ao ler a config opcional.

O HUD é composto por seções independentes, separadas por `separator`:

```
Modelo Provider │ ✍ projeto (⑂ branch) │ ✓ completed │ ● current ●●●○○○○○○○○ 27% (54.0k/200.0k) │ 54.0k in / 1.2k out │ $0.42
```

Cada seção tem um par de flags `showX` + cor (`colors.x`) + ícone (`icons.x`) + label opcional
(`labels.x`), todos configuráveis.

## Stack e requisitos

- **Runtime**: opencode **v2** (testado em 2.5.0). O formato antigo `tui.json` é migrado para `cli.json`.
- **Linguagem**: TypeScript strict, ESM (`"type": "module"`), JSX via `@opentui/solid`.
- **Peer deps**: `@opentui/core`, `@opentui/solid`, `solid-js` — fornecidas pelo opencode em runtime.
- **Node**: apenas para desenvolvimento (typecheck/testes). Testes usam `node --experimental-strip-types`.
- **Python 3**: apenas para o smoke test.

## Comandos

```bash
npm install          # dependências de desenvolvimento (não é necessário para usar o plugin)
npm run typecheck    # tsc --noEmit — deve passar sem erros
npm test             # testes unitários (node:test) de utils + mergeConfig
npm run smoke        # abre o opencode em um pty com config isolada e verifica que o HUD renderiza
```

- `npm run smoke` requer `opencode` no `PATH` e Python 3. Ele cria um diretório temporário,
  define `OPENCODE_CONFIG_DIR` para ele, executa `opencode --standalone --log-level error`,
  espera até 10s e falha se aparecer `Plugin failed` ou se o HUD esperado não estiver na tela.
  **Não toca na configuração real do usuário.**
- Não existe build, lint ou formatação automatizada. O padrão é o código existente.

## Mapa de arquivos

| Caminho | Papel |
|---|---|
| `tui/index.tsx` | **Entry point do plugin.** `export default { id: "oc-hud", setup(ctx) }`. Lê `oc-hud.json`, mescla com `ctx.options` e registra o slot `prompt.footer`. |
| `statusline.tsx` | Componente SolidJS `<StatusLine>`. Deriva todos os dados com `createMemo` e monta as seções. É onde fica a lógica de apresentação. |
| `types.ts` | `StatusConfig`, `StatusState`, `DEFAULT_CONFIG` (fonte da verdade dos defaults) e `mergeConfig` (merge profundo de `colors`/`icons`/`labels`). |
| `utils.ts` | Funções puras: `clamp`, `formatTokens`, `formatPercentage`, `formatCost`, `renderDots`, `progressBar`, `shortenModel`, `shortenBranch`, `getStateIcon`. |
| `tests/utils.test.ts` | Testes de `utils.ts` e `mergeConfig`. Importa com extensão `.ts` (obrigatório no loader de strip-types). |
| `scripts/smoke.py` | Smoke test end-to-end no opencode real. |
| `skills/oc-hud/SKILL.md` | Skill para um agente instalar/configurar o HUD. Mantenha em sincronia com o README ao mudar opções. |
| `docs/hud.png` | Imagem ilustrativa usada no README. |
| `README.md` | Documentação para usuários (instalação, todas as opções). |
| `CONTRIBUTING.md` | Processo de contribuição e padrões de commit. |

## Arquitetura e fluxo de dados

```
opencode v2
  └─ carrega tui/index.tsx (default export)
       └─ setup(ctx)
            ├─ loadFileConfig()  → ~/.config/opencode/oc-hud.json (ou $OPENCODE_CONFIG_DIR)
            ├─ config = { ...fileConfig, ...ctx.options }   // ctx.options tem prioridade
            └─ ctx.ui.slot({ append: "prompt.footer", render })
                 └─ <StatusLine context={ctx} sessionID config={config} />
                      └─ createMemo(...) sobre ctx.data → texto por seção
```

### Contrato do plugin TUI v2

- `export default { id: string, setup(ctx): void }`.
- `ctx.options`: opções passadas no `cli.json` (formato objeto), com prioridade sobre o arquivo.
- `ctx.ui.slot({ append: "prompt.footer", render }): void` — anexa ao rodapé do prompt sem
  substituir outros plugins. `render` recebe `{ sessionID?: string }`.
- `ctx.data` é **reativo**: os acessos devem ficar dentro de `createMemo`/`Show` para atualizar
  quando a sessão muda. Não cacheie resultados fora de memos.

### Leituras de `ctx.data` usadas

| Chamada | Uso no HUD |
|---|---|
| `data().session.get(id)` | Localização da sessão (`session.location`) quando há `sessionID`. |
| `data().location.default()` | Fallback de localização (tela inicial / sem sessão). |
| `data().session.message.list(id)` | Mensagens; dela saem modelo, tokens e estado. |
| `data().session.status(id)` | `"running"` → estado `thinking`. |
| `data().session.cost(id)` | Custo acumulado da sessão. |
| `data().location.model.list(location())` | Nome do modelo e `limit.context`. |
| `data().location.provider.list(location())` | Nome do provider. |
| `data().location.vcs.info(location())` | `branch.current`. |

### Regras de derivação (statusline.tsx)

- **`lastAssistant`**: última mensagem `type === "assistant"` **que tenha `tokens`**.
- **`contextUsed`**: da última mensagem do assistente — `input + output + reasoning + cache.read + cache.write`.
- **`contextPercentage`**: `min(100, used / limit * 100)`, com `limit` de `model.limit.context`; 0 se não houver limite.
- **`totals`**: soma de `input + cache.read + cache.write` (input) e `output + reasoning` (output) de **todas** as mensagens do assistente.
- **`model`**: existe apenas se houver `lastAssistant`; nome/provider vêm das listas, com fallback para os IDs.
- **`state`**: sem `sessionID` → `idle`; status `running` → `thinking`; última mensagem com `finish === "error"` → `error`; com assistente → `completed`; senão `idle`.
- **`project`**: último segmento de `location().directory`.
- **`branch`**: `location.vcs.info(location())?.branch?.current`.
- Seções aparecem condicionalmente: `model` exige modelo; `git` exige projeto ou branch; `tokens` exige total > 0; `cost` exige custo > 0.

## Configuração

Ordem de precedência (a última vence em conflito):

1. `DEFAULT_CONFIG` em `types.ts`.
2. `~/.config/opencode/oc-hud.json` (ou `$OPENCODE_CONFIG_DIR/oc-hud.json`); JSON inválido/ausente → `{}`.
3. `options` do plugin em `cli.json` (`ctx.options`).

`mergeConfig` faz merge **raso** no topo e **profundo** em `colors`, `icons` e `labels`. Ele nunca
muta `DEFAULT_CONFIG` — há teste garantindo isso.

Chaves de topo: `enabled`, `showModel`, `showProvider`, `showGit`, `showContext`, `showContextTokens`,
`showTokens`, `showState`, `showCost`, `contextBarWidth` (5–50 documentado; não validado em código),
`separator`, `colors.*`, `icons.*`, `labels.*`. A lista completa de defaults está em `types.ts` e a
tabela para usuários no `README.md` — **os dois precisam ficar em sincronia**.

## Convenções de código

- TypeScript strict; sem `any` novo sem necessidade. O `context` do plugin é `any` de propósito.
- Estado derivado sempre em `createMemo`; nada de efeitos colaterais no `setup`.
- Lógica pura e testável vai para `utils.ts`; nada de I/O lá.
- Defaults só em `types.ts`; nunca duplique um default em `statusline.tsx`.
- Comentários e mensagens em **pt-BR**; identificadores e APIs em inglês.
- Arquivos UTF-8 sem BOM. Cuidado com os glifos (`│ ✍ ⑂ ● ○ ✓`) — não os substitua por ASCII.
- Sem novas dependências sem necessidade real; o pacote precisa continuar leve e agnóstico ao opencode.

### Checklist para adicionar uma opção/seção

1. Adicione o campo em `StatusConfig` e em `DEFAULT_CONFIG` (`types.ts`).
2. Use a flag/cor/ícone/label no `statusline.tsx` via `config`.
3. Se for formatação, crie a função pura em `utils.ts` e teste em `tests/utils.test.ts`.
4. Atualize a tabela do `README.md` e, se for fluxo de instalação/config, `skills/oc-hud/SKILL.md`.
5. Rode `npm run typecheck && npm test`; se mexeu no render, rode `npm run smoke`.

## Armadilhas conhecidas

- **`working` existe no tipo mas nunca é emitido.** `StatusState` e `icons.working` estão definidos, porém `state()` só produz `idle | thinking | completed | error`. Não presuma que `working` aparece.
- **`showContextTokens`** é o único campo documentado que não está na tabela resumida do SKILL.md; se mexer na barra, confira os dois docs.
- **`package.json` tem uma auto-dependência** (`"oc-hud": "^1.0.1"` em `dependencies`) herdada de publicação. Não é usada em runtime; não a propague para novos pacotes e confirme com o mantenedor antes de removê-la.
- **`files` no `package.json` é allowlist.** Qualquer novo arquivo que precise ir para o npm (ex.: um `.md` novo de doc) tem de ser adicionado lá.
- **`exports` só expõe `./tui`** (`./tui/index.tsx`); não há API pública além do plugin.
- **Testes importam `../utils.ts` com extensão** por causa de `--experimental-strip-types`. Mantenha o padrão.
- **Reatividade**: ler `ctx.data` em tempo de setup (fora de memo) congela o valor. Sempre dentro de `createMemo`.
- **`renderDots` garante ≥1 célula preenchida** quando `percentage > 0`; há teste para isso — não "conserte" esse comportamento.

## Contribuição

- Commits em [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `test:`, `chore:`.
- Um commit por fluxo funcional; não misture mudanças não relacionadas.
- Não inclua trailers de coautoria nas mensagens de commit.
- Antes de concluir qualquer mudança: `npm run typecheck` e `npm test` verdes. Mudou render/plugin? `npm run smoke`.
- Mudou comportamento visível ou opções? Atualize `README.md` e `skills/oc-hud/SKILL.md`.
- Nunca faça commit com testes falhando ou validação pendente sem autorização explícita.

## Definição de pronto

Uma tarefa está concluída quando: tipos compilam, testes passam, smoke passa (se aplicável), a
documentação de usuário reflete o comportamento e os arquivos permanecem em UTF-8 com acentuação
correta.
