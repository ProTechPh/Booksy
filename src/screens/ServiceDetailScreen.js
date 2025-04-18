import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';
import { commonStyles } from '../styles/commonStyles';
import { getServiceById } from '../services/servicesData';
import { useAppContext } from '../services/AppContext';
import AppButton from '../components/AppButton';
import Icon from 'react-native-vector-icons/Ionicons';
import SimpleDateTimeSelector from '../components/SimpleDateTimeSelector';

const ServiceDetailScreen = ({ route, navigation }) => {
  const { serviceId } = route.params;
  const [service, setService] = useState(null);
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const { darkMode } = useAppContext();

  // Dynamic styles based on dark mode
  const dynamicStyles = {
    container: {
      backgroundColor: darkMode ? '#121212' : commonStyles.container.backgroundColor,
    },
    content: {
      backgroundColor: darkMode ? '#1e1e1e' : '#fff',
      borderRadius: 12,
      padding: 20,
      marginTop: -20,
      marginHorizontal: 16,
      marginBottom: 16,
      ...Platform.select({
        ios: {
          shadowColor: darkMode ? '#000' : '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
        },
        android: {
          elevation: 4,
        },
      }),
    },
    titleText: {
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 16,
      color: darkMode ? '#ffffff' : '#2c3e50',
    },
    subtitle: {
      fontSize: 18,
      fontWeight: '600',
      marginBottom: 12,
      color: darkMode ? '#ffffff' : '#2c3e50',
    },
    text: {
      color: darkMode ? '#e0e0e0' : '#2c3e50',
    },
    textLight: {
      color: darkMode ? '#9e9e9e' : '#7f8c8d',
    },
    borderColor: {
      borderColor: darkMode ? '#333333' : '#e0e0e0',
    },
    providerCard: {
      backgroundColor: darkMode ? '#2c2c2c' : '#fff',
      borderRadius: 12,
      padding: 16,
      marginRight: 12,
      width: 130,
      alignItems: 'center',
      ...Platform.select({
        ios: {
          shadowColor: darkMode ? '#000' : '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
        },
        android: {
          elevation: 2,
        },
      }),
    },
    selectedProviderCard: {
      borderColor: darkMode ? '#3498db' : '#3498db',
      borderWidth: 2,
    },
    unavailableProviderCard: {
      opacity: 0.6,
    },
    providerImage: {
      width: 60,
      height: 60,
      borderRadius: 30,
      marginBottom: 8,
    },
    providerName: {
      textAlign: 'center',
      fontWeight: '600',
      marginBottom: 4,
      color: darkMode ? '#e0e0e0' : '#2c3e50',
    },
    selectedProviderText: {
      color: darkMode ? '#3498db' : '#3498db',
    },
    unavailableProviderText: {
      color: darkMode ? '#666' : '#999',
    },
    ratingContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    ratingText: {
      color: darkMode ? '#f1c40f' : '#f1c40f',
      fontWeight: '600',
    },
    unavailableText: {
      color: darkMode ? '#ff6b6b' : '#e74c3c',
      fontSize: 12,
      marginTop: 4,
    },
    footer: {
      backgroundColor: darkMode ? '#1e1e1e' : '#fff',
      borderTopColor: darkMode ? '#333333' : '#e0e0e0',
      borderTopWidth: 1,
      paddingHorizontal: 16,
      paddingVertical: 12,
    },
    footerContent: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    totalPrice: {
      fontSize: 20,
      fontWeight: 'bold',
      color: darkMode ? '#ffffff' : '#2c3e50',
    },
    bookButton: {
      width: 150,
    }
  };

  // Function to return different images for different providers
  const getProviderImage = (providerId) => {
    const providerImages = {
      1: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60', // John Smith
      2: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60', // Maria Garcia
      3: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60', // David Kim
      4: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60', // Sarah Johnson
      5: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60', // Michael Brown
      6: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60', // Lisa Wang
      7: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60', // Jennifer Lopez
      8: 'https://images.unsplash.com/photo-1546961329-78bef0414d7c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60', // Emma Wilson
      9: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60', // Robert Chen
      10: 'https://images.unsplash.com/photo-1545167622-3a6ac756afa4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60', // Dr. James Wilson
      11: 'https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60', // Dr. Sophia Martinez
    };
    
    return providerImages[providerId] || 'https://images.unsplash.com/photo-1569913486515-b74bf7751574?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'; // Default image
  };

  useEffect(() => {
    const fetchService = () => {
      const foundService = getServiceById(serviceId);
      setService(foundService);
      
      // Set the first available provider as default
      if (foundService && foundService.providers) {
        const availableProvider = foundService.providers.find(p => p.available);
        if (availableProvider) {
          setSelectedProvider(availableProvider);
        }
      }
    };

    fetchService();
  }, [serviceId]);

  const handleProviderSelect = (provider) => {
    if (provider.available) {
      setSelectedProvider(provider);
    }
  };

  const handleBooking = () => {
    if (service && selectedProvider) {
      navigation.navigate('Booking', {
        serviceId: service.id,
        providerId: selectedProvider.id
      });
    }
  };

  if (!service) {
    return (
      <View style={commonStyles.centerContent}>
        <Text>Loading service details...</Text>
      </View>
    );
  }

  return (
    <View style={[commonStyles.container, dynamicStyles.container]}>
      <StatusBar barStyle={darkMode ? 'light-content' : 'dark-content'} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <Image
          source={{ uri: service.image }}
          style={styles.image}
          resizeMode="cover"
        />

        <View style={[styles.content, dynamicStyles.content]}>
          <Text style={dynamicStyles.titleText}>{service.name}</Text>
          
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Text style={dynamicStyles.textLight}>Category</Text>
              <Text style={dynamicStyles.text}>{service.category}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={dynamicStyles.textLight}>Duration</Text>
              <Text style={dynamicStyles.text}>{service.duration} min</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={[dynamicStyles.text, styles.price]}>${service.price}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={dynamicStyles.subtitle}>Description</Text>
            <Text style={dynamicStyles.text}>{service.description}</Text>
          </View>

          <View style={styles.section}>
            <Text style={dynamicStyles.subtitle}>Select Provider</Text>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              style={styles.providersScroll}
            >
              {service.providers.map((provider, index) => (
                <TouchableOpacity
                  key={provider.id}
                  onPress={() => setSelectedProvider(provider.available ? provider : null)}
                  disabled={!provider.available}
                  style={[
                    dynamicStyles.providerCard,
                    selectedProvider?.id === provider.id && dynamicStyles.selectedProviderCard,
                    !provider.available && dynamicStyles.unavailableProviderCard
                  ]}
                >
                  <Image source={{ uri: getProviderImage(provider.id) }} style={dynamicStyles.providerImage} />
                  <Text 
                    style={[
                      dynamicStyles.providerName,
                      selectedProvider?.id === provider.id && dynamicStyles.selectedProviderText,
                      !provider.available && dynamicStyles.unavailableProviderText
                    ]}
                  >
                    {provider.name}
                  </Text>
                  
                  {provider.available ? (
                    <View style={dynamicStyles.ratingContainer}>
                      <Icon name="star" size={12} color="#f1c40f" />
                      <Text style={dynamicStyles.ratingText}> {provider.rating}</Text>
                    </View>
                  ) : (
                    <Text style={dynamicStyles.unavailableText}>Unavailable</Text>
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View style={styles.section}>
            <Text style={dynamicStyles.subtitle}>Select Date & Time</Text>
            <SimpleDateTimeSelector
              onSelect={(date, time) => {
                setSelectedDate(date);
                setSelectedTime(time);
              }}
              darkMode={darkMode}
            />
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, dynamicStyles.footer]}>
        <View style={dynamicStyles.footerContent}>
          <Text style={dynamicStyles.totalPrice}>${service.price}</Text>
          <AppButton
            title="Book Now"
            onPress={handleBooking}
            disabled={!selectedProvider || !selectedDate || !selectedTime}
            style={dynamicStyles.bookButton}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: 250,
  },
  content: {
    padding: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    paddingBottom: 16,
  },
  infoItem: {
    flex: 1,
  },
  price: {
    fontWeight: 'bold',
    color: '#4a68aa',
  },
  section: {
    marginVertical: 16,
  },
  providersScroll: {
    padding: 16,
  },
  footer: {
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    padding: 16,
  },
  footerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4a68aa',
  },
  bookButton: {
    minWidth: 150,
  },
});

export default ServiceDetailScreen; 