import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import IntroScreen from './src/screens/IntroScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import LocationAccessScreen from './src/screens/LocationAccessScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import LanguageSelectionScreen from './src/screens/LanguageSelectionScreen';
import CommunityScreen from './src/screens/CommunityScreen';
import AgricredScreen from './src/screens/AgricredScreen';
import MandiLinkScreen from './src/screens/MandiLinkScreen';
import KisanAlertScreen from './src/screens/KisanAlertScreen';
import ChatScreen from './src/screens/ChatScreen';

export default function App() {
  const [currentScreenIndex, setCurrentScreenIndex] = useState(0); // Start with welcome screen
  const [currentTab, setCurrentTab] = useState('community');
  
  const screens = [
    'welcome',      // Screen 1 - Welcome farmer
    'language',     // Screen 2 - Language selection
    'intro',        // Screen 3 - Krishisetu intro
    'login',        // Screen 4 - Login
    'register',     // Screen 5 - Register  
    'location',     // Screen 6 - Location access
    'main',         // Screen 7 - Main App with tabs
  ];
  
  const goToNextScreen = () => {
    if (currentScreenIndex < screens.length - 1) {
      setCurrentScreenIndex(currentScreenIndex + 1);
    }
  };
  
  const goToPreviousScreen = () => {
    if (currentScreenIndex > 0) {
      setCurrentScreenIndex(currentScreenIndex - 1);
    }
  };

  const goToScreen = (screenName) => {
    const screenIndex = screens.indexOf(screenName);
    if (screenIndex !== -1) {
      setCurrentScreenIndex(screenIndex);
    }
  };

  const handleTabPress = (tabName) => {
    setCurrentTab(tabName);
  };
  
  const renderMainScreen = () => {
    switch(currentTab) {
      case 'community':
        return <CommunityScreen onTabPress={handleTabPress} />;
      case 'agricred':
        return <AgricredScreen onTabPress={handleTabPress} />;
      case 'mandilink':
        return <MandiLinkScreen onTabPress={handleTabPress} />;
      case 'kisanalert':
        return <KisanAlertScreen onTabPress={handleTabPress} />;
      case 'chat':
        return <ChatScreen onTabPress={handleTabPress} />;
      default:
        return <CommunityScreen onTabPress={handleTabPress} />;
    }
  };
  
  const renderScreen = () => {
    const currentScreen = screens[currentScreenIndex];
    
    switch(currentScreen) {
      case 'welcome':
        return <WelcomeScreen onNext={goToNextScreen} />;
      case 'language':
        return <LanguageSelectionScreen onNext={goToNextScreen} onPrevious={goToPreviousScreen} />;
      case 'intro':
        return <IntroScreen onLogin={() => goToScreen('login')} onRegister={() => goToScreen('register')} />;
      case 'login':
        return <LoginScreen onNext={() => goToScreen('location')} onBack={() => goToScreen('intro')} />;
      case 'register':
        return <RegisterScreen onNext={() => goToScreen('location')} onBack={() => goToScreen('intro')} />;
      case 'location':
        return <LocationAccessScreen onNext={goToNextScreen} onSkip={goToNextScreen} />;
      case 'main':
        return renderMainScreen();
      default:
        return <WelcomeScreen onNext={goToNextScreen} />;
    }
  };

  return (
    <>
      {renderScreen()}
      <StatusBar style="dark" />
    </>
  );
}
