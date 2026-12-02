# MiniProj2

Tarefa 3.2 de Programação Web Avançada: o Animalec do livro a correr em local, com duas entidades novas (sponsors e experts) a funcionar de ponta a ponta. O professor aceita o Vue 2 do livro, por isso mantive-o.

## O que mudei no projeto do livro

- Apontei o back-end e o front-end para o MongoDB e a API locais.
- Corrigi o token do login: era gravado no `localStorage` com um nome e lido com outro, e a sessão perdia-se ao recarregar a página.

## Sponsors e experts: decisões

- **Coleções próprias** (`animalec_sponsors`, `animalec_experts`). A base partilhada já tinha coleções com estes nomes, criadas por outros alunos com campos diferentes.
- **Campos** vindos do que desenhei na Tarefa 3.1b. O logótipo é um URL em texto, porque o livro não tem upload de ficheiros.
- **Estrutura** igual à dos animais do livro: modelo, mensagens, controlador e rotas, uma entidade de cada vez.
- **Respostas**: copio as mensagens de cada pedido em vez de alterar um objeto partilhado, e a listagem não passa os parâmetros do pedido diretamente à base de dados.

## API de sponsors

Todas as rotas exigem o token no header `Authorization`.

| Método | Rota | O que faz |
|---|---|---|
| GET | /sponsors | Lista os sponsors |
| GET | /sponsors/:id | Devolve um sponsor |
| POST | /sponsors | Cria um sponsor |
| DELETE | /sponsors/:id | Apaga um sponsor |
| PUT | /sponsors/activate/:id | Ativa |
| PUT | /sponsors/deactivate/:id | Desativa |