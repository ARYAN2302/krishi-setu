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

export default function MandiLinkScreen({ onTabPress }) {
  const [selectedCrop, setSelectedCrop] = useState('Select Crop');
  const [showMandiDetails, setShowMandiDetails] = useState(false);
  const [cropPrices, setCropPrices] = useState({
    'Wheat': { current: 2150, forecast: [2170, 2190, 2190] },
    'Rice': { current: 3200, forecast: [3250, 3280, 3300] },
    'Corn': { current: 1850, forecast: [1870, 1890, 1880] },
    'Cotton': { current: 6500, forecast: [6600, 6750, 6800] },
    'Sugarcane': { current: 3800, forecast: [3850, 3900, 3950] }
  });

  const cropOptions = ['Wheat', 'Rice', 'Corn', 'Cotton', 'Sugarcane'];

  const handleCropSelect = () => {
    Alert.alert(
      "Select Crop",
      "Choose your crop to see current market prices:",
      [
        ...cropOptions.map(crop => ({
          text: crop,
          onPress: () => {
            setSelectedCrop(crop);
            setShowMandiDetails(false); // Hide details when new crop is selected
          }
        })),
        { text: "Cancel", style: "cancel" }
      ]
    );
  };

  const handleShowMandi = () => {
    if (selectedCrop === 'Select Crop') {
      Alert.alert("Please Select Crop", "Choose a crop first to see mandi prices");
      return;
    }
    setShowMandiDetails(true);
  };

  const handleMandiPress = (mandiName, distance, price) => {
    Alert.alert(
      `${mandiName}`,
      `Distance: ${distance}\nCurrent Price: ₹${price}/quintal\n\nContact Details:\n📞 Phone: +91-11-2345-6789\n🕒 Market Hours: 6 AM - 2 PM\n📍 Address: Near Railway Station`,
      [
        { text: "Get Directions", onPress: () => Alert.alert("Directions", "Opening maps for navigation...") },
        { text: "Close" }
      ]
    );
  };

  const handlePriceAlert = () => {
    Alert.alert(
      "Price Alert Setup",
      `Get notified when ${selectedCrop} price reaches your target. Current: ₹${cropPrices[selectedCrop]?.current}/quintal`,
      [
        { text: `Set Alert ₹${cropPrices[selectedCrop]?.current + 150}`, onPress: () => Alert.alert("Alert Set", `You'll be notified when ${selectedCrop} reaches ₹${cropPrices[selectedCrop]?.current + 150}/quintal`) },
        { text: `Set Alert ₹${cropPrices[selectedCrop]?.current + 100}`, onPress: () => Alert.alert("Alert Set", `You'll be notified when ${selectedCrop} reaches ₹${cropPrices[selectedCrop]?.current + 100}/quintal`) },
        { text: "Cancel" }
      ]
    );
  };

  const currentCropData = cropPrices[selectedCrop];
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

        {/* Select Crop Card */}
        <View style={styles.selectCropCard}>
          <View style={styles.cropHeader}>
            <View style={styles.cropIconContainer}>
              <Image 
                source={require('../../assets/crop.png')} 
                style={styles.cropIcon}
              />
            </View>
            <View style={styles.cropTitleSection}>
              <Text style={styles.selectCropTitle}>Select Crop</Text>
              <TouchableOpacity style={styles.cropDropdown} onPress={handleCropSelect}>
                <Text style={styles.dropdownText}>{selectedCrop}</Text>
                <Text style={styles.dropdownArrow}>▼</Text>
              </TouchableOpacity>
            </View>
          </View>
          
          {/* Show Mandi Button - Only show when crop is selected */}
          {selectedCrop !== 'Select Crop' && (
            <TouchableOpacity style={styles.showMandiButton} onPress={handleShowMandi}>
              <Text style={styles.showMandiButtonText}>Show Mandi Prices</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Conditional Mandi Details - Only show after button press */}
        {showMandiDetails && currentCropData && (
          <>
            {/* Crop Information Card */}
            <View style={styles.cropInfoCard}>
              <View style={styles.cropTitleRow}>
                <View style={styles.sizeLabel}>
                  <Text style={styles.sizeLabelText}>78 x 78</Text>
                </View>
              </View>
              
              <Text style={styles.cropTitle}>Crop: {selectedCrop}</Text>
              <Text style={styles.averagePrice}>Average Price: ₹{currentCropData.current.toLocaleString()} / quintal</Text>
              <Text style={styles.basedOn}>(based on nearby mandis)</Text>

              {/* Mandi Table */}
              <View style={styles.mandiTable}>
                <View style={styles.tableHeader}>
                  <Text style={styles.headerText}>Mandi</Text>
                  <Text style={styles.headerText}>Distance</Text>
                  <Text style={styles.headerText}>Price (₹/quintal)</Text>
                </View>
                
                <TouchableOpacity style={styles.tableRow} onPress={() => handleMandiPress('Azadpur Mandi', '11km', currentCropData.current)}>
                  <Text style={styles.cellText}>Azadpur Mandi</Text>
                  <Text style={styles.cellText}>11km</Text>
                  <Text style={styles.cellText}>{currentCropData.current}</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.tableRow} onPress={() => handleMandiPress('Narela Mandi', '30km', currentCropData.current + 50)}>
                  <Text style={styles.cellText}>Narela Mandi</Text>
                  <Text style={styles.cellText}>30km</Text>
                  <Text style={styles.cellText}>{currentCropData.current + 50}</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.tableRow} onPress={() => handleMandiPress('Ghazipur Mandi', '15km', currentCropData.current - 50)}>
                  <Text style={styles.cellText}>Ghazipur Mandi</Text>
                  <Text style={styles.cellText}>15km</Text>
                  <Text style={styles.cellText}>{currentCropData.current - 50}</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Price Alert */}
            <TouchableOpacity style={styles.priceAlert} onPress={handlePriceAlert}>
              <Image 
                source={require('../../assets/alert.png')} 
                style={styles.alertIcon}
              />
              <Text style={styles.alertText}>
                Wait For 3 Days Price Is Expected To Rise
              </Text>
            </TouchableOpacity>

            {/* Next 3 Days Forecast */}
            <View style={styles.forecastSection}>
              <Text style={styles.forecastTitle}>Next 3 Days</Text>
              
              <View style={styles.forecastCards}>
                <View style={styles.dayCard}>
                  <Text style={styles.dayName}>Monday</Text>
                  <Text style={styles.trendArrow}>↗</Text>
                  <Text style={styles.priceText}>₹{currentCropData.forecast[0]}</Text>
                </View>
                
                <View style={styles.dayCard}>
                  <Text style={styles.dayName}>Tuesday</Text>
                  <Text style={styles.trendArrow}>↗</Text>
                  <Text style={styles.priceText}>₹{currentCropData.forecast[1]}</Text>
                </View>
                
                <View style={styles.dayCard}>
                  <Text style={styles.dayName}>Wednesday</Text>
                  <Text style={styles.trendArrow}>→</Text>
                  <Text style={styles.priceText}>₹{currentCropData.forecast[2]}</Text>
                </View>
              </View>
            </View>
          </>
        )}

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
          style={[styles.navItem, styles.activeNavItem]}
          onPress={() => onTabPress('mandilink')}
        >
          <Image 
            source={require('../../assets/mandilink.png')} 
            style={styles.navIcon}
          />
          <Text style={[styles.navLabel, styles.activeNavLabel]}>Mandi Link</Text>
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
  selectCropCard: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cropHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cropIconContainer: {
    width: 80,
    height: 80,
    borderWidth: 2,
    borderColor: '#4A90E2',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
  },
  cropIcon: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
  },
  cropTitleSection: {
    flex: 1,
  },
  selectCropTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#000',
    marginBottom: 10,
  },
  cropDropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#F8F8F8',
  },
  showMandiButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 25,
    paddingVertical: 15,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  showMandiButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  dropdownText: {
    fontSize: 16,
    color: '#000',
  },
  dropdownArrow: {
    fontSize: 18,
    color: '#666',
  },
  cropInfoCard: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cropTitleRow: {
    marginBottom: 15,
  },
  sizeLabel: {
    backgroundColor: '#4A90E2',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  sizeLabelText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  cropTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
    marginBottom: 8,
  },
  averagePrice: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  basedOn: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  mandiTable: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#F8F8F8',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  headerText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  cellText: {
    flex: 1,
    fontSize: 14,
    color: '#000',
    textAlign: 'center',
  },
  priceAlert: {
    backgroundColor: '#FFF9C4',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 16,
    marginBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  alertIcon: {
    width: 24,
    height: 24,
    marginRight: 12,
    resizeMode: 'contain',
  },
  alertText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    lineHeight: 22,
  },
  forecastSection: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  forecastTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
    marginBottom: 15,
  },
  forecastCards: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayCard: {
    backgroundColor: 'white',
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dayName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  trendArrow: {
    fontSize: 20,
    marginBottom: 8,
    color: '#000',
  },
  priceText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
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
