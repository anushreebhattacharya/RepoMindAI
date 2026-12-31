import { Link } from "react-router-dom";

import {
    Home,
    ArrowLeft,
    FileQuestion,
    Sparkles
} from "lucide-react";

export default function NotFound() {
    return (
        <section className="relative min-h-[75vh]
            flex flex-col items-center justify-center
            text-center px-4 py-12 overflow-hidden"
        >
            {/* Background glow */}

            <div className="absolute w-72 h-72
                bg-indigo-600/15 blur-[100px]
                rounded-full pointer-events-none"
            />

            <div className="relative flex flex-col items-center">

                <div className="w-20 h-20 rounded-3xl
                    bg-indigo-500/10 border border-indigo-500/20
                    flex items-center justify-center mb-6"
                >
                    <FileQuestion
                        size={38}
                        className="text-indigo-400"
                    />
                </div>

                <div className="flex items-center gap-2
                    text-xs text-indigo-300 mb-3"
                >
                    <Sparkles size={14} />
                    Lost in the codebase?
                </div>

                <h1 className="text-[110px] sm:text-[160px]
                    leading-none font-black tracking-tighter
                    bg-linear-to-r from-indigo-400
                    via-violet-400 to-cyan-400
                    bg-clip-text text-transparent"
                >
                    404
                </h1>

                <h2 className="text-2xl sm:text-3xl
                    font-bold text-white mt-5"
                >
                    Page Not Found
                </h2>

                <p className="text-slate-400 text-sm
                    max-w-md leading-relaxed mt-4"
                >
                    The page you are looking for may have been
                    moved, deleted, or never existed.
                    Let's get you back on track.
                </p>

                <div className="flex flex-wrap justify-center
                    items-center gap-3 mt-8"
                >
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2
                        px-6 py-3 rounded-xl text-sm font-medium
                        bg-linear-to-r from-indigo-600 to-violet-600
                        text-white shadow-lg shadow-indigo-500/20
                        hover:brightness-110 transition-all"
                    >
                        <Home size={18} />
                        Return Home
                    </Link>

                    <button
                        type="button"
                        onClick={() => window.history.back()}
                        className="inline-flex items-center gap-2
                        px-6 py-3 rounded-xl text-sm font-medium
                        border border-white/10 bg-white/5
                        text-slate-300 hover:bg-white/10
                        transition-all"
                    >
                        <ArrowLeft size={18} />
                        Go Back
                    </button>
                </div>
            </div>
        </section>
    );
}