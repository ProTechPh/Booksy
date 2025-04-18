import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { commonStyles } from '../styles/commonStyles';
import { useAppContext } from '../services/AppContext';

const AppButton = ({ 
  title, 
  onPress, 
  style, 
  textStyle, 
  secondary = false, 
  disabled = false,
  darkMode: propDarkMode // Allow passing darkMode as a prop
}) => {
  // Get darkMode from context if not provided as a prop
  const { darkMode: contextDarkMode } = useAppContext();
  const darkMode = propDarkMode !== undefined ? propDarkMode : contextDarkMode;
  
  // Dynamic styles based on dark mode
  const dynamicStyles = {
    button: {
      backgroundColor: darkMode 
        ? (secondary ? '#333333' : '#3a4db7') 
        : (secondary ? commonStyles.buttonSecondary.backgroundColor : commonStyles.button.backgroundColor),
      shadowColor: darkMode 
        ? 'rgba(0, 0, 0, 0.3)' 
        : (secondary ? commonStyles.buttonSecondary.shadowColor : commonStyles.button.shadowColor),
    },
    buttonText: {
      color: darkMode ? '#ffffff' : commonStyles.buttonText.color,
    }
  };
  
  return (
    <TouchableOpacity
      style={[
        secondary ? commonStyles.buttonSecondary : commonStyles.button,
        dynamicStyles.button,
        disabled && styles.disabled,
        style
      ]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text 
        style={[
          commonStyles.buttonText, 
          dynamicStyles.buttonText,
          textStyle
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  disabled: {
    opacity: 0.6,
  }
});

export default AppButton; 