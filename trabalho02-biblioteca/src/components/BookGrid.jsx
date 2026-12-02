import BookCard from "./BookCard";

export default function BookGrid({ books, emprestimos, onEmprestar }) {
    return (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {books.map((book) => (
                <BookCard
                    key={book.id}
                    book={book}
                    emprestado={emprestimos.some(
                        (emprestimo) => emprestimo.id === book.id)}
                    onEmprestar={onEmprestar}
                />
            ))}
        </section>
    );
}