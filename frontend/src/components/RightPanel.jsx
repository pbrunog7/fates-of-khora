import './RightPanel.css';
import { useState } from 'react';
import CharacterSprite from "./CharacterSprite";
import { 
    getBaseAttributes, 
    getBonuses, 
    ATTRIBUTES_LIST, 
    ATTRIBUTE_TOOLTIPS 
} from '../utils/characterUtils';

export default function RightPanel({ characterData, classChosen }) {
    const [hoveredAttribute, setHoveredAttribute] = useState(null);
    
    // Usa funções utilitárias importadas
    const baseAttributes = getBaseAttributes(characterData.class);
    const bonuses = getBonuses(characterData);
    
    return (
        <section className='right-panel slide-in'>
            <div className="content-top">
                <h2>Status do personagem</h2>            
                <p>Nome: <span className='data-color'>{characterData.name}</span></p>
                <p>Classe: <span className='data-color'>{characterData.class}</span></p>
                <p>Província: <span className='data-color'>{characterData.province}</span></p>
                <p>Elemento-Mestre: <span className='data-color'>{characterData.element}</span></p>
                <p>Amuleto de nascimento: <span className='data-color'>{characterData.charm}</span></p>
                <p>Item de jornada: <span className='data-color'>{characterData.item}</span></p>
                
                {characterData.class && (
                    <div>
                        <h3>Atributos:</h3>
                        {ATTRIBUTES_LIST.map((attr) => (
                            <div 
                                key={attr.key}
                                className="attribute-row"
                                onMouseEnter={() => setHoveredAttribute(attr.key)}
                                onMouseLeave={() => setHoveredAttribute(null)}
                            >
                                <span className="attribute-label">{attr.label}:</span>
                                <span className="attribute-base">{baseAttributes[attr.key]}</span>
                                
                                {/* Mostra bônus apenas se for maior que 0 */}
                                {bonuses[attr.key] > 0 && (
                                    <span className="attribute-bonus">+{bonuses[attr.key]}</span>
                                )}

                                {hoveredAttribute === attr.key && (
                                    <span className="tooltip">
                                        {ATTRIBUTE_TOOLTIPS[attr.key]}
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
            
            {classChosen && (
                <div className="canvas-container">
                    <CharacterSprite characterData={characterData} />
                </div>
            )}
        </section>
    );
}