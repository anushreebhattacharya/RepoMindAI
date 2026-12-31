import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { createPortal } from "react-dom";

export default function Modal({
    open,
    onClose,
    title,
    children
}) {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog) return;

        if (open && !dialog.open) {
            dialog.showModal();
        } else if (!open && dialog.open) {
            dialog.close();
        }
    }, [open]);

    return createPortal(
        <dialog
            ref={dialogRef}
            aria-label={title || "Dialog"}
            onCancel={(e) => {
                e.preventDefault();
                onClose?.();
            }}
            onClick={(e) => {
                if (e.target === e.currentTarget) {
                    onClose?.();
                }
            }}
            className="fixed inset-0 m-auto
            w-[calc(100%-2rem)] max-w-lg
            max-h-[90dvh] overflow-y-auto
            rounded-2xl border border-white/10
            bg-[#172033] text-slate-100
            p-0 shadow-2xl
            backdrop:bg-black/70
            backdrop:backdrop-blur-sm"
        >
            <section className="overflow-hidden">

                <div className="h-1 w-full
                    bg-linear-to-r from-indigo-500
                    via-violet-500 to-cyan-400"
                />

                <header className="flex items-center
                    justify-between gap-4 px-6 py-5
                    border-b border-white/10"
                >
                    <h2 className="text-lg font-semibold
                        text-white wrap-break-word"
                    >
                        {title}
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close dialog"
                        className="w-9 h-9 rounded-lg
                        flex items-center justify-center
                        text-slate-400 hover:text-white
                        hover:bg-white/10 shrink-0
                        transition-colors"
                    >
                        <X size={20} />
                    </button>
                </header>

                <div className="p-6">
                    {children}
                </div>
            </section>
        </dialog>,
        document.body
    );
}