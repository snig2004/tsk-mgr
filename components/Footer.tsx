export default function Footer() {
    return (
        <footer className="p-8 flex flex-col items-center gap-4">
            <button className="flex items-center gap-2 px-6 py-3 rounded-full text-gray-500 hover:text-primary dark:text-gray-400 dark:hover:text-primary transition-colors text-sm font-bold uppercase tracking-widest">
                <span className="material-symbols-outlined text-xl">logout</span>
                Logout
            </button>
            <div className="h-6 w-32 bg-gray-100 dark:bg-gray-800 rounded-full opacity-20"></div>
        </footer>
    );
}
