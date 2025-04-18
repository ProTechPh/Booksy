import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../services/AppContext';

// Import screens
import HomeScreen from '../screens/HomeScreen';
import ServiceListScreen from '../screens/ServiceListScreen';
import ServiceDetailScreen from '../screens/ServiceDetailScreen';
import BookingScreen from '../screens/BookingScreen';
import ConfirmationScreen from '../screens/ConfirmationScreen';
import ProfileScreen from '../screens/ProfileScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import TermsOfServiceScreen from '../screens/TermsOfServiceScreen';
import PrivacyPolicyScreen from '../screens/PrivacyPolicyScreen';
import ContactSupportScreen from '../screens/ContactSupportScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Home stack navigator
const HomeStack = () => {
  const { darkMode } = useAppContext();
  
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: darkMode ? '#1e1e1e' : '#fff',
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: darkMode ? '#333333' : '#f0f0f0',
        },
        headerTintColor: darkMode ? '#ffffff' : '#2c3e50',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="HomeMain" 
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="ServiceList" 
        component={ServiceListScreen} 
        options={{ title: 'Services' }}
      />
      <Stack.Screen 
        name="ServiceDetail" 
        component={ServiceDetailScreen} 
        options={{ title: 'Service Details' }}
      />
      <Stack.Screen 
        name="Booking" 
        component={BookingScreen} 
        options={{ title: 'Book Appointment' }}
      />
      <Stack.Screen 
        name="Confirmation" 
        component={ConfirmationScreen} 
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

// Favorites stack navigator
const FavoritesStack = () => {
  const { darkMode } = useAppContext();
  
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        headerStyle: {
          backgroundColor: darkMode ? '#1e1e1e' : '#fff',
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: darkMode ? '#333333' : '#f0f0f0',
        },
        headerTintColor: darkMode ? '#ffffff' : '#2c3e50',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="FavoritesMain" 
        component={FavoritesScreen}
      />
      <Stack.Screen 
        name="ServiceDetail" 
        component={ServiceDetailScreen} 
        options={{
          headerShown: true,
          title: 'Service Details',
        }}
      />
    </Stack.Navigator>
  );
};

// Profile stack navigator
const ProfileStack = () => {
  const { darkMode } = useAppContext();
  
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        headerStyle: {
          backgroundColor: darkMode ? '#1e1e1e' : '#fff',
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: darkMode ? '#333333' : '#f0f0f0',
        },
        headerTintColor: darkMode ? '#ffffff' : '#2c3e50',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="ProfileMain" 
        component={ProfileScreen}
      />
      <Stack.Screen 
        name="TermsOfService" 
        component={TermsOfServiceScreen}
        options={{
          headerShown: false,
        }} 
      />
      <Stack.Screen 
        name="PrivacyPolicy" 
        component={PrivacyPolicyScreen}
        options={{
          headerShown: false,
        }} 
      />
      <Stack.Screen 
        name="ContactSupport" 
        component={ContactSupportScreen}
        options={{
          headerShown: false,
        }} 
      />
    </Stack.Navigator>
  );
};

// Notifications stack navigator
const NotificationsStack = () => {
  const { darkMode } = useAppContext();
  
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        headerStyle: {
          backgroundColor: darkMode ? '#1e1e1e' : '#fff',
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: darkMode ? '#333333' : '#f0f0f0',
        },
        headerTintColor: darkMode ? '#ffffff' : '#2c3e50',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="NotificationsMain" 
        component={NotificationsScreen}
      />
    </Stack.Navigator>
  );
};

// Tab navigator
const TabNavigator = () => {
  const { getUnreadNotificationsCount, darkMode } = useAppContext();
  
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Favorites') {
            iconName = focused ? 'heart' : 'heart-outline';
          } else if (route.name === 'Notifications') {
            iconName = focused ? 'notifications' : 'notifications-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#4e6cff',
        tabBarInactiveTintColor: darkMode ? '#aaaaaa' : '#8E8E93',
        tabBarStyle: {
          elevation: 0,
          borderTopWidth: 1,
          borderTopColor: darkMode ? '#333333' : '#f0f0f0',
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
          backgroundColor: darkMode ? '#1e1e1e' : '#fff',
        },
        headerShown: false,
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeStack}
        options={{
          tabBarLabel: 'Home',
        }}
      />
      <Tab.Screen 
        name="Favorites" 
        component={FavoritesStack}
        options={{
          tabBarLabel: 'Favorites',
        }}
      />
      <Tab.Screen 
        name="Notifications" 
        component={NotificationsStack}
        options={{
          tabBarLabel: 'Notifications',
          tabBarBadge: getUnreadNotificationsCount() > 0 ? getUnreadNotificationsCount() : null,
          tabBarBadgeStyle: {
            backgroundColor: '#ff3b30',
            fontSize: 10,
          },
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileStack}
        options={{
          tabBarLabel: 'Profile',
        }}
      />
    </Tab.Navigator>
  );
};

const MainNavigator = () => {
  return <TabNavigator />;
};

export default MainNavigator; 