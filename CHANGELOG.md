# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/).

## [v2] - Não lançado (parcial)

Parte independente do plano v2 do Teo. A parte que depende de conferir o
contrato real do backend (Swagger do `daily-planner-api`) fica para quando o
Caio terminar a v2 da API.

### Added

- Alternativa de teclado para `SwipeToDelete`: o botão "Deletar" agora fica
  visível (via `:focus-within`) e ativável sem precisar do gesto de swipe.
- Logout automático centralizado em `shared/api/client.js`: qualquer resposta
  401 de qualquer chamada à API limpa o token e redireciona para o login,
  em vez de depender de cada chamador tratar isso individualmente.
- `aria-label` nos checkboxes de conclusão de tarefa/hábito em `TarefaCard`
  (antes eram inputs sem nome acessível).

### Changed

- `--accent` (tema claro e escuro) escurecido de `#6366f1` para `#4f46e5`
  (indigo-600): o tom antigo dava ~4.47:1 de contraste com texto branco,
  abaixo do mínimo AA (4.5:1) para texto normal.
- `--danger` no tema claro escurecido de `#ef4444` para `#b91c1c`: o tom
  antigo dava ~3.5:1 em texto sobre fundo claro, também abaixo do AA.
- Removido `<label></label>` vazio em `TarefaForm` (espaçador de layout sem
  função, só ruído para leitor de tela).

### Fixed

- Nenhum tratamento de erro quebrado a corrigir nesta rodada — os formulários
  já usavam labels reais (envolvendo o input) e nenhum CSS removia o
  `outline` de foco. O gap real estava no 401 silencioso e no swipe sem
  alternativa de teclado.

### Known gaps (para a próxima rodada ou quando notado)

- Nome clicável de tarefa/categoria (`<h3>`/`<span>` com `onClick`) ainda não
  é alcançável por teclado — precisa de `tabIndex`/`onKeyDown` ou virar
  `<button>`.
- Conferir contrato real da API (Swagger) campo a campo.
