import { Card, CardContent, CardTitle, CardHeader, CardDescription } 
    from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function BookCard({ book, emprestado, onEmprestar }) {
    const indisponivel = !book.available || emprestado;
    
    return (
        <Card className="flex flex-col border-green-200 bg-green-100 transition-all hover:-translate-y-1 hover:shadow-lg dark:border-green-800 dark:bg-green-900">
            <CardHeader>
                <div className=
                    "flex h-32 items-center justify-between rounded-md bg-green-100 dark:bg-green-800">
                    <span className="text-3xl font-bold text-green-500">
                        {book.title.charAt(0)}
                    </span>
                </div>
                <CardTitle className="mt-3">{book.title}</CardTitle>
                <CardDescription>{book.author}</CardDescription>
            </CardHeader>

            <CardContent className="mt-auto space-y-3">
                <div className="text-sm text-green-500">
                    <p>Gênero: {book.genre}</p>
                    <p>Páginas: {book.pages}</p>
                </div>

                <Button className="w-full bg-green-700 text-white hover:bg-green-800" onClick={() => onEmprestar(book)} disabled={indisponivel}>
                    {emprestado ? "Emprestado" : book.available ? "Emprestar" : "Indisponível"}
                </Button>
            </CardContent>
        </Card>
    );
}