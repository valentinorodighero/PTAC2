export default function Footer() {
    return (
        <footer className="mt-8 border-t border-green-200 bg-green-100 px-4 py-6 dark:bg-green-900 dark:border-green-800">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
                <p className="text-sm text-green-800 dark:text-green-200">Biblioteca Digital</p>    
                <p className="text-xs text-green-600 dark:text-green-300">Projeto desenvolvido para fins acadêmicos.</p>
            </div>
        </footer>
    );
}