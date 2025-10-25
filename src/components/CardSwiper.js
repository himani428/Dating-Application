import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import Swiper from 'react-native-deck-swiper';
import { LinearGradient } from 'expo-linear-gradient';

export default function CardSwiper({ data, onSwipedRight, onSwipedLeft }) {
  return (
    <Swiper
      cards={data}
      renderCard={(card) =>
        card ? (
          <View style={styles.card}>
            <Image source={{ uri: card.image }} style={styles.image} />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.7)']}
              style={styles.gradient}
            >
              <Text style={styles.name}>
                {card.name}, {card.age}
              </Text>
            </LinearGradient>
          </View>
        ) : (
          <View style={styles.card}>
            <Text style={styles.noMore}>No more people nearby 💔</Text>
          </View>
        )
      }
      onSwipedRight={(i) => onSwipedRight(data[i])}
      onSwipedLeft={(i) => onSwipedLeft(data[i])}
      stackSize={4}
      backgroundColor={'#f2f2f2'}
      cardVerticalMargin={20}
      animateCardOpacity
      overlayLabels={{
        left: {
          title: 'NOPE',
          style: {
            label: styles.nopeLabel,
            wrapper: styles.nopeWrapper,
          },
        },
        right: {
          title: 'LIKE',
          style: {
            label: styles.likeLabel,
            wrapper: styles.likeWrapper,
          },
        },
      }}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 0.75,
    borderRadius: 20,
    backgroundColor: '#fff',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 8,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 120,
    padding: 15,
    justifyContent: 'flex-end',
  },
  name: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  noMore: {
    fontSize: 20,
    textAlign: 'center',
    marginTop: 50,
  },
  likeLabel: {
    backgroundColor: 'green',
    color: 'white',
    fontSize: 24,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  likeWrapper: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    marginTop: 20,
    marginLeft: 20,
  },
  nopeLabel: {
    backgroundColor: 'red',
    color: 'white',
    fontSize: 24,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  nopeWrapper: {
    flexDirection: 'column',
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
    marginTop: 20,
    marginRight: 20,
  },
});
