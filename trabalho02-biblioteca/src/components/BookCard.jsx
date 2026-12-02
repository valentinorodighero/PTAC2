import { Card, CardContent, CardTitle, CardHeader, CardDescription } 
    from "@/components/ui/card";
import { Button } from "@/components/ui/Button";

export default function BookCard({ book, emprestado, onEmprestar }) {
    const indisponivel = !book.available || emprestado;
    
    return (
        <Card className="flex flex-col">
            <CardHeader>
                <div className=
                    "flex h-32 items-center justify-between rounded-md bg-gray-100 dark:bg-gray-800">
                    <span className="text-3xl font-bold text-gray-500">
                        {book.title.charAt(0)}
                    </span>
                </div>
                <CardTitle className="mt-3">{book.title}</CardTitle>
                <CardDescription>{book.author}</CardDescription>
            </CardHeader>

            <CardContent className="mt-auto space-y-3">
                <div className="text-sm text-gray-500">
                    <p>Gênero: {book.genre}</p>
                    <p>Páginas: {book.pages}</p>
                </div>

                <Button className="w-full" onClick={() => onEmprestar(book)} disabled={indisponivel}>
                    {emprestado ? "Emprestado" : book.available ? "Emprestar" : "Indisponível"}
                </Button>
            </CardContent>
        </Card>
    );
}