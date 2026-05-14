/**
 * ConfirmModal.jsx - Modal de confirmação reutilizável
 * Usado para confirmar ações importantes (deletar, voltar, etc)
 */

import './ConfirmModal.css';
import audioManager from '../utils/audioManager';

export default function ConfirmModal({
    isOpen,                     // Controla se modal está visível
    title,                      // Título do modal (ex: "Excluir Personagem?")
    message,                    // Mensagem principal
    warningMessage,             // Mensagem de aviso (opcional)
    highlightText,              // Texto destacado em amarelo (opcional)
    confirmText = "Confirmar",  // Texto do botão confirmar
    cancelText = "Cancelar",    // Texto do botão cancelar
    onConfirm,                  // Função chamada ao confirmar
    onCancel                    // Função chamada ao cancelar
}) {
    // Se não está aberto, não renderiza nada
    if (!isOpen) return null;

    const handleCancel = () => {
        audioManager.playSFX('cancelButton', 0.4);
        onCancel();
    };

    const handleConfirm = () => {
        audioManager.playSFX('menuOpening', 0.2);
        onConfirm();
    };

    const handleOverlayClick = (e) => {
        // Se clicou no overlay (fundo escuro), cancela
        if (e.target === e.currentTarget) {
            handleCancel();
        }
    };

    return (
        <div className="modal-overlay" onClick={handleOverlayClick}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <h2>{title}</h2>
                
                <p>{message}</p>
                
                {highlightText && (
                    <p>
                        {warningMessage} <strong>{highlightText}</strong>
                    </p>
                )}
                
                {!highlightText && warningMessage && (
                    <p>{warningMessage}</p>
                )}
                
                <div className="modal-buttons">
                    <button 
                        className="modal-button cancel-button"
                        onClick={handleCancel}
                    >
                        {cancelText}
                    </button>
                    <button 
                        className="modal-button confirm-modal-button"
                        onClick={handleConfirm}
                    >
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
}