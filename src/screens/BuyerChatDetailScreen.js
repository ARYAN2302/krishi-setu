import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Dimensions, 
  StatusBar, 
  Image, 
  TouchableOpacity,
  ScrollView,
  TextInput 
} from 'react-native';
import { Colors } from '../styles/colors';

const { width } = Dimensions.get('window');

const chatMessages = {
  Sankalp: [
    { id: 1, sender: 'Sankalp', message: 'Hello! I heard you have fresh wheat available?', time: '2:15 PM', isUser: false },
    { id: 2, sender: 'Bot', message: 'Yes, I can help you connect with wheat farmers. What quantity are you looking for?', time: '2:16 PM', isUser: true },
    { id: 3, sender: 'Sankalp', message: 'I need about 500kg of premium wheat for my mill', time: '2:17 PM', isUser: false },
    { id: 4, sender: 'Bot', message: 'Great! Our farmers have excellent quality wheat available. What\'s your preferred price range per quintal?', time: '2:18 PM', isUser: true },
    { id: 5, sender: 'Sankalp', message: 'Around ₹2200-2400 per quintal would work for me', time: '2:19 PM', isUser: false },
    { id: 6, sender: 'Bot', message: 'Perfect! I can connect you with farmers offering wheat at ₹2300/quintal. They also provide quality certificates.', time: '2:20 PM', isUser: true },
    { id: 7, sender: 'Sankalp', message: 'That sounds good. When can I inspect the quality?', time: '2:21 PM', isUser: false },
    { id: 8, sender: 'Bot', message: 'You can visit the farm tomorrow morning. I\'ll share the location and farmer contact details.', time: '2:22 PM', isUser: true }
  ],
  Pradeep: [
    { id: 1, sender: 'Pradeep', message: 'Do you have organic tomatoes available?', time: '1:30 PM', isUser: false },
    { id: 2, sender: 'Bot', message: 'Yes! We have certified organic tomatoes from local farmers. What quantity do you need?', time: '1:31 PM', isUser: true },
    { id: 3, sender: 'Pradeep', message: 'I need 200kg for my restaurant chain', time: '1:32 PM', isUser: false },
    { id: 4, sender: 'Bot', message: 'Excellent! Our organic tomatoes are ₹45/kg. They\'re harvested fresh daily. Would you like to see quality samples?', time: '1:33 PM', isUser: true },
    { id: 5, sender: 'Pradeep', message: 'Yes, please arrange a sample. Also, do you provide regular supply?', time: '1:34 PM', isUser: false },
    { id: 6, sender: 'Bot', message: 'Absolutely! We can arrange weekly supply contracts. Our farmers can provide 200kg every week consistently.', time: '1:35 PM', isUser: true },
    { id: 7, sender: 'Pradeep', message: 'Great! What about delivery to multiple locations?', time: '1:36 PM', isUser: false },
    { id: 8, sender: 'Bot', message: 'We offer delivery across the city. For your volume, delivery is free within 25km radius.', time: '1:37 PM', isUser: true }
  ],
  Titu: [
    { id: 1, sender: 'Titu', message: 'Hi! I\'m looking for good quality onions in bulk', time: '12:45 PM', isUser: false },
    { id: 2, sender: 'Bot', message: 'Hello Titu! We have excellent onion varieties available. What type and quantity are you looking for?', time: '12:46 PM', isUser: true },
    { id: 3, sender: 'Titu', message: 'Red onions, about 1 ton. For export quality', time: '12:47 PM', isUser: false },
    { id: 4, sender: 'Bot', message: 'Perfect! Our farmers specialize in export quality red onions. Current rate is ₹28/kg with proper grading and packaging.', time: '12:48 PM', isUser: true },
    { id: 5, sender: 'Titu', message: 'That\'s competitive. Do you handle the sorting and packaging?', time: '12:49 PM', isUser: false },
    { id: 6, sender: 'Bot', message: 'Yes! We provide complete post-harvest services including washing, sorting, grading, and export-standard packaging.', time: '12:50 PM', isUser: true },
    { id: 7, sender: 'Titu', message: 'Amazing! What about quality certificates for export?', time: '12:51 PM', isUser: false },
    { id: 8, sender: 'Bot', message: 'All our produce comes with phytosanitary certificates and quality analysis reports suitable for international trade.', time: '12:52 PM', isUser: true }
  ],
  Ganesh: [
    { id: 1, sender: 'Ganesh', message: 'I need rice in bulk for my wholesale business', time: '11:20 AM', isUser: false },
    { id: 2, sender: 'Bot', message: 'Great! We have multiple rice varieties available. Which type do you prefer - Basmati, Sona Masoori, or regular rice?', time: '11:21 AM', isUser: true },
    { id: 3, sender: 'Ganesh', message: 'Basmati rice, around 2 tons monthly', time: '11:22 AM', isUser: false },
    { id: 4, sender: 'Bot', message: 'Excellent choice! Our premium Basmati is aged and aromatic. Current wholesale rate is ₹65/kg. Interested in a monthly contract?', time: '11:23 AM', isUser: true },
    { id: 5, sender: 'Ganesh', message: 'Yes, but I need consistent quality and timely delivery', time: '11:24 AM', isUser: false },
    { id: 6, sender: 'Bot', message: 'Absolutely guaranteed! Our farmers maintain strict quality standards and we have cold storage facilities for consistent supply.', time: '11:25 AM', isUser: true },
    { id: 7, sender: 'Ganesh', message: 'What about payment terms?', time: '11:26 AM', isUser: false },
    { id: 8, sender: 'Bot', message: 'For bulk contracts, we offer 15-day credit terms after quality verification. Very flexible payment options available.', time: '11:27 AM', isUser: true }
  ]
};

