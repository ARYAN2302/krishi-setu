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
  TextInput,
  Alert 
} from 'react-native';
import { Colors } from '../styles/colors';

const { width } = Dimensions.get('window');

export default function KisanAlertScreen({ onTabPress }) {
  const [selectedCrop, setSelectedCrop] = useState('Select Crop');
  const [quantity, setQuantity] = useState('');
  const [expectedPrice, setExpectedPrice] = useState('');
  const [buyerName, setBuyerName] = useState('');
  const [offeredPrice, setOfferedPrice] = useState('');
  const [isListingCrop, setIsListingCrop] = useState(false);

  const cropOptions = ['Wheat', 'Rice', 'Corn', 'Cotton', 'Sugarcane'];

  const handleCropSelect = () => {
    Alert.alert(
      "Select Crop",
      "Choose your crop:",
      [
        ...cropOptions.map(crop => ({
          text: crop,
          onPress: () => setSelectedCrop(crop)
        })),
        { text: "Cancel", style: "cancel" }
      ]
    );
  };

  const handleListCrop = () => {
    if (selectedCrop === 'Select Crop' || !quantity || !expectedPrice) {
      Alert.alert("Missing Information", "Please select crop and enter quantity and expected price");
      return;
    }
    
    setIsListingCrop(true);
    setTimeout(() => {
      setIsListingCrop(false);
      Alert.alert(
        "Crop Listed Successfully!",
        `Your ${selectedCrop} (${quantity} quintals) has been listed at ₹${expectedPrice} per quintal.\n\nBuyers will be notified and you'll receive offers soon.`,
        [{ text: "Great!" }]
      );
    }, 2000);
  };

  const handleEvaluateOffer = () => {
    if (!buyerName || !offeredPrice) {
      Alert.alert("Missing Information", "Please enter buyer name and offered price");
      return;
    }

    const mandiPrice = 2150;
    const transportCost = 250;
    const netMandiPrice = mandiPrice - transportCost;
    const offerValue = parseInt(offeredPrice);
    const margin = Math.abs(offerValue - netMandiPrice);
    
    let verdict = "";
    let suggestion = "";
    
    if (offerValue >= mandiPrice) {
      verdict = "Excellent Deal";
      suggestion = "Accept this offer immediately!";
    } else if (offerValue >= netMandiPrice) {
      verdict = "Fair Deal";
      suggestion = "Good offer, consider accepting";
    } else {
      verdict = "Unfair Deal";
      suggestion = "Negotiate or wait for better offer";
    }

    Alert.alert(
      "Offer Evaluation Result",
      `Buyer: ${buyerName}\nOffered: ₹${offeredPrice}/quintal\nMandi Price: ₹${mandiPrice}\nNet (after transport): ₹${netMandiPrice}\n\nVerdict: ${verdict}\nSuggestion: ${suggestion}`,
      [
        { text: "Accept Offer", onPress: () => Alert.alert("Deal Confirmed", "Congratulations! Deal confirmed with buyer.") },
        { text: "Negotiate", onPress: () => Alert.alert("Negotiate", "Message sent to buyer for price negotiation.") },
        { text: "Decline" }
      ]
    );
  };

  const handleMakeDeal = () => {
    Alert.alert(
      "Make a Deal",
      "Connect directly with verified buyers in your area",
      [
        { text: "Find Buyers", onPress: () => Alert.alert("Searching", "Finding buyers near you...") },
        { text: "Post Requirement", onPress: () => Alert.alert("Posted", "Your crop listing has been shared with buyers!") },
        { text: "Cancel" }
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

        {/* Select Crop Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Crop</Text>
          <TouchableOpacity style={styles.dropdown} onPress={handleCropSelect}>
            <Text style={styles.dropdownText}>{selectedCrop}</Text>
            <Text style={styles.dropdownArrow}>▼</Text>
          </TouchableOpacity>
        </View>

        {/* Quantity and Price Section */}
        <View style={styles.row}>
          <View style={styles.halfWidth}>
            <Text style={styles.inputLabel}>Quantity (in quintals)</Text>
            <TextInput 
              style={styles.input}
              value={quantity}
              onChangeText={setQuantity}
              placeholder="Enter quantity"
              keyboardType="numeric"
            />
          </View>
          <View style={styles.halfWidth}>
            <Text style={styles.inputLabel}>Price Expected</Text>
            <TextInput 
              style={styles.input}
              value={expectedPrice}
              onChangeText={setExpectedPrice}
              placeholder="Enter price"
              keyboardType="numeric"
            />
          </View>
        </View>

        {/* List Your Crop Button */}
        <TouchableOpacity 
          style={[styles.primaryButton, isListingCrop && styles.primaryButtonLoading]} 
          onPress={handleListCrop}
          disabled={isListingCrop}
        >
          <Text style={styles.primaryButtonText}>
            {isListingCrop ? "Listing Crop..." : "List Your Crop"}
          </Text>
        </TouchableOpacity>

        {/* Buyer Name Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Buyer Name</Text>
          <TextInput 
            style={styles.input}
            value={buyerName}
            onChangeText={setBuyerName}
            placeholder="Enter buyer name"
          />
        </View>

        {/* Price Offered Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Price Offered</Text>
          <TextInput 
            style={styles.smallInput}
            value={offeredPrice}
            onChangeText={setOfferedPrice}
            placeholder="Enter price"
            keyboardType="numeric"
          />
        </View>

        {/* Evaluate Buyer Offer Button */}
        <TouchableOpacity style={styles.primaryButton} onPress={handleEvaluateOffer}>
          <Text style={styles.primaryButtonText}>Evaluate Buyer Offer</Text>
        </TouchableOpacity>

        {/* Warning Section */}
        <View style={styles.warningCard}>
          <View style={styles.warningHeader}>
            <Text style={styles.warningTitle}>Warning</Text>
          </View>
          <View style={styles.warningContent}>
            <Image 
              source={require('../../assets/alert.png')} 
              style={styles.warningIcon}
            />
            <View style={styles.warningTextContainer}>
              <Text style={styles.warningText}>This buyer delayed payment to 3 farmers</Text>
              <Text style={styles.warningSubtext}>Community says: "Changes price after pickup"</Text>
            </View>
          </View>
        </View>

        {/* Price Intelligence Result */}
        <View style={styles.intelligenceCard}>
          <Text style={styles.intelligenceTitle}>Price Intelligence Result</Text>
          
          <View style={styles.intelligenceContent}>
            <Text style={styles.intelligenceItem}>Nearby Mandi : ₹2,150</Text>
            <Text style={styles.intelligenceItem}>Transport Cost (To Mandi): ₹250</Text>
            <Text style={styles.intelligenceItem}>Buyer Estimated Profit: ₹300/quintal</Text>
            
            <View style={styles.verdictSection}>
              <Text style={styles.verdictLabel}>Verdict: </Text>
              <Text style={styles.verdictText}>Unfair Deal</Text>
            </View>
            
            <View style={styles.suggestionSection}>
              <Text style={styles.suggestionLabel}>Suggestion: </Text>
              <Text style={styles.suggestionText}>"Buyer keeping high margin. Wait or negotiate."</Text>
            </View>
          </View>
        </View>

        {/* Make A Deal Button */}
        <TouchableOpacity style={styles.dealButton} onPress={handleMakeDeal}>
          <Text style={styles.dealButtonText}>Make A Deal</Text>
        </TouchableOpacity>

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
          style={styles.navItem}
          onPress={() => onTabPress('agricred')}
        >
          <Image 
            source={require('../../assets/agricred.png')} 
            style={styles.navIcon}
          />
          <Text style={styles.navLabel}>Agricred</Text>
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
          style={[styles.navItem, styles.activeNavItem]}
          onPress={() => onTabPress('kisanalert')}
        >
          <Image 
            source={require('../../assets/kishanalert.png')} 
            style={styles.navIcon}
          />
          <Text style={[styles.navLabel, styles.activeNavLabel]}>KisanAlert</Text>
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
  section: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'white',
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  dropdownText: {
    fontSize: 16,
    color: '#000',
  },
  dropdownArrow: {
    fontSize: 18,
    color: '#666',
  },
  row: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 20,
    justifyContent: 'space-between',
  },
  halfWidth: {
    width: '48%',
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  input: {
    backgroundColor: 'white',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#000',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  smallInput: {
    backgroundColor: 'white',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#000',
    width: '60%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  primaryButton: {
    backgroundColor: '#2E2E2E',
    marginHorizontal: 20,
    borderRadius: 25,
    paddingVertical: 16,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  primaryButtonLoading: {
    backgroundColor: '#666',
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  warningCard: {
    marginHorizontal: 20,
    borderRadius: 15,
    marginBottom: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  warningHeader: {
    backgroundColor: '#8BC34A',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  warningTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
  },
  warningContent: {
    backgroundColor: 'white',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  warningIcon: {
    width: 32,
    height: 32,
    marginRight: 12,
    resizeMode: 'contain',
  },
  warningTextContainer: {
    flex: 1,
  },
  warningText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  warningSubtext: {
    fontSize: 14,
    color: '#000',
    lineHeight: 20,
  },
  intelligenceCard: {
    backgroundColor: '#D0D0D0',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 16,
    marginBottom: 20,
  },
  intelligenceTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
    marginBottom: 15,
  },
  intelligenceContent: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 16,
  },
  intelligenceItem: {
    fontSize: 14,
    color: '#000',
    marginBottom: 8,
    lineHeight: 20,
  },
  verdictSection: {
    flexDirection: 'row',
    marginTop: 8,
    marginBottom: 8,
  },
  verdictLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  verdictText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  suggestionSection: {
    flexDirection: 'row',
    marginTop: 4,
  },
  suggestionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  suggestionText: {
    fontSize: 14,
    color: '#000',
    flex: 1,
    lineHeight: 20,
  },
  dealButton: {
    backgroundColor: '#2E2E2E',
    marginHorizontal: 20,
    borderRadius: 25,
    paddingVertical: 16,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  dealButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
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
