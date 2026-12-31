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
                    <div className="min-h-screen bg-slate-50">
                        <Navbar />

                        <main className="max-w-7xl mx-auto p-5">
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
                                </Route>

                                <Route
                                    path="*"
                                    element={<NotFound />}
                                />
                                <Route path="/profile" element={<Profile />} />
                            </Routes>
                        </main>
                    </div>
                </RepositoryProvider>
            </AuthProvider>
        </BrowserRouter>
    );
}