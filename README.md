# Sistema de Gerenciamento de Ativos de TI

Este projeto consiste em um sistema completo para gerenciamento de ativos de TI, permitindo o controle de equipamentos como monitores, CPUs e periféricos em um ambiente acadêmico ou corporativo.

---

## Objetivo

Desenvolver uma aplicação full stack com:

* Backend em Node.js
* Frontend em React
* Banco de dados relacional
* API RESTful completa

---

## Tecnologias Utilizadas

### Backend

* Node.js
* Express
* PostgreSQL
* Zod (validação de dados)

### Frontend

* React
* Axios
* Vite

---

## Estrutura do Projeto

```
projeto-ativos-ti/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── repositories/
│   │   ├── routes/
│   │   ├── middlewares/
│   │   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
```

---

## Funcionalidades

### Backend (API REST)

* CRUD completo de equipamentos
* Filtro por tipo e status
* Validação de dados
* Tratamento de erros
* Persistência com banco de dados

### Frontend

* Dashboard com listagem de equipamentos
* Cadastro de novos itens
* Edição de registros
* Exclusão de equipamentos
* Filtro por tipo e status
* Interface responsiva básica

---

## Modelo de Dados

| Campo          | Tipo    | Descrição                 |
| -------------- | ------- | ------------------------- |
| id             | Integer | Identificador único       |
| nome           | String  | Nome do equipamento       |
| tipo           | String  | Ex: Monitor, CPU, Teclado |
| data_aquisicao | Date    | Data de aquisição         |
| status         | String  | Ativo ou Manutenção       |

---

## Como Executar o Projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/seu-usuario/projeto-ativos-ti.git
```

---

### 2. Backend

```bash
cd backend
npm install
```

#### Configurar banco PostgreSQL

Crie um banco e tabela:

```sql
CREATE TABLE equipamentos (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(100),
  tipo VARCHAR(50),
  data_aquisicao DATE,
  status VARCHAR(20)
);
```

Configure o arquivo de conexão com o banco (ex: `db.js`).

---

### Rodar backend

```bash
npm run dev
```

Servidor rodando em:

```
http://localhost:3000
```

---

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Acesse:

```
http://localhost:5173
```

---

## Endpoints da API

| Método | Rota                 | Descrição    |
| ------ | -------------------- | ------------ |
| GET    | /equipamentos        | Listar todos |
| POST   | /equipamentos        | Criar novo   |
| PUT    | /equipamentos/:id    | Atualizar    |
| DELETE | /equipamentos/:id    | Remover      |
| GET    | /equipamentos/filtro | Filtrar      |

Exemplo de filtro:

```
/equipamentos/filtro?tipo=Monitor&status=Ativo
```

---

## Validações

* Campos obrigatórios (nome, tipo, status)
* Status limitado a: `Ativo` ou `Manutenção`
* Tratamento de erros centralizado

---

## Diferenciais Implementados

* Arquitetura em camadas (Controller, Service, Repository)
* Código organizado e modular
* Integração completa frontend + backend
* Uso de boas práticas REST
* Interface funcional e intuitiva

---

## Autor

Desenvolvido como desafio técnico para vaga de desenvolvimento.

---

## Observações

Este projeto foi desenvolvido com foco em boas práticas de desenvolvimento, organização de código e clareza na implementação.

---
