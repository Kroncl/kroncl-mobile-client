import { View, StyleSheet, Animated, Easing } from 'react-native';
import { useEffect, useRef } from 'react';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'leader' | 'contrast' | 'accent' | 'brand';
}

export default function Spinner({ 
  size = 'md', 
  variant = 'default' 
}: SpinnerProps) {
  const spinValue = useRef(new Animated.Value(0)).current;
  const animationRef = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    const startAnimation = () => {
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: false,
      }).start(({ finished }) => {
        if (finished) {
          spinValue.setValue(0);
          startAnimation();
        }
      });
    };

    startAnimation();

    return () => {
      spinValue.stopAnimation();
    };
  }, []);

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const getColor = () => {
    switch (variant) {
      case 'contrast': return '#000000';
      case 'accent': return '#FF6B6B';
      case 'brand': return '#4A90E2';
      case 'leader': return '#FFD93D';
      default: return '#CCCCCC';
    }
  };

  const getSize = () => {
    switch (size) {
      case 'sm': return 24;
      case 'lg': return 48;
      default: return 32;
    }
  };

  const spinnerSize = getSize();
  const color = getColor();

  return (
    <Animated.View
      style={{
        width: spinnerSize,
        height: spinnerSize,
        borderWidth: 3.5,
        borderColor: color + '40',
        borderTopColor: color,
        borderRadius: spinnerSize / 2,
        transform: [{ rotate: spin }],
      }}
    />
  );
}