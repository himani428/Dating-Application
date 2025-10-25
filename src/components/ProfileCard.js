import React, { useEffect, useMemo, useState, memo } from 'react';
import { View, Image, Text, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

/**
 * ProfileCard
 * - deckMode: when true, avoids mid-gesture state updates for buttery swipes
 * - disableTap: when true, card won't advance photos on tap (lets parent handle press)
 */
function ProfileCardInner({ person, height, disableTap = false, deckMode = false }) {
  const [idx, setIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [errored, setErrored] = useState(false);

  if (!person) return null;

  const pictures = person.pictures || [];
  const total = pictures.length;
  const uri = useMemo(() => pictures[idx], [pictures, idx]);

  // Reset states when photo changes (but not during deck swipes)
  useEffect(() => {
    if (deckMode) return;
    setLoading(true);
    setErrored(false);
  }, [uri, deckMode]);

  // Prefetch next image (skip in deckMode to avoid mid-gesture work)
  useEffect(() => {
    if (deckMode) return;
    if (total > 1) {
      const next = (idx + 1) % total;
      const nextUri = pictures[next];
      if (nextUri) {
        try {
          const p = Image.prefetch(nextUri);
          if (p && typeof p.then === 'function') p.catch(() => {});
        } catch {}
      }
    }
  }, [idx, total, pictures, deckMode]);

  const nextPhoto = () => {
    if (disableTap || total < 2) return;
    setIdx((p) => (p + 1) % total);
  };

  const ContentImage = () =>
    errored || !uri ? (
      <View style={[styles.image, styles.placeholder]}>
        <Text style={{ color: '#999' }}>Image unavailable</Text>
      </View>
    ) : (
      <Image
        key={uri}
        source={{ uri }}
        style={styles.image}
        resizeMode="cover"
        onLoadEnd={() => {
          if (!deckMode) setLoading(false);
        }}
        onError={() => {
          if (!deckMode) {
            setLoading(false);
            setErrored(true);
          }
        }}
      />
    );

  // Do not capture taps when disableTap (so parent touchables work)
  const Container = disableTap ? View : Pressable;
  const containerProps = disableTap ? {} : { onPress: nextPhoto };

  return (
    <Container
      {...containerProps}
      style={[
        styles.card,
        { willChange: 'transform' }, // hint for RN Web compositor
        deckMode ? styles.cardDeck : null,
        height ? { height } : { flex: 1 },
      ]}
    >
      <ContentImage />

      {/* Hide loader in deckMode to avoid extra layers/updates while swiping */}
      {!deckMode && loading && (
        <View style={styles.loaderOverlay}>
          <ActivityIndicator size="large" />
        </View>
      )}

      <LinearGradient colors={['transparent', 'rgba(0,0,0,0.85)']} style={styles.gradient}>
        <Text style={styles.name}>
          {person.name} <Text style={styles.age}>{person.age}</Text>
        </Text>
        <View style={styles.locationPill}>
          <Text style={styles.locationText}>{person.location}</Text>
        </View>
      </LinearGradient>
    </Container>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#eee',
    // keep this flat; shadows on animated views cause flicker on web
  },
  cardDeck: {
    // reserved for any deck-specific tweaks; keep it visually light
  },
  image: { width: '100%', height: '100%' },
  placeholder: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#f2f2f2' },
  loaderOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingBottom: 22,
    paddingTop: 44,
    gap: 8,
  },
  name: { color: '#fff', fontSize: 28, fontWeight: '900' },
  age: { color: '#fff', opacity: 0.95, fontWeight: '700' },
  locationPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  locationText: { color: '#fff', fontWeight: '700' },
});

// Memoize so it doesn't re-render mid-swipe unless identity/size/flags change
const ProfileCard = memo(
  ProfileCardInner,
  (prev, next) =>
    prev.person?.id === next.person?.id &&
    prev.height === next.height &&
    prev.disableTap === next.disableTap &&
    prev.deckMode === next.deckMode
);

export default ProfileCard;
