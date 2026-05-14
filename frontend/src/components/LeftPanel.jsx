import './LeftPanel.css';
import audioManager from '../utils/audioManager';

export default function LeftPanel({ 
  activeTab, 
  setActiveTab, 
  enabledTabs, 
  characterData,
  allChoicesMade,
  setIsFinalized,
  isEditingName,
}) {
    const playHoverSound = () => {
        audioManager.playSFX('hoverTab', 0.3);
    };

    const playClickSound = () => {
        audioManager.playSFX('cardConfirm', 0.3);
    };
    
    const isTabFilled = (tabName) => {
        const fieldMap = {
            name: characterData.name,
            class: characterData.class,
            province: characterData.province,
            element: characterData.element,
            charm: characterData.charm,
            item: characterData.item
        };
        
        const value = fieldMap[tabName];
        return value !== "" && value !== undefined && value !== null;
    };

    const getTabClass = (tabName) => {
        let classes = "tab-item";
        
        if (isEditingName && tabName !== "name") {
            classes += " tab-disabled";
        }
        else if (!enabledTabs[tabName]) {
            classes += " tab-disabled";
        }
        else if (activeTab === tabName) {
            classes += " tab-active";
        }
        else if (isTabFilled(tabName)) {
            classes += " tab-filled";
        }
        
        return classes;
    };

    const handleTabClick = (tabName) => {
        if (isEditingName && tabName !== "name") {
            return;
        }
        
        if (enabledTabs[tabName]) {
            if (tabName === "name") {
                playClickSound();
            }
            setActiveTab(tabName);
        }
    };

    const handleTabHover = (tabName) => {
        if (isEditingName && tabName !== "name") {
            return;
        }
        
        if (enabledTabs[tabName]) {
            playHoverSound();
        }
    };

    return (
        <section className="left-panel">
            <div>
                <ul>
                    <li 
                        className={getTabClass("name")}
                        onClick={() => handleTabClick("name")}
                        onMouseEnter={() => handleTabHover("name")}
                    >
                        Nome
                    </li>
                    <li 
                        className={getTabClass("class")}
                        onClick={() => handleTabClick("class")}
                        onMouseEnter={() => handleTabHover("class")}
                    >
                        Classe
                    </li>
                    <li 
                        className={getTabClass("province")}
                        onClick={() => handleTabClick("province")}
                        onMouseEnter={() => handleTabHover("province")}
                    >
                        Província
                    </li>
                    <li 
                        className={getTabClass("element")}
                        onClick={() => handleTabClick("element")}
                        onMouseEnter={() => handleTabHover("element")}
                    >
                        Elemento-Mestre
                    </li>
                    <li 
                        className={getTabClass("charm")}
                        onClick={() => handleTabClick("charm")}
                        onMouseEnter={() => handleTabHover("charm")}
                    >
                        Amuleto de nascimento
                    </li>
                    <li 
                        className={getTabClass("item")}
                        onClick={() => handleTabClick("item")}
                        onMouseEnter={() => handleTabHover("item")}
                    >
                        Item de jornada
                    </li>
                </ul>

                {allChoicesMade && !isEditingName && (
                    <button 
                        className="finalize-button"
                        onClick={() => {
                            audioManager.playSFX('menuOpening', 0.2);
                            setIsFinalized(true);
                        }}
                    >
                        Finalizar Personagem
                    </button>
                )}
            </div>            
        </section>
    );
}