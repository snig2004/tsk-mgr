export default function Header() {
    return (
        <header className="flex items-center px-6 pt-10 pb-6 justify-between">
            <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-3xl">
                    check_circle
                </span>
                <h1 className="text-[#111418] dark:text-white text-3xl font-bold leading-tight tracking-tight">
                    Your Tasks:
                </h1>
            </div>
        </header>
    );
}
