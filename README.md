# Nest Hexagonal App

App Node.js + TypeScript usando NestJS com arquitetura hexagonal (DDD / SOLID).
Roda com Fastify, documentação Swagger habilitada apenas em ambiente DEV e preparada para Docker / Docker Compose.

## Requisitos
- Node >= 20
- npm
- Docker & Docker Compose (para execução em container)

## Principais implementações
- NestJS com Fastify (`@nestjs/platform-fastify`)
- Swagger só em `ENV=DEV`
- Build TypeScript para `dist/`
- Multi-stage Dockerfile (builder + runner)
- ESLint + Prettier (configuração recomendada)
- Scripts para lint e lint:fix
- Uso opcional de `dotenv` para carregamento de `.env` em desenvolvimento

## Configuração inicial (local)
1. Instale dependências (zsh):
   ```
   npm install --legacy-peer-deps
   ```
   - Se houver conflitos de peer-deps, use `--legacy-peer-deps` localmente para gerar um `package-lock.json` consistente.
2. Gere/atualize lockfile e commit (recomendado):
   ```
   rm -rf node_modules package-lock.json
   npm install --legacy-peer-deps
   git add package-lock.json
   git commit -m "chore: lockfile com dependências para build"
   ```

Obs.: preferível ter um lockfile com devDependencies para builds determinísticos.

## Scripts recomendados (package.json)
Adicione/veja estes scripts no `package.json`:
- "build": "npx nest build"
- "start": "nest start"
- "start:prod": "node dist/main.js"
- "lint": "eslint 'src/**/*.ts'"
- "lint:fix": "eslint 'src/**/*.ts' --fix"
- "test": "jest"

Exemplo rápido (adicionar se não existir):
```json
{
  "scripts": {
    "build": "npx nest build",
    "start": "nest start",
    "start:prod": "node dist/main.js",
    "lint": "eslint 'src/**/*.ts'",
    "lint:fix": "eslint 'src/**/*.ts' --fix",
    "test": "jest"
  }
}
```

## Execução local (desenvolvimento)
- Rodar em modo dev (com hot-reload) — caso adicione script:
  ```
  npm run start:dev
  ```
- Buildar:
  ```
  npm run build
  ```
- Executar build em produção local:
  ```
  npm run start:prod
  ```

## Swagger (apenas em DEV)
No `src/main.ts` o Swagger só é criado quando `process.env.ENV === 'DEV'`.
Para ativar em Docker Compose, defina a variável no `.env`:
```
ENV=DEV
```
Ou no `docker-compose.yml`:
```yaml
environment:
  - ENV=DEV
```
Nota: em produção prefira usar variáveis de ambiente do próprio container/infra e não `dotenv`.

## Docker
Build e run com Docker Compose:
```
docker-compose build --no-cache
docker-compose up
```
- O Dockerfile usa multi-stage: etapa `builder` gera `dist/` e prune nos devDependencies; `runner` copia `dist/` + node_modules pruned.
- Se receber erros de resolução de dependências no build, gere o `package-lock.json` localmente e commit antes de rodar o build Docker.

## Executando via Docker Compose (produção)
O compose já expõe a porta mapeada (por padrão `3300:3000` no projeto). Para rodar:
```
ENV=DEV docker-compose up --build   # habilita Swagger
docker-compose up --build           # sem Swagger
```

## ESLint & Prettier
- Arquivo de configuração recomendado: `.eslintrc.json` (na raiz).
- Exemplos de comandos:
  ```
  npm run lint
  npm run lint:fix
  ```
- Para aplicar correções automáticas no VS Code ao salvar, adicione no `settings.json`:
  ```json
  {
    "files.autoSave": "afterDelay",
    "files.autoSaveDelay": 1000,
    "editor.codeActionsOnSave": { "source.fixAll.eslint": true }
  }
  ```

## Testes
- Rodar testes unitários:
  ```
  npm run test
  ```

## Dicas de troubleshooting
- Erro `Cannot find module 'dotenv/config'`: instale `dotenv` como dependência (`npm install 'dotenv@^16'`) ou remova `import 'dotenv/config'` e injete variáveis via ambiente.
- Erro sobre `@fastify/static`: remova chamadas a `useStaticAssets` se não servir arquivos estáticos, ou instale `@fastify/static`.
- Se o Docker falhar em resolver peer-deps, garanta lockfile válido localmente (`npm install --legacy-peer-deps`) e commit no repo antes de buildar.

## Estrutura relevante
- src/main.ts — bootstrap com Fastify e ativação condicional do Swagger
- src/health/* — controller, service, usecase, DTO/entidade
- Dockerfile, docker-compose.yml — build e deploy em container
- .eslintrc.json, .eslintignore — lint

Contribuições bem-vindas. Para ajustes automáticos nos arquivos (package.json, Dockerfile ou configs), diga qual arquivo quer que
