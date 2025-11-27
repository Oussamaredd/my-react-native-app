// app/components/Compteur.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, TextStyle } from 'react-native';

interface CompteurProps {
  readonly name: string;
  readonly newValue: number;
  readonly setValue: (value: number) => void;
  readonly textStyle?: TextStyle;
}

export default function Compteur({
  name,
  newValue,
  setValue,
  textStyle,
}: CompteurProps) {
  const [count, setCount] = useState(newValue);

  useEffect(() => {
    setCount(newValue);
  }, [newValue]);

  const handleIncrement = () => {
    const next = count + 1;
    setCount(next);
    setValue(next);
  };

  const handleReset = () => {
    setCount(0);
    setValue(0);
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.text, textStyle]}>
        Name: {name} and Count: {count}
      </Text>

      <Button title="+1" onPress={handleIncrement} />

      <View style={styles.resetButton}>
        <Button title="Reset" color="#ff4d4d" onPress={handleReset} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 18,
    marginBottom: 10,
  },
  resetButton: {
    marginTop: 10,
  },
});
