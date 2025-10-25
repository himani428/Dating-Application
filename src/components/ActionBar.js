import React from 'react';
import { View, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AntDesign, Entypo, Ionicons, MaterialIcons } from '@expo/vector-icons';

export default function ActionBar({
  onReload,
  onNope,
  onLike,
  onGemini,
  disableSwipes = false, // only affects like/nope
  loading = false,       // shows tiny spinner near reload
}) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.wrap, { bottom: 8 + insets.bottom }]}>
      <View style={styles.row}>
        {/* Reload: ALWAYS enabled */}
        <TouchableOpacity style={[styles.btn, styles.gray]} onPress={onReload} activeOpacity={0.8}>
          {loading ? <ActivityIndicator /> : <Entypo name="ccw" size={24} />}
        </TouchableOpacity>

        {/* NOPE / LIKE only disabled when swipes disabled */}
        <TouchableOpacity
          style={[styles.btn, styles.nope]}
          onPress={onNope}
          disabled={disableSwipes}
          activeOpacity={0.8}
        >
          <AntDesign name="close" size={28} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, styles.like]}
          onPress={onLike}
          disabled={disableSwipes}
          activeOpacity={0.8}
        >
          <Ionicons name="heart" size={28} color="#fff" />
        </TouchableOpacity>

        {/* Boost (visual only) */}
        <TouchableOpacity style={[styles.btn, styles.gray]} disabled>
          <Ionicons name="flash" size={24} />
        </TouchableOpacity>

        {/* Gemini: ALWAYS enabled → opens Liked */}
        <TouchableOpacity style={[styles.btn, styles.gray]} onPress={onGemini}>
          <MaterialIcons name="auto-awesome" size={24} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
  row: {
    width: '92%',
    borderRadius: 40,
    paddingVertical: 10,
    backgroundColor: 'rgba(255,255,255,0.98)',
    flexDirection: 'row',
    justifyContent: 'space-around',
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
  },
  btn: {
    width: 60, height: 60, borderRadius: 38, alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#fff', elevation: 4, shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 6,
  },
  gray: {}, nope: { backgroundColor: '#FF2D55' }, like: { backgroundColor: '#1CD760' },
});
