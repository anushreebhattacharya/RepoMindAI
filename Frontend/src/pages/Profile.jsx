import useAuth from "../hooks/useAuth";
import { Link } from "react-router-dom";

import {
    UserRound,
    Mail,
    ArrowLeft,
    LayoutDashboard,
    ShieldCheck,
    Fingerprint
} from "lucide-react";

export default function Profile() {
    const { user } = useAuth();

    if (!user) return null;

    return (
        <div className="max-w-4xl mx-auto space-y-6">

            <Link
                to="/dashboard"
                className="inline-flex items-center gap-2
                text-sm text-slate-400 hover:text-indigo-400
                transition-colors"
            >
                <ArrowLeft size={17} />
                Back to Dashboard
            </Link>

            <div>
                <h1 className="text-3xl sm:text-4xl
                    font-bold tracking-tight text-white"
                >
                    My{" "}
                    <span className="bg-linear-to-r
                        from-indigo-400 via-violet-400 to-cyan-400
                        bg-clip-text text-transparent"
                    >
                        Profile
                    </span>
                </h1>

                <p className="text-slate-400 mt-2 text-sm">
                    View your personal information and account details.
                </p>
            </div>

            <section className="rounded-2xl border border-white/10
                bg-[#172033]/80 overflow-hidden shadow-xl"
            >
                {/* Profile banner */}

                <div className="relative h-36 sm:h-44 overflow-hidden
                    bg-linear-to-r from-indigo-600/40
                    via-violet-600/30 to-cyan-500/20"
                >
                    <div className="absolute w-64 h-64
                        rounded-full bg-indigo-500/30
                        blur-3xl -top-24 -left-10"
                    />

                    <div className="absolute w-64 h-64
                        rounded-full bg-cyan-500/20
                        blur-3xl -bottom-24 right-0"
                    />
                </div>

                {/* Profile identity */}

                <div className="px-6 sm:px-8 pb-8">

                    <div className="relative -mt-12 flex flex-wrap
                        items-end justify-between gap-4"
                    >
                        <div className="w-24 h-24 rounded-2xl
                            border-4 border-[#172033]
                            bg-linear-to-br from-indigo-500
                            to-violet-600 flex items-center
                            justify-center text-4xl font-bold
                            text-white shadow-xl"
                        >
                            {user.name?.charAt(0).toUpperCase() || "U"}
                        </div>

                        <div className="flex items-center gap-2
                            text-sm text-emerald-400
                            bg-emerald-500/10 border
                            border-emerald-500/20 rounded-full
                            px-3 py-1.5"
                        >
                            <ShieldCheck size={15} />
                            Signed in
                        </div>
                    </div>

                    <h2 className="text-2xl font-bold
                        text-white mt-5 break-all"
                    >
                        {user.name}
                    </h2>

                    <p className="text-slate-400 text-sm mt-1 break-all">
                        {user.email}
                    </p>

                    <div className="border-t border-white/10
                        mt-7 pt-7"
                    >
                        <div className="flex items-center gap-2 mb-5">
                            <Fingerprint
                                size={20}
                                className="text-indigo-400"
                            />

                            <h3 className="text-lg font-semibold text-white">
                                Account Information
                            </h3>
                        </div>

                        <div className="grid grid-cols-1
                            sm:grid-cols-2 gap-4"
                        >
                            <div className="rounded-xl
                                border border-white/10
                                bg-[#0B1120]/60 p-5"
                            >
                                <div className="w-10 h-10 rounded-xl
                                    bg-indigo-500/10 text-indigo-400
                                    flex items-center justify-center mb-4"
                                >
                                    <UserRound size={20} />
                                </div>

                                <p className="text-xs text-slate-500 mb-2">
                                    Full Name
                                </p>

                                <p className="font-medium
                                    text-slate-100 break-all"
                                >
                                    {user.name || "Not available"}
                                </p>
                            </div>

                            <div className="rounded-xl
                                border border-white/10
                                bg-[#0B1120]/60 p-5"
                            >
                                <div className="w-10 h-10 rounded-xl
                                    bg-cyan-500/10 text-cyan-400
                                    flex items-center justify-center mb-4"
                                >
                                    <Mail size={20} />
                                </div>

                                <p className="text-xs text-slate-500 mb-2">
                                    Email Address
                                </p>

                                <p className="font-medium
                                    text-slate-100 break-all"
                                >
                                    {user.email || "Not available"}
                                </p>
                            </div>
                        </div>
                    </div>

                    <Link
                        to="/dashboard"
                        className="inline-flex items-center gap-2
                        mt-7 px-5 py-3 rounded-xl
                        bg-linear-to-r from-indigo-600 to-violet-600
                        text-white text-sm font-medium
                        shadow-lg shadow-indigo-500/20
                        hover:brightness-110 transition-all"
                    >
                        <LayoutDashboard size={18} />
                        Back to Dashboard
                    </Link>
                </div>
            </section>
        </div>
    );
}