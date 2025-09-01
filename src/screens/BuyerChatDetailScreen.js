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
    { id: 1, sender: 'Sankalp', message: 'Hello AI! My wheat crop is getting yellow leaves. What could be the problem?', time: '2:15 PM', isUser: false },
    { id: 2, sender: 'AgriBot', message: 'Hello Sankalp! Yellow leaves in wheat usually indicate nitrogen deficiency or water stress. Can you tell me about your fertilizer schedule and irrigation?', time: '2:16 PM', isUser: true },
    { id: 3, sender: 'Sankalp', message: 'I applied urea 3 weeks ago. We had good rain but now it\'s been dry for 10 days', time: '2:17 PM', isUser: false },
    { id: 4, sender: 'AgriBot', message: 'I see! It\'s likely water stress then. Wheat needs consistent moisture during grain filling stage. I recommend immediate irrigation and foliar spray of 2% urea solution.', time: '2:18 PM', isUser: true },
    { id: 5, sender: 'Sankalp', message: 'How much water should I give? And when is the best time to irrigate?', time: '2:19 PM', isUser: false },
    { id: 6, sender: 'AgriBot', message: 'Give 4-5 inches of water. Best time is early morning (5-7 AM) or evening (6-8 PM) to minimize evaporation. Avoid midday irrigation.', time: '2:20 PM', isUser: true },
    { id: 7, sender: 'Sankalp', message: 'Thank you! Should I be worried about any pests during this weather?', time: '2:21 PM', isUser: false },
    { id: 8, sender: 'AgriBot', message: 'Yes! Watch for aphids and rust fungus after irrigation. Spray neem oil solution as prevention. Check leaves daily for early detection.', time: '2:22 PM', isUser: true }
  ],
  Pradeep: [
    { id: 1, sender: 'Pradeep', message: 'AI, I want to start organic farming. How do I prepare my soil?', time: '1:30 PM', isUser: false },
    { id: 2, sender: 'AgriBot', message: 'Excellent choice, Pradeep! Organic farming starts with healthy soil. First, get your soil tested for pH, organic matter, and nutrient levels.', time: '1:31 PM', isUser: true },
    { id: 3, sender: 'Pradeep', message: 'I have 2 acres. My soil test shows pH 6.8 and low organic matter. What should I do?', time: '1:32 PM', isUser: false },
    { id: 4, sender: 'AgriBot', message: 'pH 6.8 is perfect! For low organic matter, add 2-3 tons of well-decomposed cow dung per acre. Also add vermicompost for better soil structure.', time: '1:33 PM', isUser: true },
    { id: 5, sender: 'Pradeep', message: 'How long does it take to build organic matter? And what about pest control?', time: '1:34 PM', isUser: false },
    { id: 6, sender: 'AgriBot', message: 'Building organic matter takes 2-3 seasons. For pest control, use neem, garlic-chili spray, and introduce beneficial insects like ladybugs.', time: '1:35 PM', isUser: true },
    { id: 7, sender: 'Pradeep', message: 'Which crops are best for beginners in organic farming?', time: '1:36 PM', isUser: false },
    { id: 8, sender: 'AgriBot', message: 'Start with legumes like pulses or groundnut - they fix nitrogen naturally. Vegetables like spinach, radish are also easy and have good market demand.', time: '1:37 PM', isUser: true }
  ],
  Titu: [
    { id: 1, sender: 'Titu', message: 'My tomato plants are wilting despite good watering. What\'s wrong?', time: '12:45 PM', isUser: false },
    { id: 2, sender: 'AgriBot', message: 'Wilting with adequate water often indicates root problems, Titu. Could be bacterial wilt or fungal infection. Are the lower leaves turning yellow first?', time: '12:46 PM', isUser: true },
    { id: 3, sender: 'Titu', message: 'Yes! Lower leaves turned yellow then whole plant is wilting. Some plants died completely', time: '12:47 PM', isUser: false },
    { id: 4, sender: 'AgriBot', message: 'This sounds like bacterial wilt disease. Unfortunately, affected plants can\'t be saved. Remove them immediately and burn to prevent spread.', time: '12:48 PM', isUser: true },
    { id: 5, sender: 'Titu', message: 'Oh no! How can I prevent this in remaining plants?', time: '12:49 PM', isUser: false },
    { id: 6, sender: 'AgriBot', message: 'Apply copper oxychloride spray on healthy plants. Improve drainage, avoid over-watering, and use drip irrigation instead of flood irrigation.', time: '12:50 PM', isUser: true },
    { id: 7, sender: 'Titu', message: 'Should I change my planting schedule for next season?', time: '12:51 PM', isUser: false },
    { id: 8, sender: 'AgriBot', message: 'Yes! Plant in cooler months, use resistant varieties like Arka Rakshak, and rotate with non-solanaceous crops like maize or pulses.', time: '12:52 PM', isUser: true }
  ],
  Ganesh: [
    { id: 1, sender: 'Ganesh', message: 'AI, when is the right time to harvest my rice crop?', time: '11:20 AM', isUser: false },
    { id: 2, sender: 'AgriBot', message: 'Great question, Ganesh! Rice is ready when 80% of grains turn golden yellow and feel firm when pressed. Usually 110-120 days after transplanting.', time: '11:21 AM', isUser: true },
    { id: 3, sender: 'Ganesh', message: 'My crop is 115 days old. Grains are yellowish but some are still green. Should I wait?', time: '11:22 AM', isUser: false },
    { id: 4, sender: 'AgriBot', message: 'Check the moisture content. Press a grain between fingers - if it doesn\'t break easily and feels firm, it\'s ready. Don\'t wait too long or grains will shatter.', time: '11:23 AM', isUser: true },
    { id: 5, sender: 'Ganesh', message: 'What\'s the best time of day to harvest? And how should I dry the rice?', time: '11:24 AM', isUser: false },
    { id: 6, sender: 'AgriBot', message: 'Harvest early morning when moisture is 20-22%. For drying, spread rice on clean surface in thin layers, turn every 2 hours until moisture drops to 14%.', time: '11:25 AM', isUser: true },
    { id: 7, sender: 'Ganesh', message: 'How do I know when drying is complete? And storage tips?', time: '11:26 AM', isUser: false },
    { id: 8, sender: 'AgriBot', message: 'Bite test - properly dried grain breaks with a clean snap. Store in airtight containers with neem leaves to prevent pests. Check moisture monthly.', time: '11:27 AM', isUser: true }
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
