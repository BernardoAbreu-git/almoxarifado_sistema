# Sistema de Controle de Almoxarifado

Exercício do curso técnico em Desenvolvimento de Sistemas. A proposta era criar uma API para controlar o estoque de materiais de limpeza de uma empresa fictícia, que até então fazia esse controle em planilhas.

É um projeto de estudo e não está completo.

## O que foi feito

- Modelagem do banco de dados, com produtos, entradas e saídas
- Código para cadastrar, listar, buscar, atualizar e excluir produtos

## O que ficou de fora

- O registro de entradas e saídas do estoque foi só modelado, não programado.
- O servidor não inicia na versão atual: o `src/app.js` importa `./routes/systemRoutes`, mas o arquivo de rotas se chama `productRoutes.js`.

## Modelagem

Um produto pode ter várias entradas e várias saídas.

![Diagrama do banco de dados](DER.png)

## Rotas de produtos

| Método | Rota | O que faz |
| --- | --- | --- |
| GET | `/products` | Lista os produtos |
| GET | `/products/:id` | Busca um produto |
| POST | `/products` | Cadastra um produto |
| PUT | `/products/:id` | Atualiza um produto |
| DELETE | `/products/:id` | Exclui um produto |

Cada produto tem `nome`, `categoria`, `quantidade` e `valor_unitario`.

## Tecnologias

Node.js, Express, Sequelize e MySQL.

## Estrutura

```
server.js          inicia o servidor
src/
  app.js           configuração do Express
  controllers/     operações de produto
  database/        conexão com o banco
  models/          modelo de produto
  routes/          rotas da API
```
