import { useState } from "react";
import { Colors } from "@/constants/theme";
import { useRouter } from "expo-router";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const chats = [
  { id: "1", name: "Aeron Marc Salanguit", lastMessage: "Hey, how are you?" },
  { id: "2", name: "Mary Jhezl Baldos", lastMessage: "See you tomorrow!" },
  { id: "3", name: "Axle Hernando", lastMessage: "Thanks for the help" },
];

export default function ChatsScreen() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const filtered = chats.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <TextInput
            style={styles.search}
            placeholder="Search"
            placeholderTextColor={Colors.icon}
            value={search}
            onChangeText={setSearch}
          />
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() =>
              router.push(
                `/home/chat?id=${item.id}&name=${encodeURIComponent(item.name)}`,
              )
            }
          >
            <View style={styles.avatar} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.lastMessage} numberOfLines={1}>
                {item.lastMessage}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  search: {
    margin: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: Colors.surface,
    fontSize: 15,
    color: Colors.text,
  },
  item: {
    flexDirection: "row",
    padding: 14,
    alignItems: "center",
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.separator,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#f5f5dc",
  },
  info: { marginLeft: 12, flex: 1 },
  name: { fontSize: 15, fontWeight: "500", color: Colors.text },
  lastMessage: { fontSize: 13, color: Colors.icon, marginTop: 2 },
});
