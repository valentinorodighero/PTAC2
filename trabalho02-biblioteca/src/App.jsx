import { useState } from "react";
import {books, genres} from "./data/books";
import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import BookGrid from "./components/BookGrid";
import LoanPanel from "./components/LoanPanel";

export default function App() {
  const [generoAtivo, setGeneroAtivo] = useState("Todos");
  const [emprestimos, setEmprestimos] = useState([]);
  const livrosFiltrados = generoAtivo === "Todos" ? books : books.filter(
    (book) => book.genre === generoAtivo);
  
  function handleEmprestar(book) {
    const jaEmprestado = emprestimos.some((emprestimo) => emprestimo.id === book.id);
    if (!book.available || jaEmprestado) {
      return;
    }
    setEmprestimos((emprestimosAtuais) => [...emprestimosAtuais, book]);
  }

  function handleDevolver(bookId) {
    setEmprestimos((emprestimosAtuais) =>
      emprestimosAtuais.filter((book) => book.id !== bookId));
  }

  return (
    <div className=
      "min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-white">
      <Header emprestimosCount={emprestimos.length} />
      <main className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6">
        <FilterBar
          genres={genres}
          generoAtivo={generoAtivo}
          onGenreChange={setGeneroAtivo} />
        <BookGrid
          books={livrosFiltrados}
          emprestimos={emprestimos}
          onEmprestar={handleEmprestar}/>
        <LoanPanel
          emprestimos={emprestimos}
          onDevolver={handleDevolver} />
      </main>
    </div>
  );
}