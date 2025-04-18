import React from 'react';
import { TouchableOpacity, StyleSheet, View, Text, Animated } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useAppContext } from '../services/AppContext';

const DarkModeToggle = ({ style, showLabel = false }) => {
  const { darkMode, toggleDarkMode } = useAppContext();
  
  return (
    <View style={[styles.container, style]}>
      {showLabel && (
        <Text style={[
          styles.label, 
          { color: darkMode ? '#e0e0e0' : '#2c3e50' }
        ]}>
          {darkMode ? 'Dark Mode' : 'Light Mode'}
        </Text>
      )}
      
      <TouchableOpacity 
        style={[
          styles.toggle, 
          { backgroundColor: darkMode ? '#333' : '#f0f0f0' }
        ]} 
        onPress={toggleDarkMode}
        activeOpacity={0.7}
      >
        <Animated.View 
          style={[
            styles.toggleCircle,
            { 
              backgroundColor: darkMode ? '#4e6cff' : '#fff',
              transform: [{ translateX: darkMode ? 22 : 0 }]
            }
          ]}
        >
          <Ionicons
            name={darkMode ? 'moon' : 'sunny'} 
            size={16} 
            color={darkMode ? '#fff' : '#ff9500'} 
          />
        </Animated.View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    marginRight: 10,
    fontSize: 14,
    fontWeight: '500',
  },
  toggle: {
    width: 50,
    height: 28,
    borderRadius: 14,
    padding: 2,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
  },
  toggleCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: 'rgba(0, 0, 0, 0.3)',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 2,
  },
});

export default DarkModeToggle; 