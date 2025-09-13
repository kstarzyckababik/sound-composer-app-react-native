import React from 'react';
import { Pressable, Text } from 'react-native';
import { Audio } from 'expo-av';

export default function PadButton({ label, soundFile, color, onPressExtra }) {
  const playSound = async () => {
    try {
      const { sound } = await Audio.Sound.createAsync(soundFile);
      await sound.playAsync();
      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.didJustFinish) {
          sound.unloadAsync();
        }
      });
    } catch (error) {
      console.log('Error playing sound:', error);
    }
  };

  const handlePress = () => {
    playSound();
    if (onPressExtra) {
      onPressExtra(label, soundFile);
    }
  };

  return (
    <Pressable
      onPress={handlePress}
      style={{
        backgroundColor: color || 'black',
        width: 80,
        height: 80,
        justifyContent: 'center',
        alignItems: 'center',
        margin: 5,
        borderRadius: 10,
      }}
    >
      <Text style={{ color: 'white', fontWeight: 'bold' }}>{label}</Text>
    </Pressable>
  );
}
