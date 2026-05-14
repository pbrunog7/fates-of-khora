/**
 * AudioControl.jsx - Controle flutuante de áudio
 * Sempre visível no canto superior direito
 */

import { useState, useEffect } from 'react';
import './AudioControl.css';
import audioManager from '../utils/audioManager';

export default function AudioControl() {
    const [isMuted, setIsMuted] = useState(false);

    // Carrega preferência salva ao montar
    useEffect(() => {
        audioManager.loadMutePreference();
        setIsMuted(audioManager.isMutedStatus());
    }, []);

    const toggleMute = () => {
        const newMuteState = audioManager.toggleMute();
        setIsMuted(newMuteState);
    };

    return (
        <button 
            className="audio-control-btn"
            onClick={toggleMute}
            title={isMuted ? 'Ativar som' : 'Desativar som'}
        >
            {isMuted ? '🔇' : '🔊'}
        </button>
    );
}