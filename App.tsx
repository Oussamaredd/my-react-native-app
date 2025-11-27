// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';

import { FilmProvider } from './app/context/FilmContext';
import Search from './app/screens/Search';
import Details from './app/screens/Details';
import Settings from './app/screens/Settings';
import { ThemeProvider } from './app/context/themeContext';

const Tab = createBottomTabNavigator();

// Helper function to get the appropriate icon for each tab
const getTabBarIcon =
  (routeName: string) =>
  ({ color, size }: { color: string; size: number }) => {
    let iconName: string;

    if (routeName === 'Search') {
      iconName = 'home-outline';
    } else if (routeName === 'Details') {
      iconName = 'list-outline';
    } else if (routeName === 'Settings') {
      iconName = 'settings-outline';
    } else {
      iconName = 'help-outline';
    }

    return <Ionicons name={iconName as any} size={size} color={color} />;
  };

export default function App() {
  return (
    <ThemeProvider>
      <FilmProvider>
        <NavigationContainer>
          <Tab.Navigator
            screenOptions={({ route }) => ({
              headerShown: false,
              tabBarIcon: getTabBarIcon(route.name),
            })}
          >
            <Tab.Screen name="Search" component={Search} />
            <Tab.Screen
              name="Details"
              component={Details as any}
            />
            <Tab.Screen name="Settings" component={Settings} />
          </Tab.Navigator>
        </NavigationContainer>
      </FilmProvider>
    </ThemeProvider>
  );
}
