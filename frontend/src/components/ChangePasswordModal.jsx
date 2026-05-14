import { useState } from 'react';
import './ChangePasswordModal.css';
import audioManager from '../utils/audioManager';
import { authAPI } from '../utils/api';

export default function ChangePasswordModal({ isOpen, onClose }) {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);
    
    // Fecha modal e limpa campos    
    const handleClose = () => {
        audioManager.playSFX('cancelButton', 0.3);
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
        setError('');
        setSuccess('');
        onClose();
    };
    
    // Submete alteração de senha
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Validações no frontend
        if (!currentPassword || !newPassword || !confirmPassword) {
            setError('Todos os campos são obrigatórios');
            return;
        }

        if (newPassword.length < 4) {
            setError('Nova senha deve ter pelo menos 4 caracteres');
            return;
        }

        if (newPassword !== confirmPassword) {
            setError('Nova senha e confirmação não conferem');
            return;
        }

        if (newPassword === currentPassword) {
            setError('Nova senha deve ser diferente da atual');
            return;
        }

        // Envia para backend
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const response = await authAPI.changePassword(currentPassword, newPassword);
            
            audioManager.playSFX('cardConfirm', 0.2);
            setSuccess(response.data.message);
            
            // Limpa campos
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
            
            // MANTÉM loading=true para desabilitar botões!
            // (NÃO chama setLoading(false) aqui)
            
            // Fecha modal após 2 segundos
            setTimeout(() => {
                setLoading(false);  // Só reseta loading ao fechar
                handleClose();
            }, 2000);
            
        } catch (error) {
            audioManager.playSFX('cancelButton', 0.3);
            const errorMsg = error.response?.data?.error || 'Erro ao alterar senha';
            setError(errorMsg);
            setLoading(false);  // Em caso de erro, libera botões
        }
    };

    if (!isOpen) return null;

    return (
        <div className="change-password-overlay">
            <div className="change-password-modal">
                <button 
                    className="close-button-password"
                    onClick={handleClose}
                    disabled={loading}
                >
                    ✕
                </button>

                <h2>Alterar Senha</h2>

                <form onSubmit={handleSubmit}>
                    <div className="form-group-password">
                        <label>Senha Atual:</label>
                        <input
                            type="password"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            disabled={loading}
                            placeholder="Digite sua senha atual"
                            maxLength={100}
                        />
                    </div>

                    <div className="form-group-password">
                        <label>Nova Senha:</label>
                        <input
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            disabled={loading}
                            placeholder="Digite sua nova senha"
                            maxLength={100}
                        />
                        <span className="password-hint">Mínimo 4 caracteres</span>
                    </div>

                    <div className="form-group-password">
                        <label>Confirmar Nova Senha:</label>
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            disabled={loading}
                            placeholder="Digite novamente a nova senha"
                            maxLength={100}
                        />
                    </div>

                    {error && <p className="error-message-password">{error}</p>}
                    {success && <p className="success-message-password">{success}</p>}

                    <div className="modal-buttons-password">
                        <button 
                            type="submit"
                            className="submit-button-password"
                            disabled={loading}
                        >
                            {loading ? 'Alterando...' : 'Alterar Senha'}
                        </button>
                        
                        <button 
                            type="button"
                            className="cancel-button-password"
                            onClick={handleClose}
                            disabled={loading}
                        >
                            Cancelar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}