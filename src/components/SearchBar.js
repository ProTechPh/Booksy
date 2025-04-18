import React from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { commonStyles } from '../styles/commonStyles';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../services/AppContext';

const SearchBar = ({ 
  placeholder = 'Search...',
  value, 
  onChangeText, 
  onSubmit,
  onClear,
  style 
}) => {
  const { darkMode } = useAppContext();

  const dynamicStyle = {
    backgroundColor: darkMode ? '#333333' : '#fff',
    borderColor: darkMode ? '#444444' : '#e0e0e0',
  };

  const textStyle = {
    color: darkMode ? '#e0e0e0' : '#2c3e50',
  };

  const iconColor = darkMode ? '#cccccc' : '#8E8E93';

  return (
    <View style={[commonStyles.searchBar, style, dynamicStyle]}>
      <Ionicons name="search" size={20} color={iconColor} />
      <TextInput 
        style={[commonStyles.searchInput, textStyle]}
        placeholder={placeholder}
        placeholderTextColor={darkMode ? '#888888' : '#8E8E93'}
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        returnKeyType="search"
        clearButtonMode="while-editing"
      />
      {value ? (
        <TouchableOpacity onPress={onClear}>
          <Ionicons name="close-circle" size={20} color={iconColor} />
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

export default SearchBar; 