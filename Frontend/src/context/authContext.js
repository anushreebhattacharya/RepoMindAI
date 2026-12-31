import {
    createContext,
    createElement,
    useState
} from "react";

import * as authService from "../services/authServices";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        try {
            return localStorage.getItem("token")
                ? JSON.parse(localStorage.getItem("user"))
                : null;
        } catch {
            return null;
        }
    });

    const saveSession = (data) => {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        setUser(data.user);

        return data.user;
    };

    const login = async (credentials) => {
        const data = await authService.login(credentials);
        return saveSession(data);
    };

    const register = async (userData) => {
        const data = await authService.register(userData);
        return saveSession(data);
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setUser(null);
    };

    return createElement(
        AuthContext.Provider,
        {
            value: {
                user,
                login,
                register,
                logout
            }
        },
        children
    );
}