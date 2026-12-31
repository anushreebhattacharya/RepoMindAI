
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    ArrowRight,
    Loader2,
    AlertCircle
} from "lucide-react";

import useAuth from "../../hooks/useAuth";
import { errorMessage } from "../../services/api";

export default function LoginForm() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const credentials = Object.fromEntries(
            new FormData(e.currentTarget)
        );

        setBusy(true);
        setError("");

        try {
            await login(credentials);

            navigate("/dashboard");
        } catch (err) {
            setError(errorMessage(err));
        } finally {
            setBusy(false);
        }
    };

    const inputClass =
        "w-full rounded-xl border border-white/10 bg-[#0B1120]/80 py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-slate-500 outline-none transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20";

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-5"
        >

            {/* Email */}
            <div className="space-y-2">

                <label
                    htmlFor="login-email"
                    className="text-sm font-medium text-slate-300"
                >
                    Email Address
                </label>

                <div className="relative">

                    <Mail
                        size={18}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
                    />

                    <input
                        id="login-email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                        className={inputClass}
                    />

                </div>
            </div>

            {/* Password */}
            <div className="space-y-2">

                <label
                    htmlFor="login-password"
                    className="text-sm font-medium text-slate-300"
                >
                    Password
                </label>

                <div className="relative">

                    <LockKeyhole
                        size={18}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
                    />

                    <input
                        id="login-password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        required
                        className={`${inputClass} pr-12`}
                    />

                    <button
                        type="button"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer text-slate-500 transition-colors hover:text-slate-200"
                    >
                        {showPassword ? (
                            <EyeOff size={18} />
                        ) : (
                            <Eye size={18} />
                        )}
                    </button>

                </div>
            </div>

            {/* Error Message */}
            {error && (
                <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400"
                >
                    <AlertCircle
                        size={18}
                        className="mt-0.5 shrink-0"
                    />
                    {error}
                </div>
            )}

            {/* Submit Button */}
            <button
                type="submit"
                disabled={busy}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-linear-to-r from-indigo-600 to-violet-600 px-5 py-3.5 font-semibold text-white shadow-lg shadow-indigo-500/15 transition-all hover:brightness-110 hover:shadow-indigo-500/30 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {busy ? (
                    <>
                        <Loader2
                            size={19}
                            className="animate-spin"
                        />
                        Signing in...
                    </>
                ) : (
                    <>
                        Sign In
                        <ArrowRight size={19} />
                    </>
                )}
            </button>

            <p className="text-center text-sm text-slate-400">

                Don't have an account?{" "}

                <Link
                    to="/register"
                    className="font-semibold text-indigo-400 transition-colors hover:text-indigo-300"
                >
                    Create account
                </Link>

            </p>

        </form>
    );
}
