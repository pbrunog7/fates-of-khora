/**
 * AuthContext.jsx - Gerencia autenticação globalmente
 * Qualquer componente pode acessar: usuário logado, login, logout, register
 */

import { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../utils/api';

// Cria o Context
const AuthContext = createContext();

// Provider que envolve a aplicação
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);         // null = não logado, objeto = logado
    const [loading, setLoading] = useState(true);   // Carregando verificação inicial

    /**
     * Verifica se há sessão ativa ao carregar a aplicação
     */
    useEffect(() => {
        checkSession();
    }, []);

    /**
     * Verifica se usuário está logado
     */
    const checkSession = async () => {
        try {
            const response = await authAPI.check();
            
            if (response.data.logged_in) {
                setUser(response.data.user);
            } else {
                setUser(null);
            }
        } catch (error) {
            console.error('Erro ao verificar sessão:', error);
            setUser(null);
        } finally {
            setLoading(false); // Terminou de verificar
        }
    };

    /**
     * Faz login
     */
    const login = async (username, password) => {
        try {
            const response = await authAPI.login(username, password);

            setUser(response.data.user);
            return { success: true };
        } catch (error) {
            const errorMsg = error.response?.data?.error || 'Erro ao fazer login';
            return { success: false, error: errorMsg };
        }
    };

    /**
     * Faz registro
     */
    const register = async (username, password) => {
        try {
            await authAPI.register(username, password);

            // Após registrar, faz login automaticamente
            await login(username, password);
            return { success: true };
        } catch (error) {
            const errorMsg = error.response?.data?.error || 'Erro ao criar conta';
            return { success: false, error: errorMsg };
        }
    };

    /**
     * Faz logout
     */
    const logout = async () => {
        try {
            await authAPI.logout();
            setUser(null);
        } catch (error) {
            console.error('Erro ao fazer logout:', error);
        }
    };

    // Valores disponíveis para toda a aplicação
    const value = {
        user,                       // Usuário logado (ou null)
        loading,                    // Está verificando sessão?
        login,                      // Função de login
        register,                   // Função de registro
        logout,                     // Função de logout
        isAuthenticated: !!user     // true/false (atalho)
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

/**
 * Hook customizado para usar o AuthContext
 * Uso: const { user, login, logout } = useAuth();
 */
export function useAuth() {
    const context = useContext(AuthContext);
    
    if (!context) {
        throw new Error('useAuth deve ser usado dentro de AuthProvider');
    }
    
    return context;
}