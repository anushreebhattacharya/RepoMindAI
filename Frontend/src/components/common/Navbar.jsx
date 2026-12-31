import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="bg-slate-900 text-white px-6 py-4 flex flex-wrap items-center justify-between gap-4">

            <Link to="/" className="text-xl font-bold">
                RepoMindAI
            </Link>

            <div className="flex flex-wrap items-center gap-5">
                {user ? (
                    <>
                        <Link to="/dashboard">
                            Dashboard
                        </Link>

                        <Link
                            to="/profile"
                            className="flex items-center gap-2 hover:text-indigo-300"
                        >
                            <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center font-bold">
                                {user.name?.charAt(0).toUpperCase()}
                            </div>

                            {user.name}
                        </Link>

                        <button onClick={handleLogout}>
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
}