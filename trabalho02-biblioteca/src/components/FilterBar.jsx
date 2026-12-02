import { Button } from "@/components/ui/button";

export default function FilterBar({ genres, generoAtivo, onGenreChange }) {
    return (
        <nav className="flex flex-wrap gap-2">
            {genres.map((genre) => (
                <Button
                    key={genre}
                    onClick={() => onGenreChange(genre)}
                    variant={generoAtivo === genre ? "default" : "outline"}
                    className={generoAtivo === genre ? "bg-green-700 text-white hover:bg-green-800" : "border-green-300 text-green-800 hover:bg-green-100 dark:border-green-700 dark:hover:bg-green-900 dark:text-green-100"}
                    aria-pressed={generoAtivo === genre}>
                    {genre}
                </Button>
            ))}
        </nav>
    );
}