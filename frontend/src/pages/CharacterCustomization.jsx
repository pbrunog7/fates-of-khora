/**
 * CharacterCustomization.jsx - Tela de criação/edição de personagem
 * Gerencia fluxo completo: Nome → Classe → Província → Elemento → Amuleto → Item → Finalizar
 */

import { useState } from "react";
import './CharacterCustomization.css';
import Header from "../components/Header";
import LeftPanel from "../components/LeftPanel";
import CenterPanel from "../components/CenterPanel";
import RightPanel from "../components/RightPanel";
import Footer from "../components/Footer";
import FinalizedCharacter from "../components/FinalizedCharacter";
import ConfirmModal from "../components/ConfirmModal";
import audioManager from '../utils/audioManager';
import useFadeTransition from '../hooks/useFadeTransition';
import backgroundImage from '../assets/background.png';
import { useAuth } from '../context/AuthContext';
import { characterAPI } from '../utils/api';

export default function CharacterCustomization({ 
    characterData, 
    setCharacterData, 
    gameStarted,
    setGameStarted,
    enabledTabs,
    nameConfirmed,
    setNameConfirmed,
    classChosen,
    resetChoices,
    showRightPanel,
    isFinalized,
    setIsFinalized,
    isEditingName,
    setIsEditingName,
    onSaveComplete,
    onBackToSlots
}) {
    const [activeTab, setActiveTab] = useState(null);
    const [isSaving, setIsSaving] = useState(false);
    const [saveError, setSaveError] = useState('');
    const [showBackModal, setShowBackModal] = useState(false);
    
    useAuth();
    
    // Hook customizado para fade in/out
    const { isFadingIn, isFadingOut, triggerFadeOut } = useFadeTransition();

   /**
    * Inicia a customização (remove overlay "Clique para começar")
    * Toca SFX de feedback e mostra o LeftPanel
    */
    const handleStartGame = () => {
        audioManager.playSFX('menuOpening', 0.2);
        setGameStarted(true);
    };

    /**
     * Salva personagem no backend
     */
    const handleSaveCharacter = async () => {
        setIsSaving(true);
        setSaveError('');
        
        try {
            const response = await characterAPI.create({
                name: characterData.name,
                class: characterData.class,
                province: characterData.province,
                element: characterData.element,
                charm: characterData.charm,
                item: characterData.item,
                strength: characterData.strength,
                defense: characterData.defense,
                intelligence: characterData.intelligence,
                spirit: characterData.spirit,
                agility: characterData.agility
            });

            console.log('✅ Personagem salvo:', response.data);
            
            audioManager.playSFX('menuOpening', 0.2);
            
            // Fade-out antes de sair
            await triggerFadeOut(300);
            
            onSaveComplete();
            
        } catch (error) {
            console.error('❌ Erro ao salvar:', error);
            
            const errorMsg = error.response?.data?.error || 'Erro ao salvar personagem';
            setSaveError(errorMsg);
            
            audioManager.playSFX('cancelButton', 0.3);
        } finally {
            setIsSaving(false);
        }
    };

    /**
     * Abre modal de confirmação para voltar
     */
    const handleBackClick = () => {
        setShowBackModal(true);
    };

    /**
     * Cancela ação de voltar
     */
    const handleCancelBack = () => {
        setShowBackModal(false);
    };

    /**
     * Confirma e executa volta aos slots
     */
    const handleConfirmBack = async () => {
        setShowBackModal(false);
        
        // Fade-out antes de voltar
        await triggerFadeOut(100);
        
        if (onBackToSlots) {
            onBackToSlots();
        }
    };

    /**
     * Verifica se todas as escolhas foram feitas
     */
    const allChoicesMade = 
        characterData.name &&
        characterData.class &&
        characterData.province &&
        characterData.element &&
        characterData.charm &&
        characterData.item;

    return (
        <div className={`customization-wrapper ${isFadingOut ? 'fade-out' : ''} ${isFadingIn ? 'fade-in' : ''}`}>
            
            {/* Tela de customização */}
            {!isFinalized ? (
                <>
                    <Header />
                    
                    <main 
                        className='character-creation'
                        style={{ backgroundImage: `url(${backgroundImage})` }}
                    >
                        {/* Overlay inicial "Clique para começar" */}
                        {!gameStarted ? (
                            <div 
                                className="start-overlay" 
                                onClick={handleStartGame}
                            >
                                <p>Clique para começar</p>
                            </div>
                        ) : (
                            <LeftPanel
                                activeTab={activeTab}
                                setActiveTab={setActiveTab}
                                enabledTabs={enabledTabs}
                                characterData={characterData}
                                allChoicesMade={allChoicesMade}
                                setIsFinalized={setIsFinalized}
                                isEditingName={isEditingName}
                            />
                        )}

                        {/* Painel central com opções */}
                        {activeTab && (
                            <CenterPanel
                                activeTab={activeTab}
                                characterData={characterData}
                                setCharacterData={setCharacterData}
                                nameConfirmed={nameConfirmed}
                                setNameConfirmed={setNameConfirmed}
                                resetChoices={resetChoices}
                                isEditingName={isEditingName}
                                setIsEditingName={setIsEditingName}
                                setActiveTab={setActiveTab}
                            />
                        )}

                        {/* Painel direito com preview */}
                        {showRightPanel && (
                            <RightPanel
                                characterData={characterData}
                                classChosen={classChosen}
                            />
                        )}
                    </main>
                    
                    <Footer 
                        activeTab={activeTab}
                        onBackToSlots={handleBackClick}
                    />
                </>
            ) : (
                /* Tela de finalização */
                <>
                    <div className="finalized-screen">
                        <FinalizedCharacter 
                            characterData={characterData}
                            classChosen={classChosen}
                        />
                    </div>
                    
                    <div className="finalized-buttons">
                        <button 
                            className="journey-button"
                            onClick={handleSaveCharacter}
                            disabled={isSaving}
                        >
                            {isSaving ? 'Salvando...' : 'Salvar Personagem'}
                        </button>
                        
                        <button 
                            className="reset-button" 
                            onClick={() => {
                                audioManager.playSFX('cancelButton', 0.3);
                                setIsFinalized(false);
                                setSaveError('');
                            }}
                            disabled={isSaving}
                        >
                            Voltar à Personalização
                        </button>
                    </div>
                    
                    {saveError && (
                        <p className="save-error-message">{saveError}</p>
                    )}
                </>
            )}

            {/* Modal de confirmação para voltar */}
            <ConfirmModal
                isOpen={showBackModal}
                title="Voltar aos Personagens?"
                message="Tem certeza que deseja voltar?"
                warningMessage="O personagem não será salvo."
                confirmText="Confirmar"
                cancelText="Cancelar"
                onConfirm={handleConfirmBack}
                onCancel={handleCancelBack}
            />
        </div>
    );
}