import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Dimensions, 
  StatusBar, 
  Image, 
  TouchableOpacity,
  ScrollView,
  Alert 
} from 'react-native';
import { Colors } from '../styles/colors';

const { width } = Dimensions.get('window');

export default function AgricredScreen({ onTabPress }) {
  const [creditScore, setCreditScore] = useState(836);
  const [hasInsurance, setHasInsurance] = useState(false);

  const handleGetLoan = () => {
    Alert.alert(
      "Loan Application",
      "Based on your credit score of 836, you're eligible for loans up to ₹5,00,000 at 8.5% interest rate. Would you like to proceed?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Apply Now", onPress: () => Alert.alert("Success", "Loan application submitted! You'll receive a call within 24 hours.") }
      ]
    );
  };

  const handleGetInsurance = () => {
    Alert.alert(
      "Crop Insurance",
      "Protect your crops from weather damage, pest attacks, and natural disasters. Premium starts from ₹2,500 per acre.",
      [
        { text: "Learn More", onPress: () => Alert.alert("Insurance Details", "Coverage: Weather damage (90%), Pest attacks (85%), Natural disasters (100%). Claim settlement within 30 days.") },
        { text: "Buy Now", onPress: () => {
          setHasInsurance(true);
          Alert.alert("Success", "Crop insurance activated! Coverage starts immediately.");
        }}
      ]
    );
  };
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#E8F5E8" />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header with avatar and greeting */}
        <View style={styles.header}>
          <View style={styles.userSection}>
            <Image 
              source={require('../../assets/avatar.jpg')} 
              style={styles.avatar}
            />
            <View style={styles.greetingSection}>
              <Text style={styles.greeting}>Good morning,</Text>
              <Text style={styles.userName}>Ramesh Singh</Text>
            </View>
          </View>
        </View>

        {/* Insurance Alert - Moved to top */}
        <View style={styles.insuranceAlert}>
          <Text style={styles.alertText}>
            {hasInsurance ? 
              "✅ Your crops are protected with insurance coverage" : 
              "⚠️ Bad weather is likely ahead — protect your crops with insurance now"
            }
          </Text>
          <TouchableOpacity 
            style={[styles.insuranceButton, hasInsurance && styles.insuranceButtonActive]} 
            onPress={handleGetInsurance}
            disabled={hasInsurance}
          >
            <Text style={[styles.insuranceButtonText, hasInsurance && styles.insuranceButtonTextActive]}>
              {hasInsurance ? "Insurance Active" : "Get Crop Insurance"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Credit Score Card */}
        <View style={styles.creditCard}>
          <Text style={styles.creditTitle}>Your Credit Score</Text>
          
          {/* Credit Score Circle */}
          <View style={styles.scoreContainer}>
            <View style={styles.scoreCircle}>
              <View style={styles.innerCircle}>
                <Text style={styles.scoreNumber}>{creditScore}</Text>
              </View>
            </View>
            <View style={styles.scoreRange}>
              <Text style={styles.rangeText}>300</Text>
              <Text style={styles.rangeText}>900</Text>
            </View>
          </View>

          <Text style={styles.scoreStatus}>Your AgriCred Score is above 700</Text>
          
          <Text style={styles.statusDetail}>Your crops have less than 5% rejection rate</Text>
          <Text style={styles.statusDetail}>You've had 3 verified sales this season</Text>
          
          {/* Get Loan Button */}
          <TouchableOpacity style={styles.loanButton} onPress={handleGetLoan}>
            <Text style={styles.loanButtonText}>Get Loan</Text>
          </TouchableOpacity>
          
          {/* How to improve section */}
          <View style={styles.improveSection}>
            <Text style={styles.improveTitle}>How to improve:</Text>
            <Text style={styles.improveTip}>• Accept only verified buyer offers</Text>
            <Text style={styles.improveTip}>• Try to avoid price offers 25% below mandi rate</Text>
            <Text style={styles.improveTip}>• Always Take Crop Insurance</Text>
          </View>
        </View>

        {/* Bottom spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => onTabPress('community')}
        >
          <Image 
            source={require('../../assets/community.png')} 
            style={styles.navIcon}
          />
          <Text style={styles.navLabel}>Community</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.navItem, styles.activeNavItem]}
          onPress={() => onTabPress('agricred')}
        >
          <Image 
            source={require('../../assets/agricred.png')} 
            style={styles.navIcon}
          />
          <Text style={[styles.navLabel, styles.activeNavLabel]}>Agricred</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => onTabPress('mandilink')}
        >
          <Image 
            source={require('../../assets/mandilink.png')} 
            style={styles.navIcon}
          />
          <Text style={styles.navLabel}>Mandi Link</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => onTabPress('kisanalert')}
        >
          <Image 
            source={require('../../assets/kishanalert.png')} 
            style={styles.navIcon}
          />
          <Text style={styles.navLabel}>KisanAlert</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => onTabPress('chat')}
        >
          <Image 
            source={require('../../assets/chat.png')} 
            style={styles.navIcon}
          />
          <Text style={styles.navLabel}>Chat</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8F5E8',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  userSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
  },
  greetingSection: {
    flex: 1,
  },
  greeting: {
    fontSize: 16,
    color: '#666',
    marginBottom: 2,
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
  },
  creditCard: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  creditTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
    marginBottom: 20,
    backgroundColor: '#E8E8E8',
    padding: 12,
    borderRadius: 10,
    textAlign: 'center',
  },
  scoreContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  scoreCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 3,
    borderColor: '#E0E0E0',
  },
  innerCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#2E2E2E',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scoreNumber: {
    fontSize: 32,
    fontWeight: '700',
    color: 'white',
  },
  scoreRange: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 150,
  },
  rangeText: {
    fontSize: 14,
    color: '#666',
  },
  scoreStatus: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    textAlign: 'center',
    marginBottom: 15,
  },
  statusDetail: {
    fontSize: 14,
    color: '#000',
    marginBottom: 8,
  },
  loanButton: {
    backgroundColor: '#6B5B95',
    borderRadius: 25,
    paddingVertical: 15,
    marginVertical: 20,
  },
  loanButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  improveSection: {
    marginTop: 10,
  },
  improveTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 10,
  },
  improveTip: {
    fontSize: 14,
    color: '#000',
    marginBottom: 6,
    lineHeight: 20,
  },
  insuranceAlert: {
    backgroundColor: '#E8F5E8',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },
  alertText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 15,
    lineHeight: 22,
  },
  insuranceButton: {
    backgroundColor: '#2E2E2E',
    borderRadius: 25,
    paddingVertical: 15,
  },
  insuranceButtonActive: {
    backgroundColor: '#4CAF50',
  },
  insuranceButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  insuranceButtonTextActive: {
    color: 'white',
  },
  bottomSpacing: {
    height: 100,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingVertical: 12,
    paddingBottom: 30,
    paddingHorizontal: 10,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  activeNavItem: {
    backgroundColor: '#E8F5E8',
    borderRadius: 12,
    marginHorizontal: 2,
  },
  navIcon: {
    width: 24,
    height: 24,
    marginBottom: 6,
    resizeMode: 'contain',
  },
  navLabel: {
    fontSize: 11,
    color: '#666',
    fontWeight: '500',
    textAlign: 'center',
  },
  activeNavLabel: {
    color: '#000',
    fontWeight: '600',
  },
});
