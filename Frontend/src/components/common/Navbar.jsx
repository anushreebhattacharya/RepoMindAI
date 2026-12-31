import { useState } from "react";

import {
    Link,
    NavLink,
    useNavigate
} from "react-router-dom";

import {
    BrainCircuit,
    LayoutDashboard,
    LogOut,
    LogIn,
    UserPlus,
    Menu,
    X,
    ChevronDown
} from "lucide-react";

import useAuth from "../../hooks/useAuth";

export default function Navbar() {

    const { user, logout } = useAuth();

    const navigate = useNavigate();

    const [mobileOpen, setMobileOpen] = useState(false);

    const handleLogout = () => {
        logout();
        setMobileOpen(false);
        navigate("/login");
    };

    const navClass = ({ isActive }) =>
        `flex items-center gap-2 rounded-xl px-4 py-2.5
        text-sm font-medium transition-all duration-300
        ${
            isActive
                ? "bg-indigo-500/15 text-indigo-300"
                : "text-slate-400 hover:bg-white/5 hover:text-white"
        }`;

    const renderLinks = () => (
        <>
            {user ? (
                <>
                    <NavLink
                        to="/dashboard"
                        className={navClass}
                        onClick={() => setMobileOpen(false)}
                    >
                        <LayoutDashboard size={18} />
                        Dashboard
                    </NavLink>

                    <div className="hidden h-8 w-px bg-white/10 md:block" />

                    <NavLink
                        to="/profile"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-3 rounded-xl px-3 py-2 transition-all hover:bg-white/5"
                    >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-indigo-500 to-violet-600 font-bold text-white shadow-lg shadow-indigo-500/20">

                            {user.name?.charAt(0).toUpperCase() || "U"}

                        </div>

                        <div className="text-left">
                            <p className="max-w-36 truncate text-sm font-semibold text-slate-100">
                                {user.name}
                            </p>

                            <p className="text-xs text-slate-500">
                                My profile
                            </p>
                        </div>

                        <ChevronDown
                            size={15}
                            className="text-slate-500"
                        />
                    </NavLink>

                    <button
                        onClick={handleLogout}
                        className="flex cursor-pointer items-center gap-2 rounded-xl border border-rose-500/20 bg-rose-500/5 px-4 py-2.5 text-sm font-medium text-rose-400 transition-all duration-300 hover:border-rose-500/40 hover:bg-rose-500/15"
                    >
                        <LogOut size={17} />
                        Logout
                    </button>
                </>
            ) : (
                <>
                    <NavLink
                        to="/login"
                        className={navClass}
                        onClick={() => setMobileOpen(false)}
                    >
                        <LogIn size={18} />
                        Login
                    </NavLink>

                    <Link
                        to="/register"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-indigo-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-violet-500/40"
                    >
                        <UserPlus size={18} />
                        Get Started
                    </Link>
                </>
            )}
        </>
    );

    return (
        <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#0B1120]/80 backdrop-blur-xl">

            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">

                {/* Logo */}

                <Link
                    to="/"
                    onClick={() => setMobileOpen(false)}
                    className="group flex items-center gap-3"
                >

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-indigo-500 via-violet-500 to-purple-600 shadow-lg shadow-indigo-500/30 transition-transform duration-300 group-hover:rotate-6">

                        <BrainCircuit
                            size={25}
                            className="text-white"
                        />

                    </div>

                    <div>

                        <h1 className="bg-linear-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-xl font-extrabold tracking-tight text-transparent">
                            RepoMindAI
                        </h1>

                        <p className="text-[10px] font-medium tracking-widest text-slate-500 uppercase">
                            Intelligent code assistant
                        </p>

                    </div>

                </Link>

                {/* Desktop navigation */}

                <div className="hidden items-center gap-3 md:flex">
                    {renderLinks()}
                </div>

                {/* Mobile menu button */}

                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={mobileOpen}
                    className="cursor-pointer rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-300 hover:bg-white/10 md:hidden"
                >
                    {mobileOpen
                        ? <X size={23} />
                        : <Menu size={23} />
                    }
                </button>

            </div>

            {/* Mobile navigation */}

            {mobileOpen && (
                <div className="flex flex-col gap-3 border-t border-white/10 bg-[#111827] p-4 md:hidden">
                    {renderLinks()}
                </div>
            )}

        </nav>
    );
}