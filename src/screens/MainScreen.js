import React, { useMemo, useRef, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import TopBar from '../components/TopBar';
import SwiperDeck from '../components/SwiperDeck';
import ActionBar from '../components/ActionBar';
import { useOpponentQuery } from '../hooks/useOpponentQuery';
import { useMatchStore } from '../store/matchStore';

export default function MainScreen({ navigation }) {
  const { data, fetchNextPage, isLoading, isFetching, refetch, isRefetching } = useOpponentQuery();
  const like = useMatchStore((s) => s.likePerson);
  const nope = useMatchStore((s) => s.dislikePerson);

  const people = useMemo(() => (data?.pages ?? []).flat(), [data]);

  const deckRef = useRef(null);
  const [refReady, setRefReady] = useState(false);
  const [deckKey, setDeckKey] = useState(1); // force remount on reload

  const setDeckRef = (r) => {
    deckRef.current = r?.current;
    setRefReady(!!deckRef.current);
  };

  const handleEnd = () => {
    if (!isFetching) fetchNextPage();
  };

  const handleReload = async () => {
    await refetch();
    setDeckKey((k) => k + 1); // reset swiper index
  };

  const noCards = !isLoading && people.length === 0;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <TopBar photoIndex={0} totalPhotos={3} />

      {!isLoading && !noCards && (
        <React.Fragment key={deckKey}>
          <SwiperDeck
            data={people}
            onLike={(p) => like(p)}
            onNope={(p) => nope(p)}
            onEnd={handleEnd}
            setSwiperRefOut={setDeckRef}
          />
        </React.Fragment>
      )}

      {isLoading && <></>}

      <ActionBar
        loading={isRefetching}
        disableSwipes={!refReady || (noCards && !isRefetching)}
        onReload={handleReload}
        onNope={() => deckRef.current?.swipeLeft?.()}
        onLike={() => deckRef.current?.swipeRight?.()}
        onGemini={() => navigation.navigate('Liked')}
      />
    </SafeAreaView>
  );
}
