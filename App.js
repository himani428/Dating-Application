import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import MainScreen from './src/screens/MainScreen';
import LikedListScreen from './src/screens/LikedListScreen';
import ProfileDetail from './src/screens/ProfileDetail';

import { useLikeCounters } from './src/store/matchStore';

const Stack = createNativeStackNavigator();
const queryClient = new QueryClient();

/**
 * Background watcher that simulates the "cronjob":
 * if someone crosses 50 likes, we'd notify the admin.
 * (Purely console-based since there's no backend.)
 */
function CronWatcher() {
  const { current: counters } = useLikeCounters();

  React.useEffect(() => {
    const iv = setInterval(() => {
      // read latest counters each tick
      const entries = Object.entries(counters || {});
      for (const [id, n] of entries) {
        if (typeof n === 'number' && n >= 50) {
          // simulate email to admin
          // eslint-disable-next-line no-console
          console.log(`[cron] notify admin: person ${id} has ${n} likes`);
        }
      }
    }, 10_000); // every 10s
    return () => clearInterval(iv);
  }, [counters]);

  return null;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <NavigationContainer>
          <CronWatcher />
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Main" component={MainScreen} />
            <Stack.Screen name="Liked" component={LikedListScreen} />
            <Stack.Screen name="ProfileDetail" component={ProfileDetail} options={{ headerShown: false }} />
          </Stack.Navigator>
        </NavigationContainer>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
