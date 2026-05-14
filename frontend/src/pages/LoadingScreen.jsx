import { useEffect } from 'react';
import './LoadingScreen.css';

export default function LoadingScreen({ onLoadComplete }) {
    useEffect(() => {
        // Simula loading de 3 segundos
        const timer = setTimeout(() => {
            onLoadComplete();
        }, 3000);

        return () => clearTimeout(timer);
    }, [onLoadComplete]);

    return (
        <div className="loading-screen">
            <div className="loading-content">
                <img 
                    src="/icons/feather.png" 
                    alt="Loading" 
                    className="loading-icon" 
                />
                
                <div className="loading-dots">
                    <span className="dot"></span>
                    <span className="dot"></span>
                    <span className="dot"></span>
                </div>
            </div>
        </div>
    );
}