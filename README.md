# 🛒 IF Market - Front-end

Esse é o repositório da parte front‑end do projeto acadêmico da disciplina DAC (Desenvolvimento de Aplicações Corporativas), responsável pela interface gráfica e interação do usuário com o sistema.
O front foi construído em React, consumindo os serviços REST do back‑end e garantindo uma experiência fluida e responsiva para alunos, professores e administradores.
---


Sobre o IF Market 🛒

- É um marketplace acadêmico para compra e venda de itens entre alunos e professores.
- Possui gerenciamento de usuários, itens, categorias, fotos, notificações e propostas.
- Implementa fluxo de autenticação com JWT e redefinição de senha via email.

---

## 🚀 Tecnologias Utilizadas

- **React 18**
- **Vite** (ambiente de desenvolvimento rápido)
- **React Router DOM** (gerenciamento de rotas)
- **Axios** (consumo de API REST)
- **Context API** (controle de autenticação e estado global)
- **React Toastify** (notificações)
- **JavaScript**
- **CSS / TailwindCSS**

---

## 📂 Estrutura do Projeto
```
src
  ├── app
  ├── assets
  ├── components
  |     ├── common
  |     ├── layout
  |     └── product
  ├── context
  ├── pages
  │     ├── announce
  │     ├── auth
  |     └── user
  ├── routes
  ├── services
  ├── styles
  └── main.jsx
```

---

## ⚙️ Configuração e Execução

### Pré-requisitos
- **Node.js 18+**
- **npm 9**

### Clonar o repositório
```bash
git clone https://github.com/devcaioalves/projeto_dac_front_IFMarket.git
cd projeto_dac_front_IFMarket
```

---
## Instalar dependências
```bash
npm install
```
---

---
## Rodar a aplicação
```bash
npm run dev
```
---

## 📌 Funcionalidades Principais

- **Login e Logout com JWT**
- **Proteção de rotas privadas com React Router**
- **Gerenciamento de usuários, itens e categorias**
- **Upload e exibição de fotos**
- **Notificações e propostas**
- **Feedback ao usuário via toast notifications**


---
## 📡 Integração com o Back-end

O front consome os endpoints expostos pelo back‑end em http://localhost:8080.
Exemplo de chamada com Axios:



## 🔐 Autenticação

Após o login, o front recebe um objeto com os dados do usuário e o token JWT.
Esse token é armazenado no localStorage e enviado automaticamente em todas as requisições privadas via interceptador Axios:

---

## ✍️ Autores
> por Caio da Silva Alves & Livia Gonçalves de Freitas.

