export default function Modal({
    open,
    onClose,
    title,
    children
}) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/50">
            <section
                role="dialog"
                aria-modal="true"
                aria-label={title}
                className="bg-white rounded-xl p-6 w-full max-w-lg"
            >
                <header className="flex justify-between mb-4">
                    <h2 className="font-bold text-xl">
                        {title}
                    </h2>

                    <button
                        onClick={onClose}
                        aria-label="Close"
                    >
                        ×
                    </button>
                </header>

                {children}
            </section>
        </div>
    );
}