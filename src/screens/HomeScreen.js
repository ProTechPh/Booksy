import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  FlatList,
  Image,
  StatusBar,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { commonStyles } from '../styles/commonStyles';
import { getCategories, getServicesByCategory } from '../services/servicesData';
import { useAppContext } from '../services/AppContext';
import ServiceCard from '../components/ServiceCard';
import AppButton from '../components/AppButton';
import SearchBar from '../components/SearchBar';
import FavoriteButton from '../components/FavoriteButton';

const HomeScreen = ({ navigation }) => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [services, setServices] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredServices, setFilteredServices] = useState([]);
  const [scrollY] = useState(new Animated.Value(0));

  const { 
    user, 
    toggleFavorite, 
    isFavorite, 
    addToRecentSearches,
    getUnreadNotificationsCount,
    darkMode
  } = useAppContext();

  useEffect(() => {
    // Get all categories
    const allCategories = getCategories();
    setCategories(allCategories);
    
    // Get all services initially
    const allServices = getServicesByCategory(selectedCategory);
    setServices(allServices);
    setFilteredServices(allServices);
  }, [selectedCategory]);

  // Filter services when search query changes
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredServices(services);
    } else {
      const filtered = services.filter(service => 
        service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredServices(filtered);
    }
  }, [searchQuery, services]);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category === selectedCategory ? null : category);
  };

  const navigateToServiceDetail = (service) => {
    navigation.navigate('ServiceDetail', { serviceId: service.id });
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      addToRecentSearches(searchQuery);
    }
  };

  const renderCategoryItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.categoryItem,
        selectedCategory === item ? dynamicStyles.selectedCategoryItem : dynamicStyles.categoryItem,
      ]}
      onPress={() => handleCategorySelect(item)}
    >
      <Text 
        style={[
          styles.categoryText,
          selectedCategory === item ? styles.selectedCategoryText : dynamicStyles.categoryText
        ]}
      >
        {item}
      </Text>
    </TouchableOpacity>
  );

  // Calculate header opacity based on scroll position
  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });
  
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
    textLightColor: {
      color: darkMode ? '#9e9e9e' : '#7f8c8d',
    },
    highlightedText: {
      color: darkMode ? '#ffffff' : '#2c3e50',
    },
    accentText: {
      color: '#4e6cff',
    },
    borderColor: {
      borderColor: darkMode ? '#333333' : '#e0e0e0',
    },
    categoryItem: {
      backgroundColor: darkMode ? '#333333' : '#f2f2f7',
    },
    selectedCategoryItem: {
      backgroundColor: '#4e6cff',
    },
    categoryText: {
      color: darkMode ? '#ffffff' : '#2c3e50',
    }
  };

  return (
    <View style={[commonStyles.container, dynamicStyles.container]}>
      <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />
      
      {/* Animated header shadow */}
      <Animated.View 
        style={[
          styles.headerShadow,
          { opacity: headerOpacity },
          dynamicStyles.headerBackground
        ]}
      />
      
      {/* Header with logo and profile */}
      <View style={[styles.header, dynamicStyles.headerBackground]}>
        <Text style={[styles.logoText, dynamicStyles.textColor]}>Booksy</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity 
            style={styles.notificationButton}
            onPress={() => navigation.navigate('Notifications')}
          >
            <Ionicons name="notifications-outline" size={24} color={darkMode ? "#e0e0e0" : "#2c3e50"} />
            {getUnreadNotificationsCount() > 0 && (
              <View style={styles.notificationBadge}>
                <Text style={styles.notificationBadgeText}>
                  {getUnreadNotificationsCount()}
                </Text>
              </View>
            )}
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.profileButton}
            onPress={() => navigation.navigate('Profile')}
          >
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60' }} 
              style={styles.avatarPlaceholder} 
              resizeMode="cover"
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        onScroll={(event) => {
          // Extract the contentOffset from the event and set it to scrollY
          const offsetY = event.nativeEvent.contentOffset.y;
          scrollY.setValue(offsetY);
        }}
        scrollEventThrottle={16}
      >
        {/* Welcome section */}
        <View style={[styles.welcome, dynamicStyles.headerBackground, dynamicStyles.borderColor]}>
          <Text style={[commonStyles.title, dynamicStyles.highlightedText]}>Find and book your service</Text>
          <Text style={[commonStyles.text, dynamicStyles.textColor]}>
            Browse available services and book your appointment with ease.
          </Text>
        </View>

        {/* Search Bar */}
        <SearchBar 
          placeholder="Search services, categories..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmit={handleSearch}
          onClear={() => setSearchQuery('')}
          style={styles.searchBar}
        />

        {/* Category filter */}
        <View style={styles.categoriesContainer}>
          <Text style={[commonStyles.subtitle, dynamicStyles.highlightedText]}>Categories</Text>
          <FlatList
            data={categories}
            renderItem={renderCategoryItem}
            keyExtractor={(item) => item}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
          />
        </View>

        {/* Services list */}
        <View style={styles.servicesContainer}>
          <View style={commonStyles.spaceBetween}>
            <Text style={[commonStyles.subtitle, dynamicStyles.highlightedText]}>
              {selectedCategory ? selectedCategory : searchQuery ? 'Search Results' : 'All Services'}
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('ServiceList')}>
              <Text style={[styles.viewAllText, dynamicStyles.accentText]}>View All</Text>
            </TouchableOpacity>
          </View>

          {filteredServices.length === 0 ? (
            <View style={styles.noResultsContainer}>
              <Ionicons name="search-outline" size={48} color="#e0e0e0" />
              <Text style={styles.noResultsText}>No services found</Text>
              <Text style={styles.noResultsSubtext}>Try a different search or category</Text>
            </View>
          ) : (
            <>
              {filteredServices.slice(0, 4).map((service) => (
                <View key={service.id} style={styles.serviceCardWrapper}>
                  <ServiceCard
                    service={service}
                    onPress={() => navigateToServiceDetail(service)}
                  />
                  <FavoriteButton 
                    isFavorite={isFavorite(service.id)}
                    onPress={() => toggleFavorite(service.id)}
                    style={styles.favoriteButton}
                  />
                </View>
              ))}

              {filteredServices.length > 4 && (
                <AppButton
                  title="View More Services"
                  onPress={() => navigation.navigate('ServiceList')}
                  style={styles.viewMoreButton}
                />
              )}
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  headerShadow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: '#fff',
    zIndex: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingTop: 50,
    backgroundColor: '#fff',
    zIndex: 2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  notificationButton: {
    marginRight: 16,
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#ff3b30',
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#fff',
  },
  notificationBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  profileButton: {
    position: 'relative',
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#4e6cff',
    backgroundColor: '#4e6cff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcome: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  searchBar: {
    marginTop: 8,
  },
  categoriesContainer: {
    padding: 16,
  },
  categoriesList: {
    paddingVertical: 12,
  },
  categoryItem: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#f2f2f7',
    borderRadius: 20,
    marginRight: 10,
  },
  selectedCategory: {
    backgroundColor: '#4e6cff',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#2c3e50',
  },
  selectedCategoryText: {
    color: '#fff',
  },
  servicesContainer: {
    padding: 16,
  },
  viewAllText: {
    color: '#4e6cff',
    fontWeight: '600',
  },
  serviceCardWrapper: {
    position: 'relative',
    marginBottom: 16,
  },
  favoriteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 10,
  },
  viewMoreButton: {
    marginVertical: 16,
  },
  noResultsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 30,
  },
  noResultsText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
    color: '#2c3e50',
  },
  noResultsSubtext: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 8,
  },
});

export default HomeScreen; 