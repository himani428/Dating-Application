import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const t = setTimeout(() => navigation.replace('Main'), 1200);
    return () => clearTimeout(t);
  }, [navigation]);

  return (
    <View style={styles.container}><Text style={styles.logo}>tinder</Text></View>
  );
}
const styles = StyleSheet.create({
  container:{flex:1,backgroundColor:'#fff',alignItems:'center',justifyContent:'center'},
  logo:{color:'#FF4458',fontSize:44,fontWeight:'900',letterSpacing:1},
});
