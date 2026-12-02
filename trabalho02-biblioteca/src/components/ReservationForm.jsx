import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ReservationForm({ onReservation }) {
    const [email, setEmail] = useState("");
    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState("");

    function handleSubmit(event) {
        event.preventDefault();
        
        const emailLimpo = email.trim();
        const posicaoArroba = emailLimpo.indexOf("@");

        if (!emailLimpo) {
            setErro("Digite seu email para continuar.");
            setSucesso("");
            return;
        }

        if (posicaoArroba === -1 || emailLimpo.indexOf(".", posicaoArroba) === -1) {
            setErro("Digite um email válido.");
            setSucesso("");
            return;
        }

        setErro("");
        setSucesso(`Reserva solicitada com sucesso para ${emailLimpo}.`);
        onReservation(emailLimpo);
        setEmail("");
    }

    return (
        <Card className="border-green-200 bg-green-100 dark:border-green-800 dark:bg-green-900">
            <CardHeader>
                <CardTitle>Reservar um Livro</CardTitle>
            </CardHeader>

            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        type="email"
                        placeholder="Digite seu email"
                        value={email}
                        className="w-full border-green-300 focus-visible:ring-green-500 dark:border-green-700"
                        onChange={(e) => setEmail(e.target.value)}/>

                    {erro && <p className="text-sm text-red-600">{erro}</p>}
                    {sucesso && <p className="text-sm text-green-600">{sucesso}</p>}
                    
                    <Button type="submit" className="bg-green-700 text-white hover:bg-green-800">
                        Reservar
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}