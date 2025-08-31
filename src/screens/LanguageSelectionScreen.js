import React from 'react';
import { View, Text, StyleSheet, Dimensions, StatusBar, Image, TouchableOpacity } from 'react-native';
import { Colors } from '../styles/colors';

const { width, height } = Dimensions.get('window');

export default function LanguageSelectionScreen({ onNext, onPrevious }) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      
      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={onPrevious}>
        <Text style={styles.backArrow}>←</Text>
      </TouchableOpacity>
      
      {/* Header with app name */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Krishisetu</Text>
      </View>
      
      {/* Main illustration area */}
      <View style={styles.illustrationContainer}>
        <Image 
          source={require('../../assets/image-2.png')} 
          style={styles.farmerImage}
          resizeMode="contain"
        />
      </View>
      
      {/* Bottom content */}
      <View style={styles.bottomContent}>
        <Text style={styles.appTitle}>Krishisetu</Text>
        <Text style={styles.subtitle}>
          Empowering You, Transforming Lives
        </Text>
        
        {/* Language Selection Button */}
        <TouchableOpacity 
          style={styles.languageButton} 
          onPress={onNext}
        >
          <Text style={styles.languageButtonText}>Select Language</Text>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>
      </View>
      
      {/* Bottom indicator */}
      <View style={styles.bottomIndicator} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  backButton: {
    position: 'absolute',
    top: 60,
    left: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  backArrow: {
    fontSize: 24,
    color: '#2C3E50',
    fontWeight: '600',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  illustrationContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  farmerImage: {
    width: width * 0.9,
    height: width * 0.7,
    maxWidth: 400,
    maxHeight: 320,
  },
  bottomContent: {
    paddingHorizontal: 40,
    paddingBottom: 80,
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
  },
  languageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.gray[300],
    borderRadius: 25,
    paddingHorizontal: 24,
    paddingVertical: 16,
    minWidth: 200,
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  languageButtonText: {
    fontSize: 16,
    color: Colors.text.secondary,
    fontWeight: '400',
  },
  chevron: {
    fontSize: 20,
    color: Colors.text.secondary,
    fontWeight: '300',
  },
  bottomIndicator: {
    width: 134,
    height: 5,
    backgroundColor: Colors.text.secondary,
    borderRadius: 2.5,
    alignSelf: 'center',
    marginBottom: 20,
    opacity: 0.3,
  },
});
