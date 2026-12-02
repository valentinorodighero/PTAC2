import { Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function LoanPanel({ emprestimos, onDevolver }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Meus empréstimos</CardTitle>
            </CardHeader>

            <CardContent>
                {emprestimos.length === 0 ? (
                    <p className="text-sm text-gray-500">
                        Você ainda não possui livros emprestados.
                    </p>
                ) : (
                    <ul className="space-y-3">
                        {emprestimos.map((book) => (
                            <li key={book.id}
                                className="flex flex-col justify-between gap-2 border-b pb-3 sm:flex-row sm:items-center">
                                <div>
                                    <p className="font-medium">{book.title}</p>
                                    <p className="text-sm text-gray-500">{book.author}</p>
                                </div>
                                <Button
                                    variant="outline"
                                    onClick={() => onDevolver(book.id)}>
                                    Devolver
                                </Button>
                            </li>
                        ))}
                    </ul>
                )}
            </CardContent>
        </Card>
    );
}