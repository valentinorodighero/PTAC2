import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { subscribe } from "@/lib/EventBus";

export default function ActivityPanel() {
    const [activities, setActivities] = useState([]);

    useEffect(() => {
        const unsubscribe = subscribe("activity", (activity) => {
            setActivities((currentActivities) => 
                [activity, ...currentActivities].slice(0, 5));
        });

        return unsubscribe;
    }, []);

    return (
        <Card className="border-green-200 bg-green-100 dark:border-green-800 dark:bg-green-900">
            <CardHeader>
                <CardTitle>Histórico de Atividades</CardTitle>
            </CardHeader>

            <CardContent>
                {activities.length === 0 ? (
                    <p className="text-sm text-gray-500">Nenhuma atividade registrada.</p>
                ) : (
                    <ul className="space-y-3">
                        {activities.map((activity, index) => (
                            <li key={index} className="border-b pb-2 text-sm">
                                {activity}
                            </li>
                        ))}
                    </ul>
                )}
            </CardContent>
        </Card>
    );
}