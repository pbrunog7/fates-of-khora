import './Footer.css';
import audioManager from '../utils/audioManager';

const footerMessages = {
    "name": "Digite o nome do seu personagem",
    "class": "Selecione a classe de acordo com seu estilo de jogo.",
    "province": "Escolha a origem do personagem. Acrescenta 5 pontos de atributo.",
    "element": "Elemento que define afinidades. Acrescenta 3 pontos de atributo.",
    "charm": "Selecione o objeto. Acrescenta 1 ponto de atributo.",
    "item": "Escolha um objeto. Possui uma função específica no jogo."
};

export default function Footer({ activeTab, onBackToSlots }) {
    const handleBackClick = () => {
        if (onBackToSlots) {
            audioManager.playSFX('hoverCard', 0.3);
            onBackToSlots();
        }
    };

    return (
        <footer>
            <section className="footer-content">
                <div className="footer-message">
                    {!activeTab && <p>Clique com o botão esquerdo do mouse para selecionar as opções. Posicione o cursor sobre os atributos para mais informações.</p>}
                    {activeTab && <p>{footerMessages[activeTab]}</p>}
                </div>

                {/* Botão Voltar aos Personagens */}
                {onBackToSlots && (
                    <button 
                        className="footer-back-button"
                        onClick={handleBackClick}
                    >
                        Voltar aos Personagens
                    </button>
                )}
            </section>
        </footer>
    );
}