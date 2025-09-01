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
  TextInput 
} from 'react-native';
import { Colors } from '../styles/colors';

const { width } = Dimensions.get('window');

const initialMessages = [
  { id: 1, sender: 'AgriBot', message: 'Hello! I\'m your agricultural assistant. I can help you with farming questions, crop advice, pest management, and more!', time: '9:00 AM', isUser: true },
  { id: 2, sender: 'Farmer', message: 'Hi! I\'m new to farming. Can you help me understand soil preparation?', time: '9:01 AM', isUser: false },
  { id: 3, sender: 'AgriBot', message: 'Absolutely! Soil preparation is crucial. First, get your soil tested for pH, nutrients, and organic matter. What type of crop are you planning to grow?', time: '9:02 AM', isUser: true },
  { id: 4, sender: 'Farmer', message: 'I want to grow wheat. My soil test shows pH 7.2 and low nitrogen.', time: '9:03 AM', isUser: false },
  { id: 5, sender: 'AgriBot', message: 'Perfect! pH 7.2 is ideal for wheat. For low nitrogen, add well-decomposed farmyard manure (10 tons/hectare) and apply urea in split doses during sowing and top-dressing.', time: '9:04 AM', isUser: true },
  { id: 6, sender: 'Farmer', message: 'When should I sow wheat? And what about irrigation schedule?', time: '9:05 AM', isUser: false },
  { id: 7, sender: 'AgriBot', message: 'For North India, sow wheat from mid-November to December. Irrigate immediately after sowing, then at 21, 40, 60, 80, and 100 days. Each irrigation should be 4-5 inches.', time: '9:06 AM', isUser: true },
  { id: 8, sender: 'Farmer', message: 'What about common diseases I should watch for?', time: '9:07 AM', isUser: false },
  { id: 9, sender: 'AgriBot', message: 'Watch for rust (yellow/brown spots on leaves), aphids (small green insects), and foot rot (stem base turning black). Regular field monitoring and timely spray can prevent major losses.', time: '9:08 AM', isUser: true }
];

export default function AIChatConversationScreen({ onBack }) {
  const [messages, setMessages] = useState(initialMessages);
  const [inputText, setInputText] = useState('');

  const handleSendMessage = () => {
    if (inputText.trim()) {
      const newMessage = {
        id: messages.length + 1,
        sender: 'Farmer',
        message: inputText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isUser: false
      };

      setMessages([...messages, newMessage]);
      setInputText('');

      // Simulate AI response after a short delay
      setTimeout(() => {
        const responses = [
          "That's a great question! Let me help you with that...",
          "Based on your query, I recommend checking with your local agricultural officer for region-specific advice.",
          "This is a common concern among farmers. The key is to monitor your crops regularly and take preventive measures.",
          "For this issue, I suggest consulting with experienced farmers in your area or visiting the nearest Krishi Vigyan Kendra.",
          "That's an excellent farming practice! Consistent monitoring and timely intervention are crucial for successful farming."
        ];

        const aiResponse = {
          id: messages.length + 2,
          sender: 'AgriBot',
          message: responses[Math.floor(Math.random() * responses.length)],
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isUser: true
        };

        setMessages(prev => [...prev, aiResponse]);
      }, 1000);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>
        <Image source={require('../../assets/robo.png')} style={styles.headerAvatar} />
        <Text style={styles.headerName}>AgriBot - Your Farming Assistant</Text>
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
          value={inputText}
          onChangeText={setInputText}
          placeholder="Ask about crops, diseases, fertilizers..."
          placeholderTextColor="#999"
          multiline={true}
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSendMessage}>
          <Text style={styles.sendButtonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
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
    backgroundColor: '#4CAF50',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    marginRight: 15,
    padding: 5,
  },
  backButtonText: {
    fontSize: 24,
    color: 'white',
    fontWeight: '600',
  },
  headerAvatar: {
    width: 35,
    height: 35,
    borderRadius: 17,
    marginRight: 12,
  },
  headerName: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
    flex: 1,
  },
  headerSpacer: {
    flex: 1,
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
    backgroundColor: '#F5F5F5',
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
    backgroundColor: '#4CAF50',
    borderBottomRightRadius: 6,
  },
  messageBubbleOther: {
    backgroundColor: 'white',
    borderBottomLeftRadius: 6,
    borderWidth: 1,
    borderColor: '#E0E0E0',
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
    alignItems: 'flex-end',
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
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: '#4CAF50',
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