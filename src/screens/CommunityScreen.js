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

export default function CommunityScreen({ onTabPress }) {
  const [weatherTemp, setWeatherTemp] = useState(19);
  const [isLiked, setIsLiked] = useState(false);
  const [replyCount, setReplyCount] = useState(5);
  const [isConnecting, setIsConnecting] = useState(false);

  const handleWeatherPress = () => {
    Alert.alert(
      "Weather Details",
      "Today: Mid Rain with 70% humidity\nTomorrow: Partly cloudy, 22°C\nWeek forecast: Light rain expected for 3 days\n\nRecommendation: Good time for rice plantation",
      [{ text: "OK" }]
    );
  };

  const handleConnectPress = () => {
    setIsConnecting(true);
    setTimeout(() => {
      setIsConnecting(false);
      Alert.alert(
        "Connected!",
        "You're now connected with 150+ farmers in your area. Start sharing experiences and get advice!",
        [{ text: "Great!" }]
      );
    }, 1500);
  };

  const handleLikePress = () => {
    setIsLiked(!isLiked);
  };

  const handleReplyPress = () => {
    Alert.alert(
      "Drip Irrigation Replies",
      "💬 Suresh: Yes! I set up drip for ₹4,500 in my 2-acre farm\n\n💬 Anita: Check government subsidy - 50% off on drip systems\n\n💬 Ravi: Contact local Krishi Vigyan Kendra for technical help\n\n💬 Deepak: Micro-sprinklers are cheaper alternative\n\n💬 Priya: I can share supplier contact - very reliable",
      [
        { text: "Reply", onPress: () => {
          setReplyCount(replyCount + 1);
          Alert.alert("Reply Added", "Your reply has been posted to the community!");
        }},
        { text: "Close" }
      ]
    );
  };

  const handleSchemePress = () => {
    Alert.alert(
      "PMJDY Scheme Details",
      "Benefits:\n• Zero balance bank account\n• Free RuPay debit card\n• Overdraft facility up to ₹10,000\n• Accident insurance cover\n• Life insurance cover\n\nHow to apply:\n1. Visit nearest bank branch\n2. Carry Aadhaar card\n3. Fill simple form\n4. Account opens instantly",
      [
        { text: "Apply Now", onPress: () => Alert.alert("Application", "Redirecting to nearest bank branch locator...") },
        { text: "Later" }
      ]
    );
  };

  const handleMandiAlertPress = () => {
    Alert.alert(
      "Trader Alert Details",
      "Shyam Traders (Ludhiana Market)\n\nReported Issues:\n• Delayed payments (3 weeks)\n• Price reduction at pickup\n• Poor quality grading\n\nReported by: Harpreet Singh, Jasbir Kaur, Manpreet Singh\n\nRecommendation: Choose verified traders with good ratings",
      [{ text: "Understood" }]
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

        {/* Weather Card */}
        <TouchableOpacity style={styles.weatherCard} onPress={handleWeatherPress}>
          <View style={styles.weatherContent}>
            <View style={styles.weatherLeft}>
              <Text style={styles.temperature}>{weatherTemp}°</Text>
              <Text style={styles.tempRange}>H:24° L:18°</Text>
              <Text style={styles.location}>Punjab, India</Text>
            </View>
            <View style={styles.weatherRight}>
              <Image 
                source={require('../../assets/weather.png')} 
                style={styles.weatherIcon}
              />
              <Text style={styles.weatherCondition}>Mid Rain</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Connect with other farmers */}
        <TouchableOpacity 
          style={[styles.connectSection, isConnecting && styles.connectSectionLoading]} 
          onPress={handleConnectPress}
          disabled={isConnecting}
        >
          <Text style={styles.connectTitle}>
            {isConnecting ? "Connecting..." : "Connect with other farmers"}
          </Text>
        </TouchableOpacity>

        {/* Farmer Post */}
        <View style={styles.postCard}>
          <View style={styles.postHeader}>
            <Image 
              source={require('../../assets/avatar.jpg')} 
              style={styles.postAvatar}
            />
            <Text style={styles.postUserName}>Mahesh</Text>
          </View>
          <Text style={styles.postTitle}>Drip irrigation in small farms?</Text>
          <Text style={styles.postSubtitle}>Can I set it up with ₹5,000?</Text>
          <View style={styles.postActions}>
            <TouchableOpacity style={styles.heartIcon} onPress={handleLikePress}>
              <Text style={[styles.heartText, isLiked && styles.heartTextLiked]}>
                {isLiked ? '♥' : '♡'}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.repliesSection} onPress={handleReplyPress}>
              <Text style={styles.repliesIcon}>💬</Text>
              <Text style={styles.repliesText}>{replyCount} replies</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Government Schemes */}
        <View style={styles.schemeSection}>
          <Text style={styles.sectionTitle}>Government Schemes</Text>
          <TouchableOpacity style={styles.schemeCard} onPress={handleSchemePress}>
            <Text style={styles.schemeTitle}>PMJDY (Pradhan Mantri Jan Dhan Yojana)</Text>
            <Text style={styles.schemeDescription}>
              🏦 Zero-balance bank accounts for every Indian.
            </Text>
          </TouchableOpacity>
        </View>

        {/* Mandi Updates */}
        <View style={styles.mandiSection}>
          <Text style={styles.sectionTitle}>Mandi Updates</Text>
          <TouchableOpacity style={styles.mandiCard} onPress={handleMandiAlertPress}>
            <Text style={styles.mandiTitle}>Avoid Shyam Traders ( flagged by 3 farmers)</Text>
            <Text style={styles.mandiPoint}>- Paid 3 weeks late</Text>
            <Text style={styles.mandiPoint}>- Reduced price at pickup</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity 
          style={[styles.navItem, styles.activeNavItem]}
          onPress={() => onTabPress('community')}
        >
          <Image 
            source={require('../../assets/community.png')} 
            style={styles.navIcon}
          />
          <Text style={[styles.navLabel, styles.activeNavLabel]}>Community</Text>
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
  weatherCard: {
    backgroundColor: '#9575CD',
    marginHorizontal: 20,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },
  weatherContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  weatherLeft: {
    flex: 1,
  },
  temperature: {
    fontSize: 72,
    fontWeight: '300',
    color: 'white',
    lineHeight: 72,
  },
  tempRange: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 5,
  },
  location: {
    fontSize: 16,
    color: 'white',
    marginTop: 5,
  },
  weatherRight: {
    alignItems: 'center',
  },
  weatherIcon: {
    width: 80,
    height: 60,
    marginBottom: 10,
  },
  weatherCondition: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
  },
  connectSection: {
    backgroundColor: '#4CAF50',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 16,
    marginBottom: 20,
  },
  connectSectionLoading: {
    backgroundColor: '#81C784',
  },
  connectTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
    textAlign: 'center',
  },
  postCard: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    borderRadius: 15,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  postAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  postUserName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  postTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  postSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  postActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heartIcon: {
    marginRight: 20,
  },
  heartText: {
    fontSize: 20,
    color: '#666',
  },
  heartTextLiked: {
    color: '#E91E63',
  },
  repliesSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  repliesIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  repliesText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  schemeSection: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    backgroundColor: '#FF7043',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    color: 'white',
  },
  schemeCard: {
    backgroundColor: 'white',
    padding: 16,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  schemeTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  schemeDescription: {
    fontSize: 14,
    color: '#000',
    lineHeight: 20,
  },
  mandiSection: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  mandiCard: {
    backgroundColor: 'white',
    padding: 16,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  mandiTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  mandiPoint: {
    fontSize: 14,
    color: '#000',
    marginBottom: 4,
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
