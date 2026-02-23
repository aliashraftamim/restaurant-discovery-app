import React, { useRef } from 'react';
import { Animated, Dimensions, Image, StyleSheet, View } from 'react-native';
import PagerView from 'react-native-pager-view';

const { width } = Dimensions.get('window');

interface Props {
  images: string[];
  onPageChange?: (index: number) => void;
}

function OnboardingCarousel({ images, onPageChange }: Props) {
  const scrollOffset = useRef(new Animated.Value(0)).current;

  return (
    <View style={styles.container}>
      <PagerView
        style={styles.pager}
        initialPage={0}
        overdrag={true}
        onPageScroll={Animated.event(
          [{ nativeEvent: { offset: scrollOffset } }],
          { useNativeDriver: false },
        )}
        onPageSelected={e => onPageChange?.(e.nativeEvent.position)}
      >
        {images.map((uri, index) => (
          <View key={index} style={styles.page}>
            <Animated.View
              style={[
                styles.imageWrapper,
                {
                  transform: [
                    {
                      scale: scrollOffset.interpolate({
                        inputRange: [-1, 0, 1],
                        outputRange: [0.95, 1, 0.95],
                      }),
                    },
                  ],
                  opacity: scrollOffset.interpolate({
                    inputRange: [-1, 0, 1],
                    outputRange: [0.7, 1, 0.7],
                  }),
                },
              ]}
            >
              <Image source={{ uri }} style={styles.image} />
            </Animated.View>
          </View>
        ))}
      </PagerView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 280,
    width,
  },
  pager: {
    flex: 1,
  },
  page: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageWrapper: {
    width: '100%',
    height: 248,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    paddingBottom: 8,
  },
  indicatorDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#ddd',
  },
});

export default OnboardingCarousel;
