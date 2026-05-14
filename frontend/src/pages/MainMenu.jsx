import { useState, useEffect } from 'react';
import './MainMenu.css';
import titleImage from '../assets/title.png';
import audioManager from '../utils/audioManager';
import { MUSIC } from '../data/audioAssets';
import Login from './Login';
import ChangePasswordModal from '../components/ChangePasswordModal';
import { useAuth } from '../context/AuthContext';

export default function MainMenu({ onStartGame }) {
    const [isFadingOut, setIsFadingOut] = useState(false);
    const [particles, setParticles] = useState([]);
    const [buttonsEnabled, setButtonsEnabled] = useState(false);
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
    
    const { isAuthenticated, user, logout } = useAuth();

    useEffect(() => {
        audioManager.loadMusic(MUSIC.MENU_THEME);
        audioManager.playMusicWithDelay(300, 1000);
    }, []);

    // Gera partículas animadas
    useEffect(() => {
        const newParticles = [];
        const particleCount = 50;

        for (let i = 0; i < particleCount; i++) {
            newParticles.push({
                id: i,
                left: Math.random() * 100,
                animationDuration: 6 + Math.random() * 4,
                animationDelay: Math.random() * 5,
                size: 2 + Math.random() * 3,
            });
        }

        setParticles(newParticles);
    }, []);

    // Habilita botões após animação inicial
    useEffect(() => {
        const timer = setTimeout(() => {
            setButtonsEnabled(true);
        }, 7500);

        return () => clearTimeout(timer);
    }, []);

    const handleStartClick = async () => {
        if (!buttonsEnabled || !isAuthenticated) return;

        audioManager.playSFX('menuStart');
        setIsFadingOut(true);
        
        // Fade-out da música antes de sair
        await audioManager.fadeOutMusic(800);
        
        onStartGame();
    };

    const handleLoginClick = () => {
        if (!buttonsEnabled) return;
        audioManager.playSFX('menuStart');
        setShowLoginModal(true);
    };

    // Abre modal de alterar senha
    const handleChangePasswordClick = () => {
        if (!buttonsEnabled) return;
        audioManager.playSFX('menuStart');
        setShowChangePasswordModal(true);
    };

    const handleLogoutClick = async () => {
        if (!buttonsEnabled) return;
        audioManager.playSFX('cancelButton', 0.4);
        await logout();
    };

    const handleCloseLogin = () => {
        setShowLoginModal(false);
    };

    const handleLoginSuccess = () => {
        setShowLoginModal(false);
        audioManager.playSFX('cardConfirm', 0.4);
    };

    // Fecha modal de alterar senha
    const handleCloseChangePassword = () => {
        setShowChangePasswordModal(false);
    };

    return (
        <div className={`main-menu ${isFadingOut ? 'fade-out' : ''}`}>
            <div className="particles-container">
                {particles.map((particle) => (
                    <div
                        key={particle.id}
                        className="particle"
                        style={{
                            left: `${particle.left}%`,
                            width: `${particle.size}px`,
                            height: `${particle.size}px`,
                            animationDuration: `${particle.animationDuration}s`,
                            animationDelay: `${particle.animationDelay}s`,
                        }}
                    />
                ))}
            </div>

            <div className="menu-content">
                <div className="menu-logo">
                    <img src={titleImage} alt="Fates of Khora" className="game-title-image" />
                </div>

                {isAuthenticated && (
                    <div className="user-info">
                        <p className="welcome-message">Boa jornada, {user.username}!</p>
                        
                        {/* Container dos botões de usuário */}
                        <div className="user-buttons">
                            <button 
                                className={`change-password-button ${!buttonsEnabled ? 'button-disabled' : ''}`}
                                onClick={handleChangePasswordClick}
                                disabled={!buttonsEnabled}
                            >
                                Alterar Senha
                            </button>
                            
                            <button 
                                className={`logout-button ${!buttonsEnabled ? 'button-disabled' : ''}`}
                                onClick={handleLogoutClick}
                                disabled={!buttonsEnabled}
                            >
                                Sair
                            </button>
                        </div>
                    </div>
                )}

                <div className="menu-buttons">
                    {!isAuthenticated && (
                        <button 
                            className={`menu-button login-button ${!buttonsEnabled ? 'button-disabled' : ''}`}
                            onClick={handleLoginClick}
                            disabled={!buttonsEnabled}
                        >
                            Login
                        </button>
                    )}

                    <button 
                        className={`menu-button start-button ${!buttonsEnabled || !isAuthenticated ? 'button-disabled' : ''}`}
                        onClick={handleStartClick}
                        disabled={!buttonsEnabled || !isAuthenticated}
                    >
                        Começar
                    </button>
                </div>
            </div>

            {/* Modal de Login */}
            {showLoginModal && (
                <Login 
                    onClose={handleCloseLogin}
                    onLoginSuccess={handleLoginSuccess}
                />
            )}

            {/* Modal de Alterar Senha */}
            {showChangePasswordModal && (
                <ChangePasswordModal
                    isOpen={showChangePasswordModal}
                    onClose={handleCloseChangePassword}
                />
            )}
        </div>
    );
}