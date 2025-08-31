import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Dimensions, 
  StatusBar, 
  Image, 
  TouchableOpacity 
} from 'react-native';

const { width, height } = Dimensions.get('window');

export default function IntroScreen({ onLogin, onRegister }) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      
      {/* Illustration */}
      <View style={styles.illustrationContainer}>
        <View style={styles.illustrationBackground}>
          <View style={styles.placeholderIllustration}>
            <Text style={styles.placeholderText}>🌱</Text>
            <Text style={styles.placeholderSubtext}>Financial Growth</Text>
          </View>
        </View>
      </View>
      
      {/* App Title */}
      <View style={styles.titleContainer}>
        <Text style={styles.appName}>Krishisetu</Text>
        <Text style={styles.tagline}>Empower Your Financial Journey</Text>
      </View>
      
      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.registerButton} onPress={onRegister}>
          <Text style={styles.registerButtonText}>Register</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.loginButton} onPress={onLogin}>
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>
        
        {/* Google Login */}
        <TouchableOpacity style={styles.googleButton} onPress={onLogin}>
          <View style={styles.googleIconPlaceholder}>
            <Text style={styles.googleIconText}>G</Text>
          </View>
          <Text style={styles.googleButtonText}>Login with Google</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: 24,
  },
  illustrationContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 60,
  },
  illustrationBackground: {
    width: width * 0.8,
    height: width * 0.5,
    backgroundColor: '#A8E6CF',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  illustration: {
    width: '90%',
    height: '90%',
    resizeMode: 'contain',
  },
  placeholderIllustration: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  placeholderText: {
    fontSize: 48,
    marginBottom: 8,
  },
  placeholderSubtext: {
    fontSize: 16,
    color: '#2C3E50',
    fontWeight: '500',
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 60,
  },
  appName: {
    fontSize: 32,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    color: '#7F8C8D',
    textAlign: 'center',
  },
  buttonContainer: {
    paddingBottom: 40,
  },
  registerButton: {
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#2C3E50',
    borderRadius: 25,
    paddingVertical: 14,
    marginBottom: 16,
    alignItems: 'center',
  },
  registerButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
  },
  loginButton: {
    backgroundColor: '#2C3E50',
    borderRadius: 25,
    paddingVertical: 14,
    marginBottom: 24,
    alignItems: 'center',
  },
  loginButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 25,
    paddingVertical: 14,
  },
  googleIcon: {
    width: 20,
    height: 20,
    marginRight: 12,
    resizeMode: 'contain',
  },
  googleIconPlaceholder: {
    width: 20,
    height: 20,
    backgroundColor: '#4285F4',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  googleIconText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  googleButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#5F6368',
  },
});
