import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TopBar({ photoIndex, totalPhotos }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.container, { paddingTop: insets.top + 8 }]}>
      <Text style={styles.logo}>tinder</Text>
      <View style={styles.progressRow}>
        {Array.from({ length: totalPhotos }).map((_, i) => (
          <View key={i} style={[styles.bar, i <= photoIndex ? styles.barActive : styles.barInactive]} />
        ))}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container:{paddingHorizontal:16,backgroundColor:'#fff'},
  logo:{color:'#FF4458',fontSize:24,fontWeight:'800',marginBottom:10},
  progressRow:{flexDirection:'row',gap:6,marginBottom:8},
  bar:{height:4,flex:1,borderRadius:2},
  barActive:{backgroundColor:'#222'},
  barInactive:{backgroundColor:'#ddd'},
});
