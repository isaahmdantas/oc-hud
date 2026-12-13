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
├── index.ts          # Plugin entry point + config schema
├── tui.tsx           # Integração TUI (slot no footer)
├── statusline.tsx    # Componente principal (SolidJS)
├── types.ts          # Tipos TypeScript + config padrão
├── utils.ts          # Funções utilitárias
├── jsx.d.ts          # Declarações JSX para @opentui/solid
├── tsconfig.json     # Config TypeScript
├── package.json      # Metadados e dependências
├── README.md         # Documentação principal
├── CONTRIBUTING.md   # Este arquivo
├── LICENSE           # Licença MIT
└── .gitignore        # Arquivos ignorados
```

## Diretrizes de Código

- **TypeScript strict mode** - Sempre tipado
- **SolidJS** - Componentes reativos com signals/memos
- **Funções puras** - Em `utils.ts` para testabilidade
- **Configuração declarativa** - Em `types.ts` com `DEFAULT_CONFIG`
- **Sem side effects** - No setup do plugin
- **Limpeza adequada** - `onCleanup` para listeners

## Testando

```bash
# Type check
npx tsc --noEmit

# Testar no opencode
# 1. Instale o plugin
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