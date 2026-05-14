import { useState } from 'react';
import './StartScreen.css';
import audioManager from '../utils/audioManager';
import useFadeTransition from '../hooks/useFadeTransition';

export default function StartScreen({ onStart }) {
    const [isClicked, setIsClicked] = useState(false);
    
    // Hook customizado para fade
    const { isFadingOut, triggerFadeOut } = useFadeTransition();

    const handleClick = async () => {
        // Se já clicou, ignora
        if (isClicked) return;
        
        // Marca que clicou
        setIsClicked(true);
        
        // Desbloqueia sistema de áudio
        await audioManager.unlock();
        
        // Toca som de clique
        audioManager.playSFX('startClick');
        
        // Fade-out (retorna Promise que resolve após 800ms)
        await triggerFadeOut(800);
        
        // Troca de tela
        onStart();
    };

    return (
        <div 
            className={`start-screen ${isFadingOut ? 'fade-out' : ''}`}
            onClick={handleClick}
        >
            <div className="start-content">
                <img src="/icons/feather.png" alt="Feather" className="start-feather" />
                <p className="start-text">CLIQUE PARA COMEÇAR</p>
                
                <div className="resolution-info">
                    <p className="resolution-warning">
                        ⚠️ Importante: Melhor experiência em desktop
                    </p>
                    <p className="resolution-details">
                        • Resolução recomendada: 1920 x 1080.<br/>
                        • Ajuste o zoom do navegador: 100% ou 75% ( Ctrl + / Ctrl - ).<br/>
                        • Não otimizado para dispositivos móveis.
                    </p>
                </div>

                <p className="audio-text">
                    Este projeto possui música e efeitos sonoros. 
                    Você pode desabilitá-los no ícone do canto superior direito da tela.
                </p>
                <p className="audio-text">
                    ( Uso de fones recomendado )
                </p>
            </div>
        </div>
    );
}