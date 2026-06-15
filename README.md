````markdown
# Sistema de Controle de Almoxarifado

## 📋 Descrição

Este projeto consiste em uma API para controle de almoxarifado de materiais de limpeza de uma empresa de médio porte do setor industrial.

Atualmente, o controle é realizado por meio de planilhas, o que dificulta a manutenção da integridade e consistência das informações. Como primeira etapa da informatização do processo, foi desenvolvido um sistema responsável pelo gerenciamento dos produtos e pelo registro das movimentações de entrada e saída do estoque.

## 🎯 Objetivo

Garantir maior organização, confiabilidade e rastreabilidade no controle dos materiais de limpeza utilizados diariamente pela empresa.

## ⚙️ Funcionalidades

- Cadastro de produtos;
- Consulta de produtos cadastrados;
- Atualização de informações dos produtos;
- Exclusão de produtos;
- Registro de entradas no estoque;
- Registro de saídas no estoque;
- Controle da quantidade disponível dos materiais;
- Histórico de movimentações.

## 🏗 Estrutura dos Dados

### Produto

- Nome;
- Categoria;
- Quantidade em estoque;
- Valor unitário.

### Entrada

- Data de entrada;
- Produto relacionado;
- Quantidade recebida.

### Saída

- Data de saída;
- Produto relacionado;
- Quantidade retirada.

## 🛠 Tecnologias Utilizadas

- Node.js
- Express.js
- Sequelize
- SQLite (ou MySQL)
- JavaScript

## 📂 Estrutura do Projeto

```text
src
│
├── controllers
├── models
├── routes
├── database
├── app.js
└── server.js
````

## 🚀 Como Executar

### Instalar as dependências

```bash
npm install
```

### Iniciar o servidor

```bash
npm start
```

ou

```bash
node server.js
```

## 📌 Endpoints

### Produtos

| Método | Endpoint      | Descrição             |
| ------ | ------------- | --------------------- |
| GET    | /products     | Listar produtos       |
| GET    | /products/:id | Buscar produto por ID |
| POST   | /products     | Cadastrar produto     |
| PUT    | /products/:id | Atualizar produto     |
| DELETE | /products/:id | Remover produto       |

### Entradas

| Método | Endpoint | Descrição         |
| ------ | -------- | ----------------- |
| GET    | /entries | Listar entradas   |
| POST   | /entries | Registrar entrada |

### Saídas

| Método | Endpoint | Descrição       |
| ------ | -------- | --------------- |
| GET    | /outputs | Listar saídas   |
| POST   | /outputs | Registrar saída |

## 🗃 Modelo Entidade-Relacionamento

O sistema é composto por três entidades principais:

### Produto

* id_produto (PK)
* nome
* categoria
* quantidade
* valor_unitario

### Entrada

* id_entrada (PK)
* data_entrada
* quantidade_entrada
* id_produto (FK)

### Saída

* id_saida (PK)
* data_saida
* quantidade_saida
* id_produto (FK)

Relacionamentos:

* Um produto pode possuir várias entradas.
* Um produto pode possuir várias saídas.

## 👨‍💻 Desenvolvedor

Projeto desenvolvido como parte da primeira etapa de implantação de um sistema informatizado de controle de almoxarifado para uma empresa do setor industrial, visando assegurar a integridade e a consistência das informações.

```
```
