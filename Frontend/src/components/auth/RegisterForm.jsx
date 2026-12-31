import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import useAuth from "../../hooks/useAuth";
import { errorMessage } from "../../services/api";
import Button from "../common/Button";

export default function RegisterForm() {
    const { register } = useAuth();
    const navigate = useNavigate();

    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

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

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-4"
        >
            <input
                name="name"
                type="text"
                placeholder="Full Name"
                aria-label="Full Name"
                required
                className="w-full border rounded-lg p-3"
            />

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

            <input
                name="confirmPassword"
                type="password"
                placeholder="Confirm Password"
                aria-label="Confirm Password"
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
                {busy ? "Creating Account..." : "Register"}
            </Button>

            <p className="text-center text-sm">
                Already have an account?{" "}

                <Link
                    to="/login"
                    className="text-indigo-600"
                >
                    Login
                </Link>
            </p>
        </form>
    );
}