import { useState } from 'react';
import './Login.css';
import { useAuth } from '../context/AuthContext';

export default function Login({ onClose, onLoginSuccess }) {
    const { login, register } = useAuth();
    
    const [isRegisterMode, setIsRegisterMode] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        if (!username || !password) {
            setError('Preencha todos os campos');
            setLoading(false);
            return;
        }

        if (username.length < 3) {
            setError('Username deve ter pelo menos 3 caracteres');
            setLoading(false);
            return;
        }

        if (password.length < 4) {
            setError('Senha deve ter pelo menos 4 caracteres');
            setLoading(false);
            return;
        }

        const result = isRegisterMode 
            ? await register(username, password)
            : await login(username, password);

        setLoading(false);

        if (result.success) {
            onLoginSuccess();
        } else {
            setError(result.error);
        }
    };

    const toggleMode = () => {
        setIsRegisterMode(!isRegisterMode);
        setError('');
        setUsername('');
        setPassword('');
    };

    const handleCancel = () => {
        onClose();
    };

    return (
        <div className="login-overlay" onClick={onClose}>
            <div className="login-modal" onClick={(e) => e.stopPropagation()}>
                <button className="close-button" onClick={onClose}>✕</button>
                
                <h2>{isRegisterMode ? 'CRIAR CONTA' : 'LOGIN'}</h2>
                
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Username:</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Digite seu username"
                            maxLength={20} // Limite de 20 caracteres
                            disabled={loading}
                        />
                        <span className="character-counter">{username.length}/20</span>
                    </div>

                    <div className="form-group">
                        <label>Senha:</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Digite sua senha"
                            maxLength={8} // Limite de 8 caracteres
                            disabled={loading}
                        />
                        <span className="character-counter">{password.length}/8</span>
                    </div>

                    {error && <p className="error-message">{error}</p>}

                    <button 
                        type="submit" 
                        className="submit-button"
                        disabled={loading}
                    >
                        {loading ? 'Carregando...' : (isRegisterMode ? 'Criar Conta' : 'Entrar')}
                    </button>
                </form>

                {isRegisterMode ? (
                    <button 
                        className="toggle-mode-button"
                        onClick={handleCancel}
                        disabled={loading}
                    >
                        Cancelar
                    </button>
                ) : (
                    <button 
                        className="toggle-mode-button"
                        onClick={toggleMode}
                        disabled={loading}
                    >
                        Não tem conta? Cadastre-se
                    </button>
                )}
            </div>
        </div>
    );
}