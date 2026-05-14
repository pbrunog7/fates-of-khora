/**
 * useFadeTransition.js - Hook customizado para transições de fade
 * Gerencia fade-in ao montar e fade-out ao desmontar componentes
 */

import { useState, useEffect } from 'react';

/**
 * Hook para gerenciar transições de fade in/out
 * 
 * @param {number} fadeInDelay - Delay para iniciar fade-in (ms)
 * @returns {Object} - { isFadingIn, isFadingOut, triggerFadeOut }
 */
export default function useFadeTransition(fadeInDelay = 50) {
    const [isFadingIn, setIsFadingIn] = useState(false);
    const [isFadingOut, setIsFadingOut] = useState(false);

    // Fade-in ao montar o componente
    useEffect(() => {
        setIsFadingIn(false);
        
        const timer = setTimeout(() => {
            setIsFadingIn(true);
        }, fadeInDelay);

        return () => clearTimeout(timer);
    }, [fadeInDelay]);

    /**
     * Função para iniciar fade-out
     * Retorna uma Promise que resolve após o fade completar
     * 
     * @param {number} duration - Duração do fade-out em ms
     * @returns {Promise} - Resolve quando fade-out terminar
     */
    const triggerFadeOut = (duration = 300) => {
        setIsFadingOut(true);
        return new Promise(resolve => setTimeout(resolve, duration));
    };

    return {
        isFadingIn,
        isFadingOut,
        triggerFadeOut
    };
}