import { useEffect } from 'react';
import { Tabs } from 'expo-router';
import * as NavigationBar from 'expo-navigation-bar';
import { StatusBar } from 'expo-status-bar';
import { AntDesign } from '@expo/vector-icons';

export default function TabLayout() {
  useEffect(() => {
    NavigationBar.setBackgroundColorAsync('#121212');   // dark background
    NavigationBar.setButtonStyleAsync('light');         // light icons
  }, []);

  return (
    <>
      <Tabs
        screenOptions={{
          tabBarStyle: {
            height: 100,
            
            backgroundColor: '#E38E49',
            borderTopWidth: 0,
          },
          tabBarActiveTintColor: '#0A3981',
          tabBarInactiveTintColor: '#ffffffff',
        }}
      >
        
        <Tabs.Screen
          name="Manufacturing"
          options={{
            headerShown: true,
            title: 'Feeds',
            tabBarIcon: ({ color, size }) => (
              <AntDesign name="dashboard" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="Decks"
          options={{
            headerShown: true,
            title: 'Decks',
            tabBarIcon: ({ color, size }) => (
              <AntDesign name="qrcode" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="Search"
          options={{
            headerShown: false,
            title: 'Search',
            tabBarIcon: ({ color, size }) => (
              <AntDesign name="shoppingcart" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="index"
          options={{
            headerShown: false,
            title: 'Home',
            tabBarIcon: ({ color, size }) => (
              <AntDesign name="home" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="Collections"
          options={{
            headerShown: true,
            title: 'Collections',
            tabBarIcon: ({ color, size }) => (
              <AntDesign name="shoppingcart" color={color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="UserPage"
          options={{
            headerShown: false,
            title: 'User',
            tabBarIcon: ({ color, size }) => (
              <AntDesign name="user" color={color} size={size} />
            ),
          }}
        />
      </Tabs>
    </>
  );
}
