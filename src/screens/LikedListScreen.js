import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, FlatList, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import ProfileCard from '../components/ProfileCard';
import { useMatchStore } from '../store/matchStore';

export default function LikedListScreen({ navigation }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(useMatchStore.getState().liked || []);
    const unsub = useMatchStore.subscribe((s) => setItems(s.liked || []));
    return unsub;
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      setItems(useMatchStore.getState().liked || []);
    }, [])
  );

  const removeOne = (id) => useMatchStore.getState().removeLiked(id);

  const renderItem = ({ item }) => (
    <View style={styles.cardWrap} pointerEvents="box-none">
      {/* Whole card is clickable */}
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => navigation.navigate('ProfileDetail', { person: item })}
      >
        <ProfileCard person={item} disableTap height={420} />
      </TouchableOpacity>

      {/* Remove overlay (tiny hitbox, won’t block the card) */}
      <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
        <TouchableOpacity style={styles.removeBtn} onPress={() => removeOne(item.id)}>
          <Text style={styles.removeTxt}>Remove</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.wrap}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Main')} activeOpacity={0.8}>
          <Text style={styles.logo}>tinder</Text>
        </TouchableOpacity>
        <Text style={styles.title}>
          Liked <Text style={styles.badge}>{items.length}</Text>
        </Text>
        <View style={{ width: 64 }} />
      </View>

      <FlatList
        style={{ flex: 1 }}
        data={items}
        extraData={items}
        keyExtractor={(item, i) => `${item?.id ?? 'x'}-${i}`}
        contentContainerStyle={items.length ? styles.listContent : styles.emptyContent}
        ItemSeparatorComponent={() => <View style={{ height: 18 }} />}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No liked profiles yet. Swipe right to like someone!</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: '#fff' },
  header: {
    minHeight: 48,
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomColor: '#f0f0f0',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  logo: { color: '#FF4458', fontSize: 22, fontWeight: '900' },
  title: { color: '#FF4458', fontSize: 22, fontWeight: '900' },
  badge: { color: '#FF4458', fontWeight: '900' },
  listContent: { paddingHorizontal: 14, paddingBottom: 24 },
  emptyContent: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  emptyText: { color: '#777', fontSize: 16, textAlign: 'center' },
  cardWrap: { position: 'relative' },
  removeBtn: {
    position: 'absolute',
    right: 18,
    top: 18,
    backgroundColor: '#FF2D55',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    elevation: 4,
  },
  removeTxt: { color: '#fff', fontWeight: '800' },
});
