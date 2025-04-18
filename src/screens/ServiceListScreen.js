import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar
} from 'react-native';
import { commonStyles } from '../styles/commonStyles';
import { getCategories, getServicesByCategory } from '../services/servicesData';
import ServiceCard from '../components/ServiceCard';
import { useAppContext } from '../services/AppContext';

const ServiceListScreen = ({ navigation }) => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [services, setServices] = useState([]);
  const { darkMode } = useAppContext();

  // Dynamic styles based on dark mode
  const dynamicStyles = {
    container: {
      backgroundColor: darkMode ? '#121212' : commonStyles.container.backgroundColor,
    },
    header: {
      backgroundColor: darkMode ? '#1e1e1e' : '#fff',
      borderBottomColor: darkMode ? '#333333' : '#e0e0e0',
    },
    title: {
      color: darkMode ? '#ffffff' : '#2c3e50',
    },
    text: {
      color: darkMode ? '#e0e0e0' : '#2c3e50',
    },
    lightText: {
      color: darkMode ? '#9e9e9e' : '#7f8c8d',
    },
    categoryItem: {
      backgroundColor: darkMode ? '#333333' : '#e0e0e0',
    },
    selectedCategory: {
      backgroundColor: '#4a68aa',
    },
    categoryText: {
      color: darkMode ? '#e0e0e0' : '#2c3e50',
    },
    selectedCategoryText: {
      color: '#ffffff',
    },
    countText: {
      color: darkMode ? '#9e9e9e' : '#757575',
    }
  };

  useEffect(() => {
    // Get all categories
    const allCategories = getCategories();
    setCategories(allCategories);
    
    // Get all services initially
    const allServices = getServicesByCategory(selectedCategory);
    setServices(allServices);
  }, [selectedCategory]);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category === selectedCategory ? null : category);
  };

  const navigateToServiceDetail = (service) => {
    navigation.navigate('ServiceDetail', { serviceId: service.id });
  };

  const renderCategoryItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.categoryItem,
        dynamicStyles.categoryItem,
        selectedCategory === item && dynamicStyles.selectedCategory
      ]}
      onPress={() => handleCategorySelect(item)}
    >
      <Text 
        style={[
          styles.categoryText,
          dynamicStyles.categoryText,
          selectedCategory === item && dynamicStyles.selectedCategoryText
        ]}
      >
        {item}
      </Text>
    </TouchableOpacity>
  );

  const renderServiceItem = ({ item }) => (
    <ServiceCard
      service={item}
      onPress={() => navigateToServiceDetail(item)}
    />
  );

  return (
    <View style={[commonStyles.container, dynamicStyles.container]}>
      <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />
      <View style={[styles.categoriesContainer, dynamicStyles.header]}>
        <Text style={[commonStyles.subtitle, dynamicStyles.title]}>Filter by Category</Text>
        <FlatList
          data={categories}
          renderItem={renderCategoryItem}
          keyExtractor={(item) => item}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
        />
      </View>

      <View style={styles.listContainer}>
        <Text style={[commonStyles.subtitle, styles.listTitle, dynamicStyles.title]}>
          {selectedCategory ? `${selectedCategory} Services` : 'All Services'}
          <Text style={[styles.countText, dynamicStyles.countText]}> ({services.length})</Text>
        </Text>
        
        <FlatList
          data={services}
          renderItem={renderServiceItem}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.servicesList}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  categoriesContainer: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  categoriesList: {
    paddingVertical: 12,
  },
  categoryItem: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#e0e0e0',
    borderRadius: 20,
    marginRight: 10,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
  },
  listContainer: {
    flex: 1,
    padding: 16,
  },
  listTitle: {
    marginBottom: 12,
  },
  countText: {
    fontWeight: 'normal',
  },
  servicesList: {
    paddingBottom: 20,
  },
});

export default ServiceListScreen; 