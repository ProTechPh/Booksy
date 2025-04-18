import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { commonStyles } from '../styles/commonStyles';
import { useAppContext } from '../services/AppContext';

const ServiceCard = ({ service, onPress }) => {
  const { darkMode } = useAppContext();
  
  const dynamicStyles = {
    card: {
      backgroundColor: darkMode ? '#2c2c2c' : 'white',
      borderColor: darkMode ? '#444444' : 'rgba(230, 230, 230, 0.5)',
    },
    title: {
      color: darkMode ? '#ffffff' : '#2c3e50',
    },
    text: {
      color: darkMode ? '#e0e0e0' : '#2c3e50',
    },
    lightText: {
      color: darkMode ? '#9e9e9e' : '#7f8c8d',
    }
  };
  
  return (
    <TouchableOpacity style={[commonStyles.card, styles.card, dynamicStyles.card]} onPress={onPress}>
      <Image 
        source={{ uri: service.image }} 
        style={styles.image} 
        resizeMode="cover" 
      />
      <View style={styles.content}>
        <Text style={[commonStyles.subtitle, dynamicStyles.title]}>{service.name}</Text>
        <Text style={[commonStyles.text, dynamicStyles.text]}>{service.category}</Text>
        <View style={commonStyles.spaceBetween}>
          <Text style={styles.price}>${service.price}</Text>
          <Text style={[commonStyles.textLight, dynamicStyles.lightText]}>{service.duration} min</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 0,
    overflow: 'hidden',
  },
  image: {
    height: 150,
    width: '100%',
  },
  content: {
    padding: 12,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4a68aa',
  },
});

export default ServiceCard; 