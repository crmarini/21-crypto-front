import React, { createContext, useState, useContext } from 'react';

type AuthContextType = {
    user: string | null;
    login: (cpf: string, password: string) => void;
    logout: () => void;
};

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: any) {
    const [user, setUser] = useState<string | null>(null);

    function login(cpf: string, password: string) {
        console.log('LOGIN CHAMADO', cpf);
        if (cpf && password) {
            setUser(cpf);
        }
    }

    function logout() {
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}