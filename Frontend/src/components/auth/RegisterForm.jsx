
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    User,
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

export default function RegisterForm() {
    const { register } = useAuth();
    const navigate = useNavigate();

    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const userData = Object.fromEntries(
            new FormData(e.currentTarget)
        );

        if (userData.password !== userData.confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        delete userData.confirmPassword;

        setBusy(true);
        setError("");

        try {
            await register(userData);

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
            className="space-y-4"
        >

            {/* Full Name */}
            <div className="space-y-2">

                <label
                    htmlFor="register-name"
                    className="text-sm font-medium text-slate-300"
                >
                    Full Name
                </label>

                <div className="relative">

                    <User
                        size={18}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
                    />

                    <input
                        id="register-name"
                        name="name"
                        type="text"
                        placeholder="Enter your full name"
                        autoComplete="name"
                        required
                        className={inputClass}
                    />

                </div>
            </div>

            {/* Email */}
            <div className="space-y-2">

                <label
                    htmlFor="register-email"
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
                        id="register-email"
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
                    htmlFor="register-password"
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
                        id="register-password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a password"
                        autoComplete="new-password"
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

            {/* Confirm Password */}
            <div className="space-y-2">

                <label
                    htmlFor="register-confirm-password"
                    className="text-sm font-medium text-slate-300"
                >
                    Confirm Password
                </label>

                <div className="relative">

                    <LockKeyhole
                        size={18}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500"
                    />

                    <input
                        id="register-confirm-password"
                        name="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Re-enter your password"
                        autoComplete="new-password"
                        required
                        className={`${inputClass} pr-12`}
                    />

                    <button
                        type="button"
                        aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                        onClick={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                        }
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer text-slate-500 transition-colors hover:text-slate-200"
                    >
                        {showConfirmPassword ? (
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
                className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-linear-to-r from-indigo-600 to-violet-600 px-5 py-3.5 font-semibold text-white shadow-lg shadow-indigo-500/15 transition-all hover:brightness-110 hover:shadow-indigo-500/30 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {busy ? (
                    <>
                        <Loader2
                            size={19}
                            className="animate-spin"
                        />
                        Creating Account...
                    </>
                ) : (
                    <>
                        Create Account
                        <ArrowRight size={19} />
                    </>
                )}
            </button>

            <p className="pt-2 text-center text-sm text-slate-400">

                Already have an account?{" "}

                <Link
                    to="/login"
                    className="font-semibold text-indigo-400 transition-colors hover:text-indigo-300"
                >
                    Sign In
                </Link>

            </p>

        </form>
    );
}
