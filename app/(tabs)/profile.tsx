import React, { useEffect, useState } from 'react';
import { Alert, Image, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import globalStyles from '../../styles/global';

function AnimatedFields() {
  const [name, setName] = useState('');
  const [secondName, setSecondName] = useState('');
  const isFocused = useIsFocused();

  const inputOpacity_1 = useSharedValue(0);
  const inputTranslateY_1 = useSharedValue(20);
  const inputOpacity_2 = useSharedValue(0);
  const inputTranslateY_2 = useSharedValue(20);

  const animatedFieldsStyle_1 = useAnimatedStyle(() => ({
    opacity: inputOpacity_1.value,
    transform: [{ translateY: inputTranslateY_1.value }],
  }));

  const animatedFieldsStyle_2 = useAnimatedStyle(() => ({
    opacity: inputOpacity_2.value,
    transform: [{ translateY: inputTranslateY_2.value }],
  }));

  useEffect(() => {
    if (!isFocused) return;

    inputOpacity_1.value = 0;
    inputTranslateY_1.value = 20;
    inputOpacity_2.value = 0;
    inputTranslateY_2.value = 20;

    inputOpacity_1.value = withDelay(200, withTiming(1, { duration: 500 }));
    inputTranslateY_1.value = withDelay(200, withTiming(0, { duration: 500 }));

    inputOpacity_2.value = withDelay(400, withTiming(1, { duration: 500 }));
    inputTranslateY_2.value = withDelay(400, withTiming(0, { duration: 500 }));
  }, [
    inputOpacity_1,
    inputOpacity_2,
    inputTranslateY_1,
    inputTranslateY_2,
    isFocused,
  ]);

  const handleSave = () => {
    Alert.alert('Інформація', `Користувач: ${name}\nСтатус: ${secondName}`);
  };

  const handleClear = () => {
    setName('');
    setSecondName('');
  };

  return (
    <View style={globalStyles.fieldsContainer}>
      <Animated.View style={animatedFieldsStyle_1}>
        <TextInput
          placeholder="Введіть ваше ім'я"
          value={name}
          onChangeText={setName}
          style={globalStyles.input}
        />
      </Animated.View>

      <Animated.View style={animatedFieldsStyle_2}>
        <TextInput
          placeholder="Введіть вашу роль"
          value={secondName}
          onChangeText={setSecondName}
          style={globalStyles.input}
        />
      </Animated.View>

      <View style={globalStyles.rowContainer}>
        <Pressable style={[globalStyles.button, globalStyles.primaryButton]} onPress={handleSave}>
          <Text style={globalStyles.buttonText}>Зберегти</Text>
        </Pressable>

        <Pressable style={[globalStyles.button, globalStyles.redBtn]} onPress={handleClear}>
          <Text style={globalStyles.buttonText}>Очистити</Text>
        </Pressable>
      </View>
    </View>
  );
}

export default function Profile() {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={globalStyles.scrollRoot}
      contentContainerStyle={globalStyles.profileContainer}>
      <Text style={globalStyles.titleText}>Профіль — BOLOHAN DANIIL</Text>
      <Image source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} style={globalStyles.avatar} />
      <AnimatedFields />
    </ScrollView>
  );
}

