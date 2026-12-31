import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import useAuth from "../../hooks/useAuth";
import { errorMessage } from "../../services/api";
import Button from "../common/Button";

export default function LoginForm() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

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

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-4"
        >
            <input
                name="email"
                type="email"
                placeholder="Email"
                aria-label="Email"
                required
                className="w-full border rounded-lg p-3"
            />

            <input
                name="password"
                type="password"
                placeholder="Password"
                aria-label="Password"
                required
                className="w-full border rounded-lg p-3"
            />

            {error && (
                <p role="alert" className="text-red-600">
                    {error}
                </p>
            )}

            <Button
                type="submit"
                disabled={busy}
                className="w-full"
            >
                {busy ? "Logging in..." : "Login"}
            </Button>

            <p className="text-center text-sm">
                Don't have an account?{" "}

                <Link
                    to="/register"
                    className="text-indigo-600"
                >
                    Register
                </Link>
            </p>
        </form>
    );
}