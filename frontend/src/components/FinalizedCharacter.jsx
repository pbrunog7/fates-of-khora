import './FinalizedCharacter.css';
import { useState } from 'react';
import CharacterSprite from "./CharacterSprite";
import { classes, provinces, elements, charms, items } from "../data/data";
import { 
    getBaseAttributes, 
    getBonuses, 
    ATTRIBUTES_LIST, 
    ATTRIBUTE_TOOLTIPS 
} from '../utils/characterUtils';

export default function FinalizedCharacter({ characterData, classChosen }) {
    const [hoveredAttribute, setHoveredAttribute] = useState(null);

    // Usa funções utilitárias importadas
    const baseAttributes = getBaseAttributes(characterData.class);
    const bonuses = getBonuses(characterData);

    // Busca ícone do item escolhido
    const getIcon = (type, name) => {
        let dataArray;
        switch(type) {
            case 'class': dataArray = classes; break;
            case 'province': dataArray = provinces; break;
            case 'element': dataArray = elements; break;
            case 'charm': dataArray = charms; break;
            case 'item': dataArray = items; break;
            default: return null;
        }
        
        const item = dataArray.find(i => i.name === name);
        return item ? `/icons/${item.icon}` : null;
    };

    return (
        <div className="finalized-character">
            {/* Box superior - Sprite e Nome */}
            <div className="character-header">
                <div className="sprite-container-finalized">
                    {classChosen && <CharacterSprite characterData={characterData} />}
                </div>
                <h1 className="character-name">{characterData.name}</h1>
            </div>

            {/* Boxes inferiores */}
            <div className="character-details">
                {/* Box esquerdo - Status */}
                <div className="status-box">
                    <h2>Status</h2>
                    
                    <div className="status-item">
                        {getIcon('class', characterData.class) && (
                            <img src={getIcon('class', characterData.class)} alt="Classe" className="item-icon" />
                        )}
                        <span className="status-label">Classe:</span>
                        <span className="status-value">{characterData.class}</span>
                    </div>

                    <div className="status-item">
                        {getIcon('province', characterData.province) && (
                            <img src={getIcon('province', characterData.province)} alt="Província" className="item-icon" />
                        )}
                        <span className="status-label">Província:</span>
                        <span className="status-value">{characterData.province}</span>
                    </div>

                    <div className="status-item">
                        {getIcon('element', characterData.element) && (
                            <img src={getIcon('element', characterData.element)} alt="Elemento" className="item-icon" />
                        )}
                        <span className="status-label">Elemento-Mestre:</span>
                        <span className="status-value">{characterData.element}</span>
                    </div>

                    <div className="status-item">
                        {getIcon('charm', characterData.charm) && (
                            <img src={getIcon('charm', characterData.charm)} alt="Amuleto" className="item-icon" />
                        )}
                        <span className="status-label">Amuleto:</span>
                        <span className="status-value">{characterData.charm}</span>
                    </div>

                    <div className="status-item">
                        {getIcon('item', characterData.item) && (
                            <img src={getIcon('item', characterData.item)} alt="Item" className="item-icon" />
                        )}
                        <span className="status-label">Item de Jornada:</span>
                        <span className="status-value">{characterData.item}</span>
                    </div>
                </div>

                {/* Box direito - Atributos */}
                <div className="attributes-box">
                    <h2>Atributos</h2>
                    
                    {ATTRIBUTES_LIST.map((attr) => (
                        <div 
                            key={attr.key}
                            className="attribute-row-finalized"
                            onMouseEnter={() => setHoveredAttribute(attr.key)}
                            onMouseLeave={() => setHoveredAttribute(null)}
                        >
                            <span className="attribute-label-finalized">{attr.label}:</span>
                            <span className="attribute-base-finalized">{baseAttributes[attr.key]}</span>
                            
                            {bonuses[attr.key] > 0 && (
                                <span className="attribute-bonus-finalized">+{bonuses[attr.key]}</span>
                            )}

                            {hoveredAttribute === attr.key && (
                                <span className="tooltip-finalized">
                                    {ATTRIBUTE_TOOLTIPS[attr.key]}
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}