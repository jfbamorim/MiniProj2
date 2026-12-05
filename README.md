# MiniProj2

Tarefa 3.2 de Programação Web Avançada: o Animalec do livro a correr em local, com duas entidades novas (sponsors e experts) a funcionar de ponta a ponta. O professor aceita o Vue 2 do livro, por isso mantive-o.

## O que mudei no projeto do livro

- Apontei o back-end e o front-end para o MongoDB e a API locais.
- Corrigi o token do login: era gravado no `localStorage` com um nome e lido com outro, e a sessão perdia-se ao recarregar a página.

## Sponsors e experts: decisões

- **Coleções próprias** (`animalec_sponsors`, `animalec_experts`). A base partilhada já tinha coleções com estes nomes, criadas por outros alunos com campos diferentes.
- **Campos** vindos do que desenhei na Tarefa 3.1b. O logótipo/foto é um URL em texto, porque o livro não tem upload de ficheiros.
- **Estrutura** igual à dos animais do livro: modelo, mensagens, controlador e rotas, uma entidade de cada vez.
- **Acesso restrito a administradores**: todas as rotas de sponsors e experts exigem token válido (`checkAuth`) e perfil de administrador (`checkAdmin`), um middleware novo que criei só com esse propósito.
- **PUT vs PATCH**: o PUT substitui o registo todo (exige todos os campos obrigatórios); o PATCH só muda os campos que vierem no pedido. Os dois usam `findById` + `save()`, nunca `$set` direto sobre o `req.body`.
- **`_id` e `active` nunca vêm do corpo do pedido** — `active` só muda via `/activate/:id` e `/deactivate/:id`.
- **Respostas**: copio as mensagens de cada pedido em vez de alterar um objeto partilhado, e a listagem não passa os parâmetros do pedido diretamente à base de dados.
- **Animais associados**: ao criar ou atualizar um sponsor/expert, confirmo que cada id em `animals` corresponde mesmo a um animal existente antes de gravar — sem isso, dava para guardar referências para animais inexistentes.
- **`activate`/`deactivate` sem botão na interface**: segui o mesmo padrão que o livro já usa em `animals` e `users` — o campo `active` e as rotas existem e funcionam, mas não há botão na listagem para isso, nem no livro nem aqui.

## API de sponsors

Todas as rotas exigem o token no header `Authorization` e perfil de administrador.

| Método | Rota | O que faz |
|---|---|---|
| GET | /sponsors | Lista os sponsors |
| GET | /sponsors/:id | Devolve um sponsor |
| POST | /sponsors | Cria um sponsor |
| PUT | /sponsors/:id | Atualiza o sponsor todo |
| PATCH | /sponsors/:id | Atualiza só os campos enviados |
| DELETE | /sponsors/:id | Apaga um sponsor |
| PUT | /sponsors/activate/:id | Ativa |
| PUT | /sponsors/deactivate/:id | Desativa |

## API de experts

Mesma estrutura e mesmas regras de acesso dos sponsors.

| Método | Rota | O que faz |
|---|---|---|
| GET | /experts | Lista os experts |
| GET | /experts/:id | Devolve um expert |
| POST | /experts | Cria um expert |
| PUT | /experts/:id | Atualiza o expert todo |
| PATCH | /experts/:id | Atualiza só os campos enviados |
| DELETE | /experts/:id | Apaga um expert |
| PUT | /experts/activate/:id | Ativa |
| PUT | /experts/deactivate/:id | Desativa |

## Limitações conhecidas

- **Gestão de utilizadores do livro (fora do âmbito desta tarefa)**: o registo público (`POST /users`) grava o `type` tal como vem no pedido, e a atualização (`PUT /users/:id`) faz `$set` com o corpo inteiro, só exigindo sessão válida. Confirmei com um teste manual que qualquer utilizador autenticado consegue mudar o próprio `type` para `admin` e passa a aceder às rotas protegidas por `checkAdmin`, incluindo as dos sponsors e experts. O `checkAdmin` em si está bem implementado; a falha está numa rota antiga do livro que ficou aberta. Decisão: manter o `checkAdmin` nas duas entidades novas (é o desenho certo) e deixar a correção da gestão de utilizadores para o projeto final, onde a autorização é pensada para a API toda.

## Erros que encontrei e corrigi

Ao testar manualmente cada funcionalidade (Postman e browser) e a rever o código, encontrei (e corrigi só no código que é meu, sponsors e experts, sem mexer no resto do livro):

- **`throw error` dentro de callbacks assíncronos**: um `throw` ali dentro não é apanhado pelo Express e podia derrubar o processo Node inteiro por uma simples falha pontual na base de dados. Troquei por uma resposta 500 normal.
- **XSS na listagem de sponsors**: o popup de detalhes (botão VER) construía HTML por interpolação direta de `website`, `description` e nomes de animais, sem qualquer escape, e passava isso a um `innerHTML`. Um campo malicioso (ex. `<img src=x onerror=...>`) corria como código real. Corrigi com uma função de escape simples.
- **Mutação direta do estado do Vuex**: a lista guardava a mesma referência do array do estado (`this.sponsors = this.getSponsors`) e depois ordenava-a localmente (`.sort()`), o que mutava o estado do Vuex por fora de uma mutation. Passou a copiar o array (`[...this.getSponsors]`).
- **Referências penduradas para animais**: era possível associar a um sponsor/expert um id de animal bem formado mas inexistente, porque só se validava o formato (`isMongoId`), não a existência. Passei a confirmar a existência de cada animal antes de gravar.
- **Código HTTP errado nos erros de validação (406 → 400)**: o livro devolve `406 Not Acceptable` sempre que o `express-validator` encontra erros, nos controladores de todas as entidades, incluindo os que copiámos para sponsors e experts. O `406` é especificamente para negociação de conteúdo (o cliente pede um formato no cabeçalho `Accept` que o servidor não consegue dar), não para dados inválidos no corpo do pedido. Troquei para `400 Bad Request` nos nossos dois controladores (`sponsor.controller.js`, `expert.controller.js`); os controladores originais do livro mantêm o `406`, por ser um erro pré-existente fora do âmbito desta entrega.
- Acrescentei um botão de LOGOUT na navbar visível para contas admin — o livro só o mostra a contas `user` (via `/profile`), e a conta admin ficava sem forma de terminar sessão pela interface.