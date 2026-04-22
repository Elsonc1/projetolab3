# ProjetoLab3 - CRUD Usuarios e Problemas

Sistema completo com:
- API REST em camadas (`routes -> controllers -> services -> repositories/ORM`)
- Banco SQLite persistente com Sequelize
- Frontend web para operar os dois CRUDs
- Suite de testes unitarios, integracao e automacao de interface
- Regra de negocio: `expressao` matematica informada e `respostaEsperada` calculada automaticamente

## Estrutura

```text
projetolab3/
  api/
    src/
      controllers/
      services/
      repositories/
      routes/
      db/
      middlewares/
      models/
    tests/
      unit/
      integration/
      ui/
  web/
    public/
  docs/postman/
```

## Setup

### API

```bash
cd api
npm install
npm start
```

API: `http://localhost:3000`

### Web

```bash
cd web
npm install
npm start
```

Web: `http://localhost:3001`

## Endpoints obrigatorios

### Usuarios
- `POST /usuarios`
- `GET /usuarios`
- `GET /usuarios/:id`
- `PUT /usuarios/:id`
- `DELETE /usuarios/:id`

### Problemas
- `POST /problemas`
- `GET /problemas`
- `GET /problemas/:id`
- `PUT /problemas/:id`
- `DELETE /problemas/:id`
- `POST /problemas/:id/tentar`

`respostaEsperada` nao deve ser enviada no create/update; a API calcula automaticamente a partir de `expressao`.

## Validacao

- Payloads validados com `zod`
- Erros padronizados por middleware central

## Testes

```bash
cd api
npm test
```

Inclui:
- Unitarios: servicos de usuarios e problemas
- Integracao: fluxo CRUD completo com supertest
- UI automatizada: fluxo de criar usuario, criar problema e tentar resposta

## Postman

- Collection: `docs/postman/projetolab3.collection.json`
- Environment: `docs/postman/projetolab3.environment.json`
