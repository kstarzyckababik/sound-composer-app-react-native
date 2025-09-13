import React, { useState, useRef } from 'react';
import { SafeAreaView, View, StyleSheet, Button } from 'react-native';
import PadButton from './components/PadButton';
import { Audio } from 'expo-av';

export default function App() {
  const [isRecording, setIsRecording] = useState(false);
  const [sequence, setSequence] = useState([]);
  const startTimeRef = useRef(null);

  const pads = [
    { label: 'Kick', sound: require('./assets/sounds/kick.wav'), color: '#FFD700' },
    { label: 'Snare', sound: require('./assets/sounds/snare.wav'), color: '#FF8C00' },
    { label: 'HiHat', sound: require('./assets/sounds/hihat.wav'), color: '#DA70D6' },
    { label: 'Clap', sound: require('./assets/sounds/clap.wav'), color: '#00BFFF' },
    { label: 'Tom', sound: require('./assets/sounds/tom.wav'), color: '#FF4500' },
    { label: 'Cymbal', sound: require('./assets/sounds/cymbal.wav'), color: '#3CB371' },
    { label: 'Perc', sound: require('./assets/sounds/perc.wav'), color: '#FF1493' },
    { label: 'Cowbell', sound: require('./assets/sounds/cowbell.wav'), color: '#20B2AA' },
    { label: 'Shaker', sound: require('./assets/sounds/shaker.wav'), color: '#BA55D3' },
    { label: 'Click', sound: require('./assets/sounds/click.wav'), color: '#FF6347' },
    { label: 'Crash', sound: require('./assets/sounds/crash.wav'), color: '#2E8B57' },
    { label: 'Ride', sound: require('./assets/sounds/ride.wav'), color: '#1E90FF' },
    { label: 'OpenHat', sound: require('./assets/sounds/openhat.wav'), color: '#FFDAB9' },
    { label: 'Rim', sound: require('./assets/sounds/rim.wav'), color: '#8B0000' },
    { label: 'Clap2', sound: require('./assets/sounds/clap2.wav'), color: '#48D1CC' },
    { label: 'Bass', sound: require('./assets/sounds/bass.wav'), color: '#A0522D' },
  ];

  const handlePadPress = (label, soundFile) => {
    if (isRecording) {
      const now = Date.now();
      if (!startTimeRef.current) {
        startTimeRef.current = now;
      }
      const time = now - startTimeRef.current;
      setSequence((prev) => [...prev, { label, soundFile, time }]);
    }
  };

  const playSequence = async () => {
    if (sequence.length === 0) return;

    sequence.forEach(({ soundFile, time }) => {
      setTimeout(async () => {
        const { sound } = await Audio.Sound.createAsync(soundFile);
        await sound.playAsync();
        sound.setOnPlaybackStatusUpdate((status) => {
          if (status.didJustFinish) {
            sound.unloadAsync();
          }
        });
      }, time);
    });
  };

  const toggleRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      startTimeRef.current = null;
    } else {
      setSequence([]);
      setIsRecording(true);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.controls}>
        <Button
          title={isRecording ? "Stop Recording" : "Start Recording"}
          onPress={toggleRecording}
          color={isRecording ? "red" : "green"}
        />
        <Button title="Play Loop" onPress={playSequence} color="orange" />
      </View>
      <View style={styles.grid}>
        {pads.map((pad, index) => (
          <PadButton
            key={index}
            label={pad.label}
            soundFile={pad.sound}
            color={pad.color}
            onPressExtra={handlePadPress}
          />
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  controls: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 10,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 360,
    justifyContent: 'center',
  },
});
