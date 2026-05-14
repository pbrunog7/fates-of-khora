import './App.css';
import { useEffect, useState } from 'react';
import StartScreen from './pages/StartScreen';
import MainMenu from './pages/MainMenu';
import LoadingScreen from './pages/LoadingScreen';
import CharacterCustomization from './pages/CharacterCustomization';
import CharacterSlots from './pages/CharacterSlots';
import AudioControl from './components/AudioControl';
import audioManager from './utils/audioManager';
import { classes } from './data/data';
import { MUSIC, SFX } from './data/audioAssets';
import { AuthProvider } from './context/AuthContext';

function App() {
  const [characterData, setCharacterData] = useState({
    name: "",
    class:"",
    province:"",
    element:"",
    charm: "",
    item: "",
    strength: 0,
    defense: 0,
    intelligence: 0,
    spirit: 0,
    agility: 0
  });

  const [currentScreen, setCurrentScreen] = useState('start');
  const [loadingDestination, setLoadingDestination] = useState('game');
  
  const [gameStarted, setGameStarted] = useState(false);
  const [enabledTabs, setEnabledTabs] = useState({
    name: false,
    class: false,
    province: false,
    element: false,
    charm: false,
    item: false
  });
  const [nameConfirmed, setNameConfirmed] = useState(false);
  const [classChosen, setClassChosen] = useState(false);
  const [showRightPanel, setShowRightPanel] = useState(false);
  const [isFinalized, setIsFinalized] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);

  useEffect(() => {
    audioManager.loadMusic(MUSIC.MENU_THEME);
    
    audioManager.loadSFX('startClick', SFX.START_CLICK);
    audioManager.loadSFX('menuStart', SFX.MENU_START);
    audioManager.loadSFX('menuOpening', SFX.MENU_OPENING);
    audioManager.loadSFX('cancelButton', SFX.CANCEL_BUTTON);
    audioManager.loadSFX('hoverTab', SFX.HOVER_TAB);
    audioManager.loadSFX('hoverCard', SFX.HOVER_CARD);
    audioManager.loadSFX('cardConfirm', SFX.CARD_CONFIRM);
  }, []);

  useEffect(() => {
    if (characterData.class) {
      const selectedClass = classes.find(c => c.name === characterData.class);
      
      if (selectedClass) {
        const baseAttributes = selectedClass.attributes;
        
        setCharacterData(prev => ({
          ...prev,
          ...baseAttributes
        }));
        
        setClassChosen(true);
      }
    }
  }, [characterData.class]);

  useEffect(() => {
    if (gameStarted) {
      setEnabledTabs(prev => ({ ...prev, name: true }));
    }
  }, [gameStarted]);

  useEffect(() => {
    if (nameConfirmed) {
      setEnabledTabs(prev => ({ ...prev, class: true }));
      setShowRightPanel(true);
    }
  }, [nameConfirmed]);

  useEffect(() => {
    if (classChosen) {
      setEnabledTabs(prev => ({
        ...prev,
        province: true,
        element: true,
        charm: true,
        item: true
      }));
    }
  }, [classChosen]);

  const resetChoices = () => {
    setCharacterData(prev => ({
      ...prev,
      province: "",
      element: "",
      charm: "",
      item: ""
    }));
  };

  const resetEverything = () => {
    setCharacterData({
      name: "",
      class:"",
      province:"",
      element:"",
      charm: "",
      item: "",
      strength: 0,
      defense: 0,
      intelligence: 0,
      spirit: 0,
      agility: 0
    });
    setGameStarted(false);
    setEnabledTabs({
      name: false,
      class: false,
      province: false,
      element: false,
      charm: false,
      item: false
    });
    setNameConfirmed(false);
    setClassChosen(false);
    setShowRightPanel(false);
    setIsFinalized(false);
    setIsEditingName(false);
  };

  const handleStartScreenClick = () => {
    setCurrentScreen('menu');
  };

  const handleStartGame = () => {
    setLoadingDestination('slots');
    setCurrentScreen('loading');
  };

  const handleLoadComplete = () => {
    setCurrentScreen(loadingDestination);
  };

  const handleCreateCharacter = () => {
    resetEverything();
    setCurrentScreen('game');
  };

  const handleSaveComplete = () => {
    resetEverything();
    setCurrentScreen('slots');
  };

  const handleBackToMenu = () => {
    setCurrentScreen('menu');
  };

  const handleBackToSlotsFromCreation = () => {
    resetEverything();
    setCurrentScreen('slots');
  };

  const renderScreen = () => {
    switch(currentScreen) {
      case 'start':
        return <StartScreen onStart={handleStartScreenClick} />;
      
      case 'menu':
        return <MainMenu onStartGame={handleStartGame} />;
      
      case 'loading':
        return <LoadingScreen onLoadComplete={handleLoadComplete} />;
      
      case 'slots':
        return (
          <CharacterSlots 
            onCreateNew={handleCreateCharacter}
            onBackToMenu={handleBackToMenu}
          />
        );
      
      case 'game':
        return (
          <CharacterCustomization 
            characterData={characterData}
            setCharacterData={setCharacterData}
            gameStarted={gameStarted}
            setGameStarted={setGameStarted}
            enabledTabs={enabledTabs}
            nameConfirmed={nameConfirmed}
            setNameConfirmed={setNameConfirmed}
            classChosen={classChosen}
            resetChoices={resetChoices}
            showRightPanel={showRightPanel}
            isFinalized={isFinalized}
            setIsFinalized={setIsFinalized}
            resetEverything={resetEverything}
            isEditingName={isEditingName}
            setIsEditingName={setIsEditingName}
            onSaveComplete={handleSaveComplete}
            onBackToSlots={handleBackToSlotsFromCreation}
          />
        );
      
      default:
        return <StartScreen onStart={handleStartScreenClick} />;
    }
  };
  
  return (
    <AuthProvider>
      <AudioControl />
      {renderScreen()}
    </AuthProvider>
  );
}

export default App;