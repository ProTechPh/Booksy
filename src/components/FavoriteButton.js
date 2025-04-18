import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../services/AppContext';

const FavoriteButton = ({ isFavorite, onPress, size = 24, style, darkMode: propDarkMode }) => {
  // Get darkMode from context if not provided as a prop
  const { darkMode: contextDarkMode } = useAppContext();
  const darkMode = propDarkMode !== undefined ? propDarkMode : contextDarkMode;

  // Dynamic styles based on dark mode
  const dynamicStyles = {
    container: {
      backgroundColor: darkMode ? 'rgba(30, 30, 30, 0.9)' : 'rgba(255, 255, 255, 0.9)',
      shadowColor: darkMode ? '#000' : '#000',
    },
    icon: {
      color: isFavorite ? '#ff3b30' : darkMode ? '#9E9E9E' : '#8E8E93',
    }
  };

  return (
    <TouchableOpacity 
      style={[styles.container, dynamicStyles.container, style]} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Ionicons 
        name={isFavorite ? 'heart' : 'heart-outline'} 
        size={size} 
        color={dynamicStyles.icon.color}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 8,
    borderRadius: 20,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
});

export default FavoriteButton; 