import { Button } from "@/components/ui/button";

export default function Header({emprestimosCount = 0, temaEscuro, onToggleTema}) {
    return (
        <header className="flex items-center justify-between border-b border-green-200 bg-green-100 p-4 dark:border-green-800 dark:bg-green-900">
            <div>
                <h1 className="text-2xl font-bold">Biblioteca Digital</h1>    
                <p className="hidden text-sm text-green-600 sm:block">
                    Explore nosso catálogo de livros
                </p>
            </div>
            <span className="text-sm font-semibold">
                {`Empréstimos (${emprestimosCount})`}
            </span>

            <Button variant="outline" onClick={onToggleTema}>
                {temaEscuro ? "Tema Claro" : "Tema Escuro"}
            </Button>
        </header>
    );
}