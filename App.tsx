
/*
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Button, Text } from 'react-native';
import Compteur from './app/compteur';
import { ThemeProvider, ThemeContext } from './app/themeContext';
*/
import React, { useState, useContext } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Search from './app/Search';
import Settings from './app/Settings';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <>
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={Search} />
      <Tab.Screen name="Settings" component={Settings} />
    </Tab.Navigator>
  <Search /> </>
  );
}


/*
function Content() {
  const { theme, isDarkMode, setIsDarkMode } = useContext(ThemeContext);
  const [test, setTest] = useState(0);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>

      <Compteur name="Toto" newValue={test} setValue={setTest} textStyle={{ color: theme.textColor }} />

    <View style={styles.bottomButton}>
      <Button
        title={isDarkMode ? 'lightTheme' : 'darkTheme'}
        onPress={() => setIsDarkMode(!isDarkMode)} 
      />
    </View>

      <StatusBar style="auto" />
    </View>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Content />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    marginVertical: 20,
  },
  bottomButton: {
    flexGrow: 1,
    justifyContent: 'flex-end',
  },
});
*/
