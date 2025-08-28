// Navigation Configuration
// Version: 1.0.0
// Created: 2025-08-28
// Updated: 2025-08-28
// Author: Kim Hsiao

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { MaterialIcons } from '@expo/vector-icons';

// Screens
import MapScreen from '@components/map/MapScreen';
import LocationEditorScreen from '@components/editor/LocationEditorScreen';
import BlogEditorScreen from '@components/editor/BlogEditorScreen';
import ProfileScreen from '@components/profile/ProfileScreen';
import SocialFeedScreen from '@components/social/SocialFeedScreen';
import ChatScreen from '@components/chat/ChatScreen';

// Types
import { ColorSchemeName } from 'react-native';

// Create navigators
const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Tab Navigator
function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: React.ComponentProps<typeof MaterialIcons>['name'] =
            'map';

          if (route.name === 'Map') {
            iconName = 'map';
          } else if (route.name === 'Feed') {
            iconName = 'rss-feed';
          } else if (route.name === 'Profile') {
            iconName = 'person';
          } else if (route.name === 'Chat') {
            iconName = 'chat';
          }

          return <MaterialIcons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#0ea5e9',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Map" component={MapScreen} />
      <Tab.Screen name="Feed" component={SocialFeedScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Chat" component={ChatScreen} />
    </Tab.Navigator>
  );
}

// Main Navigator
export default function Navigation({
  colorScheme,
}: {
  colorScheme: ColorSchemeName;
}) {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Main"
          component={TabNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="LocationEditor"
          component={LocationEditorScreen}
          options={{ title: 'Edit Location' }}
        />
        <Stack.Screen
          name="BlogEditor"
          component={BlogEditorScreen}
          options={{ title: 'Edit Blog' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
