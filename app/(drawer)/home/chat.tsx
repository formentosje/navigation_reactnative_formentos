import { useState, useLayoutEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useLocalSearchParams, useNavigation } from 'expo-router';
import { Colors } from '@/constants/theme';

type Message = {
  id: string;
  text: string;
  sender: 'me' | 'them';
};

export default function ChatScreen() {
  const { name } = useLocalSearchParams<{ id: string; name: string }>();
  const navigation = useNavigation();
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'Hey! How are you?', sender: 'them' },
    { id: '2', text: "I'm good, thanks! How about you?", sender: 'me' },
    { id: '3', text: 'Doing great! Want to grab coffee?', sender: 'them' },
  ]);
  const [inputText, setInputText] = useState('');

  useLayoutEffect(() => {
    navigation.setOptions({ title: name || 'Chat' });
  }, [name, navigation]);

  const sendMessage = () => {
    if (!inputText.trim()) return;
    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), text: inputText.trim(), sender: 'me' },
    ]);
    setInputText('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View
            style={[
              styles.bubble,
              item.sender === 'me' ? styles.myBubble : styles.theirBubble,
            ]}
          >
            <Text
              style={
                item.sender === 'me' ? styles.myBubbleText : styles.theirBubbleText
              }
            >
              {item.text}
            </Text>
          </View>
        )}
      />
      <View style={styles.inputBar}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Message"
          placeholderTextColor={Colors.icon}
        />
        <TouchableOpacity onPress={sendMessage} activeOpacity={0.7}>
          <View style={styles.sendBtn}>
            <Text style={styles.sendText}>Send</Text>
          </View>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  list: { flex: 1 },
  listContent: { padding: 16 },
  bubble: {
    maxWidth: '72%',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 18,
    marginBottom: 6,
  },
  myBubble: {
    backgroundColor: Colors.tint,
    alignSelf: 'flex-end',
    borderBottomRightRadius: 4,
  },
  theirBubble: {
    backgroundColor: Colors.surface,
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 4,
  },
  myBubbleText: { color: '#fff', fontSize: 16 },
  theirBubbleText: { color: Colors.text, fontSize: 16 },
  inputBar: {
    flexDirection: 'row',
    padding: 10,
    borderTopWidth: 0.5,
    borderTopColor: Colors.separator,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    borderWidth: 0.5,
    borderColor: Colors.separator,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    fontSize: 15,
  },
  sendBtn: {
    marginLeft: 8,
    backgroundColor: Colors.tint,
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  sendText: { color: '#fff', fontWeight: '500', fontSize: 15 },
});
