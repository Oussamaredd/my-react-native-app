/*
import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function Compteur(props: any) {
  const [count, setCount] = useState(props.newValue);


  return (
    <View style={styles.container}>
      <Text style={[styles.text, props.textStyle]}>Name: {props.name} and Count: {count} </Text>

      <Button title="+1" onPress={() => { setCount(count + 1); props.setValue(count + 1);
      }} />

      <View style={styles.resetButton}>
        <Button
          title="Reset"
          color="#ff4d4d"
          onPress={() => {
            setCount(0);
            props.setValue(0);
          }}
        />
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
*/