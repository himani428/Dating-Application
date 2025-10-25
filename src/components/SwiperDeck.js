import React, { useEffect, useRef } from 'react';
import { Dimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Swiper from 'react-native-deck-swiper';
import ProfileCard from './ProfileCard';

export default function SwiperDeck({
  data = [],
  onLike,
  onNope,
  onEnd,            // parent will fetch/append more
  setSwiperRefOut,
}) {
  const insets = useSafeAreaInsets();
  const ref = useRef(null);
  const { width: W, height: H } = Dimensions.get('window');

  // freeze identity list once per mount (only for index→card mapping)
  const mountedCardsRef = useRef([]);
  const mountedOnceRef = useRef(false);
  if (!mountedOnceRef.current) {
    mountedCardsRef.current = Array.isArray(data) ? [...data] : [];
    mountedOnceRef.current = true;
  }

  useEffect(() => {
    setSwiperRefOut?.({ current: ref.current });
  }, [setSwiperRefOut]);

  const TOP = 70 + insets.top;
  const BOTTOM = 110 + insets.bottom;
  const PADDING = 24;
  const CARD_HEIGHT = Math.max(420, H - TOP - BOTTOM - PADDING);

  const resolveCard = (idx) => mountedCardsRef.current[idx] ?? data[idx];
  const safeCall = (idx, cb) => {
    const card = resolveCard(idx);
    if (card && cb) cb(card);
  };

  // Gentle prefetch: after a swipe completes, if 0–1 cards remain,
  // queue onEnd() on the next frame. This avoids the mid-gesture stutter.
  const maybePrefetch = (i) => {
    const remaining = data.length - (i + 1);
    if (remaining <= 1) {
      requestAnimationFrame(() => setTimeout(() => onEnd?.(), 0));
    }
  };

  return (
    <View
      style={{ flex: 1, paddingHorizontal: 12, paddingTop: 8, paddingBottom: BOTTOM }}
      pointerEvents="box-none"
    >
      <Swiper
        ref={ref}
        cards={data}
        renderCard={(card) => <ProfileCard person={card} height={CARD_HEIGHT} deckMode />}
        cardStyle={{ borderRadius: 20, overflow: 'hidden', backgroundColor: '#eee' }}
        onSwipedRight={(i) => { safeCall(i, onLike); maybePrefetch(i); }}
        onSwipedLeft={(i) => { safeCall(i, onNope); maybePrefetch(i); }}
        onSwipedAll={onEnd}
        backgroundColor="#fff"
        stackSize={3}
        stackSeparation={14}
        stackScale={8}
        verticalSwipe={false}
        horizontalSwipe
        cardVerticalMargin={12}
        horizontalThreshold={W * 0.16}
        overlayOpacityHorizontalThreshold={0.35}
        swipeAnimationDuration={240}
        disableTopSwipe
        disableBottomSwipe
        useViewOverflow
        outputRotationRange={['-9deg', '0deg', '9deg']}
        animateCardOpacity={false}
        animateOverlayLabelsOpacity
        overlayLabels={{
          left: {
            title: 'NOPE',
            style: {
              label: {
                backgroundColor: '#FF2D55',
                color: '#fff',
                fontSize: 22,
                paddingHorizontal: 16,
                paddingVertical: 6,
                borderRadius: 10,
                fontWeight: '900',
              },
              wrapper: { alignItems: 'flex-end', marginTop: 16, marginRight: 16 },
            },
          },
          right: {
            title: 'LIKE',
            style: {
              label: {
                backgroundColor: '#1CD760',
                color: '#fff',
                fontSize: 22,
                paddingHorizontal: 16,
                paddingVertical: 6,
                borderRadius: 10,
                fontWeight: '900',
              },
              wrapper: { alignItems: 'flex-start', marginTop: 16, marginLeft: 16 },
            },
          },
        }}
      />
    </View>
  );
}
