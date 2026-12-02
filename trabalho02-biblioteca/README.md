# Biblioteca Digital

Aplicação web desenvolvida com React para simular o funcionamento de uma biblioteca digital, permitindo consultar livros, filtrar por gênero, realizar empréstimos, solicitar reservas e acompanhar atividades.

## Tecnologias utilizadas

- React 18
- Vite
- JavaScript
- Tailwind CSS v4
- shadcn/ui
- Git e GitHub

## Funcionalidades

- **Catálogo:** exibição de livros com informações sobre título, autor, gênero e quantidade de páginas.
- **Filtros:** seleção de livros por gênero.
- **Empréstimos:** realização e devolução de livros, com contador atualizado.
- **Reservas:** formulário com validação de e-mail e confirmação.
- **Temas:** alternância entre modo claro e escuro.
- **Consulta assíncrona:** simulação de consulta de disponibilidade dos livros.
- **Histórico:** registro das últimas cinco atividades realizadas.

## Estrutura do projeto

```text
src/
├── components/
│   ├── ui/
│   ├── ActivityPanel.jsx
│   ├── BookCard.jsx
│   ├── BookGrid.jsx
│   ├── FilterBar.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── LoanPanel.jsx
│   └── ReservationForm.jsx
├── data/
│   └── books.js
├── lib/
│   ├── eventBus.js
│   └── utils.js
├── App.jsx
├── index.css
└── main.jsx
```

## Como executar o projeto

É necessário ter Node.js e npm instalados.

1. Clone o repositório:

git clone URL_DO_REPOSITORIO

2. Entre na pasta:

cd trabalho02-biblioteca

3. Instale as dependências:

npm install

4. Inicie o servidor:

npm run dev

5. Para verificar a compilação:

npm run build

## Organização e decisões técnicas

- Os componentes foram separados para facilitar a organização e manutenção do código.
- Os dados dos livros e gêneros ficam em um módulo independente.
- O estado dos filtros e empréstimos é controlado pelo componente principal (`App.jsx`) e compartilhado por meio de props.
- As atualizações de estado utilizam operações imutáveis.
- O formulário de reserva utiliza estado controlado e validação de e-mail.
- O layout utiliza abordagem mobile-first e classes responsivas do Tailwind CSS.

## Programação assíncrona (RF7)

A consulta de disponibilidade utiliza `Promise`, `then()` e `setTimeout()` para simular uma operação assíncrona.

A ordem de execução é:

1. **Call Stack:** executa primeiro o código síncrono.
2. **Microtask:** as funções registradas em `Promise.then()` são executadas após a conclusão do código síncrono e antes das macrotasks.
3. **Macrotask:** o callback de `setTimeout()` é executado posteriormente, quando seu temporizador termina e a Call Stack está disponível.

No projeto, o `setTimeout()` aguarda 1,5 segundo e resolve a Promise. Em seguida, o `then()` recebe o resultado e atualiza a interface.

## Observer Pattern (RF8)

O projeto utiliza um Event Bus para permitir a comunicação entre componentes sem a necessidade de passar funções e informações diretamente entre eles.

O módulo `eventBus.js` disponibiliza:

- `subscribe()`: registra um componente para receber eventos.
- `emit()`: publica um evento e notifica os inscritos.
- Função de cancelamento: encerra a inscrição quando o componente é desmontado.

### Diagrama de funcionamento

┌──────────────────────┐
│   Ações da biblioteca│
│                      │
│ Empréstimo, devolução│
│ e solicitação reserva│
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│       eventBus       │
│                      │
│ subscribe() / emit() │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│     ActivityPanel    │
│                      │
│ Recebe e exibe os    │
│ últimos 5 eventos    │
└──────────────────────┘

## Considerações finais

O projeto reúne conceitos de componentização, gerenciamento de estado, programação assíncrona, comunicação entre componentes e desenvolvimento de interfaces responsivas, aplicados à simulação de uma biblioteca digital.