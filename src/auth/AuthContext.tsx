import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { LoginResponse, Role } from '../types/apiTypes';
import { login as loginApi } from '../api/authApi';

interface AuthState {
    token: string | null;
    username: string | null;
    employeeId: number | null;
    roles: Role[];
}

interface AuthContextValue extends AuthState {
    isAuthenticated: boolean;
    hasRole: (role: Role) => boolean;
    login: (username: string, password: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const LOCAL_KEY = 'authData';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const navigate = useNavigate();

    const [state, setState] = useState<AuthState>({
        token: null,
        username: null,
        employeeId: null,
        roles: [],
    });

    useEffect(() => {
        const stored = localStorage.getItem(LOCAL_KEY);
        if (stored) {
            const parsed: AuthState = JSON.parse(stored);
            setState(parsed);
            if (parsed.token) {
                localStorage.setItem('authToken', parsed.token);
            }
        }
    }, []);

    const persist = (data: AuthState) => {
        setState(data);
        localStorage.setItem(LOCAL_KEY, JSON.stringify(data));
        if (data.token) {
            localStorage.setItem('authToken', data.token);
        } else {
            localStorage.removeItem('authToken');
        }
    };

    const login = async (username: string, password: string) => {
        const res: LoginResponse = await loginApi({ username, password });
        persist({
            token: res.token,
            username: res.username,
            employeeId: res.employeeId,
            roles: res.roles || [],
        });
    };

    const logout = () => {
        persist({
            token: null,
            username: null,
            employeeId: null,
            roles: [],
        });
        localStorage.removeItem(LOCAL_KEY);

        // Redirect to home
        navigate('/login');
    };

    const hasRole = (role: Role) => state.roles.includes(role);

    return (
        <AuthContext.Provider
            value={{
                ...state,
                isAuthenticated: !!state.token,
                hasRole,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export function useAuth(): AuthContextValue {
    const ctx = useContext(AuthContext);
    if (!ctx) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return ctx;
}
