import { useState } from "react";
import {books, genres} from "./data/books";
import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import BookGrid from "./components/BookGrid";
import LoanPanel from "./components/LoanPanel";
import ReservationForm from "./components/ReservationForm";
import ActivityPanel from "./components/ActivityPanel";
import { emit } from "./lib/EventBus";
import Footer from "./components/Footer";

export default function App() {
  const [generoAtivo, setGeneroAtivo] = useState("Todos");
  const [emprestimos, setEmprestimos] = useState([]);
  const livrosFiltrados = generoAtivo === "Todos" ? books : books.filter(
    (book) => book.genre === generoAtivo);
  const [temaEscuro, setTemaEscuro] = useState(false);
  
  function handleEmprestar(book) {
    const jaEmprestado = emprestimos.some((emprestimo) => emprestimo.id === book.id);
    if (!book.available || jaEmprestado) {
      return;
    }
    setEmprestimos((emprestimosAtuais) => [...emprestimosAtuais, book]);
    emit("activity", `Empréstimo realizado: ${book.title}`);
  }

  function handleDevolver(bookId) {
    const book = emprestimos.find((emprestimo) => emprestimo.id === bookId);
    if (!book) {
      return;
    }
    
    setEmprestimos((emprestimosAtuais) =>
      emprestimosAtuais.filter((book) => book.id !== bookId));
    emit("activity", `Livro devolvido: ${book.title}`);
  }

  function handleReservation(email) {
    emit("activity", `Reserva solicitada por: ${email}`);
  }

  return (
    <div className= {temaEscuro ? "dark" : "-"}>
      <div className=
       {"min-h-screen bg-green-200 text-green-950 dark:bg-green-800 dark:text-green-200"}>
        <Header 
          emprestimosCount={emprestimos.length} 
          temaEscuro={temaEscuro}
          onToggleTema={() => setTemaEscuro((atual) => !atual)} />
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
          <ReservationForm onReservation={handleReservation} />
          <ActivityPanel />
        </main>
        <Footer />
      </div>
    </div>
  );
}