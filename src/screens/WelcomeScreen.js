import React from 'react';
import { View, Text, StyleSheet, Dimensions, StatusBar, Image, TouchableOpacity } from 'react-native';
import { Colors } from '../styles/colors';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen({ onNext }) {
  return (
    <TouchableOpacity style={styles.container} onPress={onNext} activeOpacity={1}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      
      {/* Header with app name */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Krishisetu</Text>
      </View>
      
      {/* Main illustration area */}
      <View style={styles.illustrationContainer}>
        <Image 
          source={require('../../assets/image-1.png')} 
          style={styles.farmerImage}
          resizeMode="contain"
        />
      </View>
      
      {/* Bottom content */}
      <View style={styles.bottomContent}>
        <Text style={styles.appTitle}>Krishisetu</Text>
        <Text style={styles.subtitle}>
          Empowering Farmers, Building Prosperity,{'\n'}
          One Harvest at a Time
        </Text>
      </View>
      
      {/* Bottom indicator */}
      <View style={styles.bottomIndicator} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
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
    width: width * 0.8,
    height: width * 0.6,
    maxWidth: 350,
    maxHeight: 280,
  },
  bottomContent: {
    paddingHorizontal: 40,
    paddingBottom: 60,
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
