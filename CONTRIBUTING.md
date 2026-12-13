# Contribuindo para oc-hud

Obrigado por considerar contribuir com o oc-hud! Este documento descreve o processo para contribuir com o projeto.

## Como Contribuir

### Reportando Bugs

1. Verifique se o bug já foi reportado nas [Issues](https://github.com/isaahmdantas/oc-hud/issues)
2. Se não existe, crie uma nova issue com:
   - Descrição clara do problema
   - Passos para reproduzir
   - Comportamento esperado vs atual
   - Versão do opencode e do plugin
   - Screenshots se aplicável

### Sugerindo Melhorias

1. Abra uma issue com a tag `enhancement`
2. Descreva a funcionalidade desejada
3. Explique o caso de uso e benefícios

### Pull Requests

1. Fork o repositório
2. Crie uma branch descritiva:
   ```bash
   git checkout -b feature/nova-funcionalidade
   # ou
   git checkout -b fix/corrigir-bug
   ```
3. Faça suas alterações com commits claros:
   ```bash
   git commit -m "feat: adiciona suporte a novo provedor"
   git commit -m "fix: corrige cálculo de porcentagem de contexto"
   ```
4. Push para seu fork
5. Abra um Pull Request para `main`

## Padrões de Commit

Use [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` - Nova funcionalidade
- `fix:` - Correção de bug
- `docs:` - Documentação
- `style:` - Formatação (sem mudança de lógica)
- `refactor:` - Refatoração de código
- `test:` - Testes
- `chore:` - Tarefas de manutenção

Exemplos:
```
feat: adiciona barra de uso semanal
fix: corrige reset de contexto no cambio de modelo
docs: atualiza README com novas opções de config
style: formata código com prettier
refactor: extrai lógica de parsing para utils
```

## Desenvolvimento Local

```bash
# Clone o repositório
git clone https://github.com/isaahmdantas/oc-hud.git
cd oc-hud

# Instale dependências
npm install

# Verifique tipos
npm run typecheck

# Link para testar no opencode local
npm link
# ou copie para ~/.config/opencode/plugins/oc-hud
```

## Estrutura do Código

```
oc-hud/
├── tui/index.tsx     # Entry point do plugin TUI v2 ({ id, setup(ctx) })
├── statusline.tsx    # Componente principal (SolidJS)
├── types.ts          # Tipos TypeScript + config padrão + mergeConfig
├── utils.ts          # Funções utilitárias puras
├── tests/            # Testes unitários (node:test)
├── scripts/smoke.py  # Smoke test end-to-end no opencode
├── skills/oc-hud/    # Skill (SKILL.md) para agentes instalarem o HUD
├── docs/             # Imagens da documentação
├── tsconfig.json     # Config TypeScript
├── package.json      # Metadados e dependências
├── AGENTS.md         # Guia para agentes de IA (fonte da verdade técnica)
├── README.md         # Documentação principal
├── CONTRIBUTING.md   # Este arquivo
├── LICENSE           # Licença MIT
└── .gitignore        # Arquivos ignorados
```

Leia o [`AGENTS.md`](AGENTS.md) para entender o contrato do plugin, o fluxo de dados e as
armadilhas antes de contribuir.

## Diretrizes de Código

- **TypeScript strict mode** - Sempre tipado
- **SolidJS** - Componentes reativos com signals/memos
- **Funções puras** - Em `utils.ts` para testabilidade
- **Configuração declarativa** - Em `types.ts` com `DEFAULT_CONFIG`
- **Sem side effects** - No setup do plugin
- **Limpeza adequada** - `onCleanup` para listeners

## Testando

```bash
npm run typecheck    # tsc --noEmit
npm test             # testes unitários
npm run smoke        # abre o opencode num pty com config isolada e confere o HUD

# Testar no opencode manualmente
# 1. Registre o repositório em ~/.config/opencode/cli.json: { "plugins": ["/caminho/para/oc-hud"] }
# 2. Reinicie o opencode
# 3. Verifique a statusline no footer
```

## Revisão de PR

Todos os PRs passam por revisão. Verificamos:
- Tipos TypeScript corretos
- Funcionalidade testada manualmente
- Documentação atualizada se necessário
- Commits seguem conventional commits
- Sem breaking changes sem versão major

## Código de Conduta

- Seja respeitoso e inclusivo
- Foque no código, não na pessoa
- Aceite críticas construtivas
- Ajude iniciantes

## Dúvidas?

Abra uma issue com a tag `question` ou inicie uma [Discussion](https://github.com/isaahmdantas/oc-hud/discussions).