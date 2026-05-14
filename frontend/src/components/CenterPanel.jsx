import './CenterPanel.css';
import { useState, useEffect } from "react";
import { classes, provinces, elements, charms, items } from "../data/data";
import ConfirmModal from '../components/ConfirmModal';
import audioManager from '../utils/audioManager';

const tabConfig = {
    "class": {
        title: "Classe",
        data: classes,
        field: "class"
    },
    "province": {
        title: "Província",
        data: provinces,
        field: "province"
    },
    "element": {
        title: "Elemento-Mestre",
        data: elements,
        field: "element"
    },
    "charm": {
        title: "Amuleto de nascimento",
        data: charms,
        field: "charm"
    },
    "item": {
        title: "Item de jornada",
        data: items,
        field: "item"
    }
}

export default function CenterPanel({ 
    characterData, 
    setCharacterData, 
    activeTab,
    nameConfirmed,
    setNameConfirmed,
    isEditingName,
    setIsEditingName,
    setActiveTab
}) {
    const [selectedItems, setSelectedItems] = useState({
        class: null,
        province: null,
        element: null,
        charm: null,
        item: null
    });
    
    const [showCards, setShowCards] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [pendingClass, setPendingClass] = useState(null);

    const playHoverSound = () => {
        audioManager.playSFX('hoverCard', 0.3);
    };

    const playClickSound = () => {
        audioManager.playSFX('cardConfirm', 0.2);
    };

    // Força ir para aba nome ao editar
    useEffect(() => {
        if (isEditingName) {
            setActiveTab("name");
        }
    }, [isEditingName, setActiveTab]);

    useEffect(() => {
        setShowCards(false);
        const timer = setTimeout(() => {
            setShowCards(true);
        }, 50);
        
        return () => clearTimeout(timer);
    }, [activeTab]);

    useEffect(() => {
        if (activeTab && tabConfig[activeTab]) {
            const currentValue = characterData[tabConfig[activeTab].field];
            if (currentValue) {
                const selectedChoice = tabConfig[activeTab].data.find(
                    item => item.name === currentValue
                );
                if (selectedChoice) {
                    setSelectedItems(prev => ({
                        ...prev,
                        [activeTab]: selectedChoice.id
                    }));
                }
            } else {
                setSelectedItems(prev => ({
                    ...prev,
                    [activeTab]: null
                }));
            }
        }
    }, [activeTab, characterData]);

    const hasOtherChoices = () => {
        return characterData.province || 
               characterData.element || 
               characterData.charm || 
               characterData.item;
    };

    const handleClassSelection = (className) => {
        if (characterData.class && hasOtherChoices()) {
            setPendingClass(className);
            setShowModal(true);
        } else {
            audioManager.playSFX('menuOpening', 0.2);
            
            setCharacterData({
                ...characterData,
                class: className
            });
            setSelectedItems(prev => ({
                ...prev,
                class: classes.find(c => c.name === className).id
            }));
        }
    };

    const confirmClassChange = () => {
        setCharacterData(prev => ({
            ...prev,
            class: pendingClass,
            province: "",
            element: "",
            charm: "",
            item: ""
        }));
        
        setSelectedItems({
            class: classes.find(c => c.name === pendingClass).id,
            province: null,
            element: null,
            charm: null,
            item: null
        });
        
        setShowModal(false);
        setPendingClass(null);
    };

    const cancelClassChange = () => {
        setShowModal(false);
        setPendingClass(null);
    };

    return (
        <section className="center-panel slide-in">
            {/* Modal de confirmação usando componente reutilizável */}
            <ConfirmModal
                isOpen={showModal}
                title="Trocar de Classe?"
                message="Ao trocar de classe, todas as suas escolhas de Província, Elemento-Mestre, Amuleto de Nascimento e Item de Jornada serão resetadas, assim como seus pontos de atributo."
                warningMessage="Deseja continuar?"
                confirmText="Confirmar"
                cancelText="Cancelar"
                onConfirm={confirmClassChange}
                onCancel={cancelClassChange}
            />

            {activeTab === "name" && (
                <div className="slide-in">
                    <h2>Nome do personagem</h2>
                    
                    <div className="name-input-container">
                        <input
                            type="text"
                            value={characterData.name}
                            placeholder="Digite o nome do personagem."
                            maxLength={20}
                            onChange={(e) =>
                                setCharacterData({
                                    ...characterData,
                                    name: e.target.value
                                })
                            }
                            disabled={nameConfirmed}
                        />
                        
                        <span className="character-counter">
                            {characterData.name.length}/20
                        </span>
                    </div>
                    
                    <div className="name-buttons">
                        <button 
                            className="confirm-button"
                            onClick={() => {
                                if (characterData.name.trim() !== "") {
                                    audioManager.playSFX('menuOpening', 0.2);
                                    
                                    setNameConfirmed(true);
                                    setIsEditingName(false);
                                }
                            }}
                            disabled={characterData.name.trim() === "" || nameConfirmed}
                        >
                            {nameConfirmed ? "Nome Confirmado ✓" : "Confirmar Nome"}
                        </button>
                        
                        {nameConfirmed && (
                            <button 
                                className="edit-name-button"
                                onClick={() => {
                                    setNameConfirmed(false);
                                    setIsEditingName(true);
                                }}
                            >
                                Editar Nome
                            </button>
                        )}
                    </div>
                </div>
            )}
            
            {activeTab && tabConfig[activeTab] && (
                <div>
                    <h2>{tabConfig[activeTab].title}</h2>
                    <div className={`cards-container ${showCards ? 'cards-slide-in' : ''}`}>
                        {tabConfig[activeTab].data.map((choice) => (
                            <div
                                key={choice.id}
                                className="card"
                                onMouseEnter={playHoverSound}
                                onClick={() => {
                                    if (activeTab !== "class") {
                                        playClickSound();
                                    }
                                    
                                    if (activeTab === "class") {
                                        handleClassSelection(choice.name);
                                    } else {
                                        setCharacterData({
                                            ...characterData,
                                            [tabConfig[activeTab].field]: choice.name                                        
                                        });
                                        setSelectedItems(prev => ({
                                            ...prev,
                                            [activeTab]: choice.id
                                        }));
                                    }
                                }}
                            >
                                <img src={`/icons/${choice.icon}`} alt={choice.name} />
                                <p>{choice.name}</p>

                                {selectedItems[activeTab] === choice.id && (
                                    <div className="card-description">
                                        <p>{choice.description}</p>
                                        
                                        {choice.bonusinfo && (
                                            <>
                                                <div className="bonus-divider"></div>
                                                <p className="bonus-info">{choice.bonusinfo}</p>
                                            </>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

        </section>
    );
}