export default function BuyerChatDetailScreen({ buyerName, onBack }) {
  const messages = chatMessages[buyerName] || [];
  const buyerImage = getBuyerImage(buyerName);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Image source={buyerImage} style={styles.headerAvatar} />
        <Text style={styles.headerName}>{buyerName}</Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* Chat Messages */}
      <ScrollView style={styles.messagesContainer} showsVerticalScrollIndicator={false}>
        {messages.map((message) => (
          <View key={message.id} style={[
            styles.messageRow,
            message.isUser ? styles.messageRowUser : styles.messageRowOther
          ]}>
            <View style={[
              styles.messageBubble,
              message.isUser ? styles.messageBubbleUser : styles.messageBubbleOther
            ]}>
              <Text style={[
                styles.messageText,
                message.isUser ? styles.messageTextUser : styles.messageTextOther
              ]}>
                {message.message}
              </Text>
              <Text style={[
                styles.messageTime,
                message.isUser ? styles.messageTimeUser : styles.messageTimeOther
              ]}>
                {message.time}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Input Area */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder="Type a message..."
          placeholderTextColor="#999"
        />
        <TouchableOpacity style={styles.sendButton}>
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function getBuyerImage(buyerName) {
  switch(buyerName) {
    case 'Sankalp':
      return require('../../assets/sankalp.png');
    case 'Pradeep':
      return require('../../assets/pradeep.png');
    case 'Titu':
      return require('../../assets/avatar.jpg');
    case 'Ganesh':
      return require('../../assets/ganesh.png');
    default:
      return require('../../assets/avatar.jpg');
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    marginRight: 15,
    padding: 5,
  },
  backButtonText: {
    fontSize: 24,
    color: '#007AFF',
    fontWeight: '600',
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  headerName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  headerSpacer: {
    flex: 1,
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  messageRow: {
    marginVertical: 4,
  },
  messageRowUser: {
    alignItems: 'flex-end',
  },
  messageRowOther: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: width * 0.75,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginVertical: 2,
  },
  messageBubbleUser: {
    backgroundColor: '#007AFF',
    borderBottomRightRadius: 6,
  },
  messageBubbleOther: {
    backgroundColor: '#f0f0f0',
    borderBottomLeftRadius: 6,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 20,
    marginBottom: 4,
  },
  messageTextUser: {
    color: 'white',
  },
  messageTextOther: {
    color: '#000',
  },
  messageTime: {
    fontSize: 12,
    opacity: 0.7,
  },
  messageTimeUser: {
    color: 'white',
    textAlign: 'right',
  },
  messageTimeOther: {
    color: '#666',
    textAlign: 'left',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingBottom: 35,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
    marginRight: 10,
  },
  sendButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
  },
  sendButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
