import { useState } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet } from 'react-native';
import { Colors } from '@/constants/theme';

const people = [
  { id: '1', name: 'Alice Johnson', status: 'Online' },
  { id: '2', name: 'Bob Smith', status: 'Online' },
  { id: '3', name: 'Charlie Brown', status: 'Online' },
  { id: '4', name: 'Diana Prince', status: 'Online' },
  { id: '5', name: 'Eve Adams', status: 'Online' },
];

export default function PeopleScreen() {
  const [search, setSearch] = useState('');

  const filtered = people.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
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
          <View style={styles.item}>
            <View style={styles.avatar} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <View style={styles.statusRow}>
                <View style={styles.dot} />
                <Text style={styles.status}>{item.status}</Text>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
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
    flexDirection: 'row',
    padding: 14,
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.separator,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#f5f5dc',
  },
  info: { marginLeft: 12, flex: 1 },
  name: { fontSize: 15, fontWeight: '500', color: Colors.text },
  statusRow: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#34c759', marginRight: 6 },
  status: { fontSize: 13, color: '#34c759' },
});
