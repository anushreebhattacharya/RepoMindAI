import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import { AuthProvider } from "./context/authContext";
import { RepositoryProvider } from "./context/repositoryContext";

import Navbar from "./components/common/Navbar";
import ProtectedRoute from "./components/common/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Repository from "./pages/Repository";
import Chat from "./pages/Chat";
import NotFound from "./pages/NotFound";
import Profile from "./pages/Profile";

export default function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <RepositoryProvider>

                    <div className="relative isolate min-h-screen overflow-x-hidden bg-[#0B1120] text-slate-100 selection:bg-indigo-500 selection:text-white">

                        {/* Background glow effects */}

                        <div
                            aria-hidden="true"
                            className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
                        >
                            <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-indigo-600/15 blur-[120px]" />

                            <div className="absolute top-1/3 -right-40 h-96 w-96 rounded-full bg-violet-600/15 blur-[120px]" />

                            <div className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
                        </div>

                        <Navbar />

                        <main className="relative mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

                            <Routes>

                                <Route
                                    path="/"
                                    element={<Home />}
                                />

                                <Route
                                    path="/login"
                                    element={<Login />}
                                />

                                <Route
                                    path="/register"
                                    element={<Register />}
                                />

                                <Route element={<ProtectedRoute />}>

                                    <Route
                                        path="/dashboard"
                                        element={<Dashboard />}
                                    />

                                    <Route
                                        path="/repository/:id"
                                        element={<Repository />}
                                    />

                                    <Route
                                        path="/chat/:id"
                                        element={<Chat />}
                                    />

                                    <Route
                                        path="/profile"
                                        element={<Profile />}
                                    />

                                </Route>

                                <Route
                                    path="*"
                                    element={<NotFound />}
                                />

                            </Routes>

                        </main>

                    </div>

                </RepositoryProvider>
            </AuthProvider>
        </BrowserRouter>
    );
}