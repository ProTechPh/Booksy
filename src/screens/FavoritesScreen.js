import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { commonStyles } from '../styles/commonStyles';
import { useAppContext } from '../services/AppContext';
import commonStylesDefault from '../styles/commonStyles';
import { servicesData } from '../services/servicesData';
import ServiceCard from '../components/ServiceCard';
import AppButton from '../components/AppButton';

const FavoritesScreen = ({ navigation }) => {
  const { favorites, toggleFavorite, darkMode } = useAppContext();

  // Get favorited services data
  const favoriteServices = servicesData.filter(service => 
    favorites.includes(service.id)
  );

  // Dynamic styles based on dark mode
  const dynamicStyles = {
    container: {
      backgroundColor: darkMode ? '#121212' : commonStyles.container.backgroundColor,
    },
    headerBackground: {
      backgroundColor: darkMode ? '#1e1e1e' : '#fff',
    },
    textColor: {
      color: darkMode ? '#e0e0e0' : '#2c3e50',
    },
    borderColor: {
      borderColor: darkMode ? '#333333' : '#e0e0e0',
    }
  };

  const navigateToServiceDetail = (service) => {
    navigation.navigate('ServiceDetail', { serviceId: service.id });
  };

  const handleRemoveFromFavorites = (serviceId) => {
    toggleFavorite(serviceId);
  };

  const renderItem = ({ item }) => (
    <View style={styles.serviceCardContainer}>
      <ServiceCard
        service={item}
        onPress={() => navigateToServiceDetail(item)}
      />
      <TouchableOpacity 
        style={styles.removeButton}
        onPress={() => handleRemoveFromFavorites(item.id)}
      >
        <Ionicons name="heart" size={22} color="#ff3b30" />
      </TouchableOpacity>
    </View>
  );

  // Render empty state if no favorites
  const renderEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="heart-outline" size={64} color="#e0e0e0" />
      <Text style={[styles.emptyText, dynamicStyles.textColor]}>No favorites yet</Text>
      <Text style={[styles.emptySubtext, dynamicStyles.textColor]}>
        Save services you like here for quick access later.
      </Text>
      <AppButton
        title="Browse Services"
        onPress={() => navigation.navigate('Home', { screen: 'ServiceList' })}
        style={styles.browseButton}
      />
    </View>
  );

  return (
    <View style={[commonStyles.container, dynamicStyles.container]}>
      <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />
      
      <View style={[styles.header, dynamicStyles.headerBackground, dynamicStyles.borderColor]}>
        <Text style={[styles.headerTitle, dynamicStyles.textColor]}>Favorites</Text>
      </View>
      
      <FlatList
        data={favoriteServices}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={renderEmptyComponent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    padding: 16,
    paddingTop: 50,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  listContainer: {
    flexGrow: 1,
    padding: 16,
    paddingTop: 8,
  },
  serviceCardContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  removeButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'white',
    borderRadius: 20,
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    marginTop: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 24,
  },
  browseButton: {
    backgroundColor: '#4e6cff',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    shadowColor: '#4e6cff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  exploreButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
});

export default FavoritesScreen; 