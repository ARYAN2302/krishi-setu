import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import WelcomeScreen from './src/screens/WelcomeScreen';
import LanguageSelectionScreen from './src/screens/LanguageSelectionScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('welcome'); // 'welcome' or 'language'
  
  // You can change this to switch between screens for demo
  // Change 'welcome' to 'language' to see the second screen
  const screenToShow = 'language'; // Change this value to switch screens
  
  const renderScreen = () => {
    switch(screenToShow) {
      case 'welcome':
        return <WelcomeScreen onNext={() => setCurrentScreen('language')} />;
      case 'language':
        return <LanguageSelectionScreen onBack={() => setCurrentScreen('welcome')} />;
      default:
        return <WelcomeScreen onNext={() => setCurrentScreen('language')} />;
    }
  };

  return (
    <>
      {renderScreen()}
      <StatusBar style="dark" />
    </>
  );
}
