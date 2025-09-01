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
  Linking 
} from 'react-native';
import { Colors } from '../styles/colors';
import BuyerChatDetailScreen from './BuyerChatDetailScreen';
import AIChatConversationScreen from './AIChatConversationScreen';

const { width } = Dimensions.get('window');

export default function ChatScreen({ onTabPress }) {
  const [currentView, setCurrentView] = useState('main');
  const [selectedBuyer, setSelectedBuyer] = useState(null);

  const handleBuyerPress = (buyerName) => {
    setSelectedBuyer(buyerName);
    setCurrentView('buyerChat');
  };

  const handleAIChatPress = () => {
    setCurrentView('aiChat');
  };

  const handleBackToMain = () => {
    setCurrentView('main');
    setSelectedBuyer(null);
  };

  const handleCallPress = () => {
    const phoneNumber = 'tel:+919876543210'; // Dummy number
    Linking.openURL(phoneNumber).catch(err => console.error('Error opening dialer:', err));
  };

  if (currentView === 'buyerChat') {
    return (
      <BuyerChatDetailScreen 
        buyerName={selectedBuyer}
        onBack={handleBackToMain}
      />
    );
  }

  if (currentView === 'aiChat') {
    return (
      <AIChatConversationScreen 
        onBack={handleBackToMain}
      />
    );
  }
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

        {/* Chat With AI Section */}
        <View style={styles.aiChatSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Chat With Ai</Text>
          </View>
          
          <View style={styles.aiChatCard}>
            <TouchableOpacity style={styles.chatItem} onPress={handleAIChatPress}>
              <Image 
                source={require('../../assets/robo.png')} 
                style={styles.chatAvatar}
              />
              <View style={styles.chatContent}>
                <Text style={styles.chatName}>AgriBot</Text>
                <Text style={styles.chatMessage}>Ask me about crop diseases, fertilizers, or farming tips!</Text>
              </View>
              <TouchableOpacity style={styles.callButton} onPress={handleCallPress}>
                <Image 
                  source={require('../../assets/Call Button.png')} 
                  style={styles.callIcon}
                />
                <Text style={styles.callText}>Call</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          </View>
        </View>

        {/* Buyer Chat Section */}
        <View style={styles.buyerChatSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Buyer Chat</Text>
          </View>
          
          <View style={styles.buyerChatCard}>
            {/* Sankalp */}
            <TouchableOpacity style={styles.chatItem} onPress={() => handleBuyerPress('Sankalp')}>
              <Image 
                source={require('../../assets/sankalp.png')} 
                style={styles.chatAvatar}
              />
              <View style={styles.chatContent}>
                <Text style={styles.chatName}>Sankalp</Text>
                <Text style={styles.chatMessage}>Great</Text>
              </View>
              <Text style={styles.timeStamp}>24m</Text>
            </TouchableOpacity>

            {/* Pradeep */}
            <TouchableOpacity style={styles.chatItem} onPress={() => handleBuyerPress('Pradeep')}>
              <Image 
                source={require('../../assets/pradeep.png')} 
                style={styles.chatAvatar}
              />
              <View style={styles.chatContent}>
                <Text style={styles.chatName}>Pradeep</Text>
                <Text style={styles.chatMessage}>i need 200 kg</Text>
              </View>
              <Text style={styles.timeStamp}>1h</Text>
            </TouchableOpacity>

            {/* Titu */}
            <TouchableOpacity style={styles.chatItem} onPress={() => handleBuyerPress('Titu')}>
              <Image 
                source={require('../../assets/avatar.jpg')} 
                style={styles.chatAvatar}
              />
              <View style={styles.chatContent}>
                <Text style={styles.chatName}>Titu</Text>
                <Text style={styles.chatMessage}>amazing</Text>
              </View>
              <Text style={styles.timeStamp}>5h</Text>
            </TouchableOpacity>

            {/* Ganesh */}
            <TouchableOpacity style={styles.chatItem} onPress={() => handleBuyerPress('Ganesh')}>
              <Image 
                source={require('../../assets/ganesh.png')} 
                style={styles.chatAvatar}
              />
              <View style={styles.chatContent}>
                <Text style={styles.chatName}>Ganesh</Text>
                <Text style={styles.chatMessage}>nahi</Text>
              </View>
              <Text style={styles.timeStamp}>2d</Text>
            </TouchableOpacity>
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
          style={[styles.navItem, styles.activeNavItem]}
          onPress={() => onTabPress('chat')}
        >
          <Image 
            source={require('../../assets/chat.png')} 
            style={styles.navIcon}
          />
          <Text style={[styles.navLabel, styles.activeNavLabel]}>Chat</Text>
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
    paddingBottom: 30,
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
  aiChatSection: {
    marginHorizontal: 20,
    marginBottom: 30,
  },
  sectionHeader: {
    backgroundColor: '#C8C8C8',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000',
  },
  aiChatCard: {
    backgroundColor: '#FFF8E1',
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    padding: 16,
  },
  buyerChatSection: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  buyerChatCard: {
    backgroundColor: 'white',
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    paddingVertical: 8,
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  chatAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
    resizeMode: 'cover',
  },
  chatContent: {
    flex: 1,
  },
  chatName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  chatMessage: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
  },
  callButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F0FF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  callIcon: {
    width: 16,
    height: 16,
    marginRight: 6,
    resizeMode: 'contain',
  },
  callText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A90E2',
  },
  timeStamp: {
    fontSize: 12,
    color: '#999',
    marginLeft: 8,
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
