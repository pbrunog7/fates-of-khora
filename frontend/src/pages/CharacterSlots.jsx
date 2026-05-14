/**
 * CharacterSlots.jsx - Tela de gerenciamento de personagens
 * Mostra 3 slots: vazios (criar) ou preenchidos (visualizar/excluir)
 */

import { useState, useEffect } from 'react';
import './CharacterSlots.css';
import FinalizedCharacter from '../components/FinalizedCharacter';
import CharacterSprite from '../components/CharacterSprite';
import ConfirmModal from '../components/ConfirmModal';
import audioManager from '../utils/audioManager';
import { useAuth } from '../context/AuthContext';
import { MUSIC } from '../data/audioAssets';
import { characterAPI } from '../utils/api';
import useFadeTransition from '../hooks/useFadeTransition';
import backgroundImage from '../assets/background.png';

export default function CharacterSlots({ 
    onCreateNew,
    onBackToMenu
}) {
    useAuth();
    const [characters, setCharacters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCharacter, setSelectedCharacter] = useState(null);
    const [error, setError] = useState('');
    
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [characterToDelete, setCharacterToDelete] = useState(null);
    
    // Hook customizado para fade in/out
    const { isFadingIn, isFadingOut, triggerFadeOut } = useFadeTransition();

    // Carrega e toca música ao montar
    useEffect(() => {
        if (!audioManager.isMusicPlaying) {
            audioManager.loadMusic(MUSIC.CREATION_THEME);
            audioManager.playMusicWithDelay(300, 2000);
        }
    }, []);

    // Carrega personagens ao montar
    useEffect(() => {
        loadCharacters();
    }, []);

    /**
     * Carrega personagens do usuário logado
     */
    const loadCharacters = async () => {
        setLoading(true);
        setError('');
        
        try {
            const response = await characterAPI.getAll();
            setCharacters(response.data.characters || []);
        } catch (error) {
            console.error('Erro ao carregar personagens:', error);
            setError('Erro ao carregar personagens');
        } finally {
            setLoading(false);
        }
    };

    /**
     * Abre modal de confirmação de exclusão
     */
    const handleDeleteClick = (character) => {
        audioManager.playSFX('hoverCard', 0.3);
        setCharacterToDelete(character);
        setShowDeleteModal(true);
    };

    /**
     * Cancela exclusão
     */
    const handleCancelDelete = () => {
        setShowDeleteModal(false);
        setCharacterToDelete(null);
    };

    /**
     * Confirma e executa exclusão
     */
    const handleConfirmDelete = async () => {
        if (!characterToDelete) return;

        try {
            await characterAPI.delete(characterToDelete.id);
            
            setShowDeleteModal(false);
            setCharacterToDelete(null);
            
            // Recarrega lista de personagens
            loadCharacters();
        } catch (error) {
            console.error('Erro ao excluir personagem:', error);
            setError('Erro ao excluir personagem');
        }
    };

    /**
     * Visualiza personagem em tela cheia
     */
    const handleView = (character) => {
        audioManager.playSFX('cardConfirm', 0.4);
        setSelectedCharacter(character);
    };

    /**
     * Fecha visualização
     */
    const handleCloseView = () => {
        audioManager.playSFX('cancelButton', 0.4);
        setSelectedCharacter(null);
    };

    /**
     * Criar novo personagem com fade-out
     */
    const handleCreateNew = async () => {
        audioManager.playSFX('menuOpening', 0.2);
        
        await triggerFadeOut(100);
        
        onCreateNew();
    };

    /**
     * Volta ao menu principal
     */
    const handleBackToMenu = async () => {
        audioManager.playSFX('cancelButton', 0.4);
        await audioManager.fadeOutMusic(800);
        onBackToMenu();
    };

    /**
     * Toca som ao passar mouse em card
     */
    const handleCardHover = () => {
        audioManager.playSFX('hoverCard', 0.3);
    };

    // Renderiza visualização fullscreen se personagem selecionado
    if (selectedCharacter) {
        return (
            <div className="character-view-fullscreen">
                <h1>
                    <img src="/icons/feather.png" alt="Ícone criar personagem" className="h1-icon" />
                    VISUALIZAR PERSONAGEM
                </h1>
                <div className="view-content">
                    <FinalizedCharacter 
                        characterData={selectedCharacter}
                        classChosen={true}
                    />
                    <button 
                        className="back-button"
                        onClick={handleCloseView}
                    >
                        Voltar aos Personagens
                    </button>
                </div>
            </div>
        );
    }

    // Renderiza tela principal de slots
    return (
        <div className={`character-slots-wrapper ${isFadingOut ? 'fade-out' : ''} ${isFadingIn ? 'fade-in' : ''}`}>
            <h1>
                <img src="/icons/feather.png" alt="Ícone criar personagem" className="h1-icon" />
                SELECIONE SEU PERSONAGEM
            </h1>
            
            <main 
                className="character-slots-main"
                style={{ backgroundImage: `url(${backgroundImage})` }}
            >
                {loading ? (
                    <p className="loading-text">Carregando personagens...</p>
                ) : error ? (
                    <p className="error-text">{error}</p>
                ) : (
                    <div className="slots-container">
                        {[0, 1, 2].map((slotIndex) => {
                            const character = characters[slotIndex];

                            // Slot vazio
                            if (!character) {
                                return (
                                    <div 
                                        key={slotIndex} 
                                        className="character-slot empty-slot"
                                        onMouseEnter={handleCardHover}
                                    >
                                        <div className="empty-slot-content">
                                            <p className="slot-number">Slot {slotIndex + 1}</p>
                                            <p className="empty-text">Vazio</p>
                                            <button 
                                                className="create-button"
                                                onClick={handleCreateNew}
                                            >
                                                + Criar Personagem
                                            </button>
                                        </div>
                                    </div>
                                );
                            }

                            // Slot preenchido
                            return (
                                <div 
                                    key={character.id} 
                                    className="character-slot filled-slot"
                                    onMouseEnter={handleCardHover}
                                >
                                    <div className="slot-header">
                                        <p className="slot-number">Slot {slotIndex + 1}</p>
                                    </div>

                                    <div className="character-preview">
                                        <div className="sprite-container-slot">
                                            <CharacterSprite characterData={character} />
                                        </div>
                                        
                                        <div className="character-info-slot">
                                            <h3>{character.name}</h3>
                                            <p>Classe: <span>{character.class}</span></p>
                                            <p>Província: <span>{character.province}</span></p>
                                        </div>
                                    </div>

                                    <div className="slot-buttons">
                                        <button 
                                            className="view-button"
                                            onClick={() => handleView(character)}
                                        >
                                            Visualizar
                                        </button>
                                        <button 
                                            className="delete-button"
                                            onClick={() => handleDeleteClick(character)}
                                        >
                                            Excluir
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                <button 
                    className="back-to-menu-button"
                    onClick={handleBackToMenu}
                >
                    Voltar ao Menu
                </button>
            </main>

            {/* Modal de confirmação de exclusão */}
            <ConfirmModal
                isOpen={showDeleteModal}
                title="Excluir Personagem?"
                message={`Tem certeza que deseja excluir`}
                highlightText={characterToDelete?.name}
                warningMessage="Esta ação não pode ser desfeita."
                confirmText="Confirmar"
                cancelText="Cancelar"
                onConfirm={handleConfirmDelete}
                onCancel={handleCancelDelete}
            />
        </div>
    );
}