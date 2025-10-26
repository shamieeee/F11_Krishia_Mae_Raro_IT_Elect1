import React, { useState } from 'react';
import { 
  View, 
  TextInput, 
  Text, 
  FlatList, 
  StyleSheet, 
  TouchableOpacity, 
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Image 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// -------------------------------------------------------------------------
// 1. IMPORT IMAGE ASSETS
// -------------------------------------------------------------------------
const MY_AVATAR_URI = require('../assets/1759890634955.jpg'); 
const FRIEND_AVATAR_URI = require('../assets/kim.jpg'); 

export default function Chatbox() {
  const [messages, setMessages] = useState([
    { id: '1', text: 'pag dung ag', sender: 'friend' },
    { id: '2', text: 'Diko mamahaw', sender: 'you' },
    { id: '3', text: 'ara ragud dung ag sa imo room', sender: 'friend' },
    { id: '4', text: 'hwhahaha', sender: 'friend' },
    { id: '5', text: 'Buing ikaw nasad djngag ako gahapon', sender: 'you' },
    { id: '6', text: 'ingon ka ako dung ag gabie', sender: 'friend' },
    { id: '7', text: 'ingon ka ako dung ag gabie', sender: 'you', replyTo: '6' },
    { id: '8', text: 'Ha? Bahala ka mana kog kaon man', sender: 'you' },
    { id: '9', text: 'matog sako bye', sender: 'friend' },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (input.trim()) {
      setMessages([{ id: Date.now().toString(), text: input, sender: 'you' }, ...messages]);
      setInput('');
      Keyboard.dismiss(); 
    }
  };

  // ----------------------------------------------------
  // RENDER EACH MESSAGE
  // ----------------------------------------------------
  const renderMessage = ({ item, index }) => {
    const isYou = item.sender === 'you';
    const currentAvatar = isYou ? MY_AVATAR_URI : FRIEND_AVATAR_URI;
    const nextMessage = messages[index + 1];
    const prevMessage = messages[index - 1]; 
    const isNextSameSender = nextMessage && nextMessage.sender === item.sender;
    const isPrevSameSender = prevMessage && prevMessage.sender === item.sender;
    const shouldShowAvatar = !isNextSameSender;

    let bubbleStyles = {};
    if (isNextSameSender) {
      bubbleStyles = isYou 
        ? { borderBottomRightRadius: 6 } 
        : { borderBottomLeftRadius: 6 };
    }
    if (isPrevSameSender) {
      bubbleStyles = isYou 
        ? { ...bubbleStyles, borderTopRightRadius: 6 } 
        : { ...bubbleStyles, borderTopLeftRadius: 6 };
    }

    return (
      <View style={[styles.messageRow, isYou ? styles.youRow : styles.friendRow]}>
        {(!isYou && shouldShowAvatar) ? (
          <Image source={currentAvatar} style={styles.avatar} />
        ) : (
          <View style={styles.avatarPlaceholder} />
        )}

        <View
          style={[
            styles.messageBubble,
            isYou ? styles.youBubble : styles.friendBubble,
            bubbleStyles,
          ]}
        >
          <Text style={[styles.messageText, isYou ? styles.youText : styles.friendText]}>
            {item.text}
          </Text>
        </View>

        {(isYou && shouldShowAvatar) && (
          <Image source={currentAvatar} style={styles.avatar} />
        )}
      </View>
    );
  };

  // ----------------------------------------------------
  // MAIN RETURN
  // ----------------------------------------------------
  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 80} // adjust this value if needed
      >
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          contentContainerStyle={styles.chatArea}
          inverted={true}
        />

        {/* INPUT AREA */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder="Message"
            returnKeyType="send"
            onSubmitEditing={sendMessage}
          />
          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Text style={styles.sendButtonText}>Send</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// -------------------------------------------------------------------------
// STYLES
// -------------------------------------------------------------------------
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f9f9f9' },
  container: { flex: 1 },
  chatArea: {
    paddingHorizontal: 10,
    paddingVertical: 5,
  },

  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginVertical: 1,
  },
  friendRow: { justifyContent: 'flex-start' },
  youRow: { justifyContent: 'flex-end' },

  avatar: {
    width: 30, 
    height: 30,
    borderRadius: 15, 
    marginHorizontal: 4,
  },
  avatarPlaceholder: {
    width: 38,
    height: 30,
  },

  messageBubble: {
    padding: 10,
    borderRadius: 18,
    maxWidth: '78%',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
  },
  youBubble: {
    backgroundColor: '#0084ff',
    marginRight: 4,
    marginLeft: 4,
  },
  friendBubble: {
    backgroundColor: '#e4e6eb',
    marginLeft: 4,
    marginRight: 4,
  },
  messageText: { fontSize: 15 },
  youText: { color: '#fff' },
  friendText: { color: '#000' },

  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    borderTopWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginRight: 10,
    backgroundColor: '#fff',
  },
  sendButton: {
    backgroundColor: '#0084ff',
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  sendButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});