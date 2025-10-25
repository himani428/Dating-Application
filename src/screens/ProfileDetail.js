import React, { useMemo, useRef, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  Dimensions,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AntDesign, Ionicons } from '@expo/vector-icons';
import { useMatchStore } from '../store/matchStore';

const { width: W, height: H } = Dimensions.get('window');

export default function ProfileDetail({ route, navigation }) {
  const person = route.params?.person;
  const like = useMatchStore((s) => s.likePerson);
  const dislike = useMatchStore((s) => s.dislikePerson);
  const isLiked = useMatchStore((s) => s.isLiked(person?.id));
  const isDisliked = useMatchStore((s) => s.isDisliked(person?.id));
  const pics = useMemo(() => person?.pictures ?? [], [person]);
  const [index, setIndex] = useState(0);
  const listRef = useRef(null);

  if (!person) return null;

  const renderPhoto = ({ item }) => (
    <Image source={{ uri: item }} style={{ width: W, height: H * 0.62 }} resizeMode="cover" />
  );

  return (
    <SafeAreaView style={styles.wrap}>
      {/* Full image carousel */}
      <View style={{ width: W, height: H * 0.62 }}>
        <FlatList
          ref={listRef}
          data={pics}
          keyExtractor={(_, i) => String(i)}
          renderItem={renderPhoto}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) => {
            const i = Math.round(e.nativeEvent.contentOffset.x / W);
            setIndex(i);
          }}
        />

        {/* Top gradient header */}
        <LinearGradient
          colors={['rgba(0,0,0,0.45)', 'transparent']}
          style={styles.topGrad}
          pointerEvents="box-none"
        >
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} activeOpacity={0.85}>
              <Text style={styles.logo}>tinder</Text>
            </TouchableOpacity>
            <View style={styles.bullets}>
              {pics.map((_, i) => (
                <View
                  key={i}
                  style={[styles.bullet, i === index && styles.bulletActive]}
                />
              ))}
            </View>
            <View style={{ width: 64 }} />
          </View>
        </LinearGradient>

        {/* Bottom gradient overlay */}
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.85)']}
          style={styles.bottomGrad}
          pointerEvents="none"
        >
          <Text style={styles.name}>
            {person.name} <Text style={styles.age}>{person.age}</Text>
          </Text>
          <View style={styles.locPill}>
            <Text style={styles.locTxt}>{person.location}</Text>
          </View>
        </LinearGradient>
      </View>

      {/* Info sheet */}
      <ScrollView
        style={styles.sheet}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {!!person.pickupLine && (
          <View style={styles.card}>
            <Text style={styles.section}>Pickup line</Text>
            <Text style={styles.body}>{person.pickupLine}</Text>
          </View>
        )}

        {!!person.preferences?.length && (
          <View style={styles.card}>
            <Text style={styles.section}>Preferences</Text>
            <View style={styles.tagsWrap}>
              {person.preferences.map((t, i) => (
                <View key={`${t}-${i}`} style={styles.tag}>
                  <Text style={styles.tagTxt}>{t}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        <View style={[styles.card, { flexDirection: 'row', justifyContent: 'space-between' }]}>
          <Text style={styles.body}>
            Liked: {isLiked ? 'Yes' : 'No'} · Disliked: {isDisliked ? 'Yes' : 'No'}
          </Text>
          <View style={{ flexDirection: 'row', gap: 6 }}>
            <View style={[styles.dot, isLiked && styles.dotLike]} />
            <View style={[styles.dot, isDisliked && styles.dotNope]} />
          </View>
        </View>
      </ScrollView>

      {/* Bottom action bar */}
      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.actBtn, styles.nope]}
          onPress={() => dislike(person)}
          activeOpacity={0.85}
        >
          <AntDesign name="close" size={26} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actBtn, styles.like]}
          onPress={() => like(person)}
          activeOpacity={0.85}
        >
          <Ionicons name="heart" size={26} color="#fff" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const PINK = '#FF4458';
const GREEN = '#1CD760';

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: '#fff' },
  topGrad: {
    position: 'absolute',
    left: 0, right: 0, top: 0,
    height: 90,
  },
  bottomGrad: {
    position: 'absolute',
    left: 0, right: 0, bottom: 0,
    paddingHorizontal: 16, paddingBottom: 18, paddingTop: 44, gap: 8,
  },
  header: {
    height: 48,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: { color: PINK, fontSize: 22, fontWeight: '900' },
  bullets: { flexDirection: 'row', gap: 6, alignItems: 'center' },
  bullet: {
    width: 26, height: 3, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.35)',
  },
  bulletActive: { backgroundColor: '#fff' },
  name: { color: '#fff', fontSize: 28, fontWeight: '900' },
  age: { color: '#fff', fontSize: 26, fontWeight: '800' },
  locPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12,
  },
  locTxt: { color: '#fff', fontWeight: '700' },

  sheet: { flex: 1, paddingHorizontal: 16, paddingTop: 16, backgroundColor: '#fff' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    marginBottom: 12,
  },
  section: { fontSize: 16, fontWeight: '900', color: PINK, marginBottom: 6 },
  body: { color: '#333', fontSize: 15, lineHeight: 20 },
  tagsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: { backgroundColor: '#FFE4E9', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12 },
  tagTxt: { color: PINK, fontWeight: '800' },

  actions: {
    position: 'absolute',
    left: 0, right: 0, bottom: 18,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 18,
  },
  actBtn: {
    width: 64, height: 64,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 10,
  },
  like: { backgroundColor: GREEN },
  nope: { backgroundColor: PINK },
  dot: { width: 10, height: 10, borderRadius: 6, backgroundColor: '#eee' },
  dotLike: { backgroundColor: GREEN },
  dotNope: { backgroundColor: PINK },
});
