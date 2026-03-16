import React, { useState } from 'react';
import {
  LayoutAnimation,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  UIManager,
  View,
} from 'react-native';
import Animated, {
  withDelay,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import globalStyles from '../../styles/global';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

function InfoBlock() {
  const [expanded, setExpanded] = useState(false);

  const toggleBox = () => {
    LayoutAnimation.configureNext({
      ...LayoutAnimation.Presets.easeInEaseOut,
      duration: 400,
    });
    setExpanded(!expanded);
  };

  return (
    <View style={styles.section}>
      <Pressable style={globalStyles.button} onPress={toggleBox}>
        <Text style={globalStyles.buttonText}>{expanded ? 'Приховати блок' : 'Показати блок'}</Text>
      </Pressable>

      {expanded && (
        <View style={styles.infoBlock}>
          <Text style={styles.infoText}>
            Цей блок з&apos;являється плавно завдяки лише одному рядку коду LayoutAnimation.
          </Text>
        </View>
      )}
    </View>
  );
}

function ReanimatedBlock() {
  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }, { rotate: `${rotation.value}deg` }],
  }));

  const handleAnimate = () => {
    scale.value = withSequence(withSpring(1.3), withSpring(1));
    rotation.value = withTiming(rotation.value + 90, { duration: 500 });
  };

  return (
    <View style={styles.reanimatedSection}>
      <Pressable style={styles.squarePressable} onPress={handleAnimate}>
        <Animated.View style={[styles.square, animatedStyle]} />
      </Pressable>
      <Text style={styles.helperText}>Натисніть на квадрат для взаємодії</Text>
    </View>
  );
}

export default function Sandbox() {
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.titleText}>Пісочниця — BOLOHAN DANIIL</Text>
      <InfoBlock />
      <ReanimatedBlock />
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    width: '100%',
    alignItems: 'center',
  },
  infoBlock: {
    marginTop: 14,
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
  },
  infoText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#333',
    textAlign: 'center',
  },
  reanimatedSection: {
    marginTop: 36,
    borderTopWidth: 1,
    borderTopColor: '#d1d1d6',
    paddingTop: 24,
    width: '100%',
    alignItems: 'center',
  },
  squarePressable: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  square: {
    width: 100,
    height: 100,
    backgroundColor: '#ff6347',
    borderRadius: 10,
    marginBottom: 60,
  },
  helperText: {
    fontSize: 15,
    color: '#333',
    textAlign: 'center',
  },
});
