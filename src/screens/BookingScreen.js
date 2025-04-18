import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { Calendar } from 'react-native-calendars';
import DateTimePicker from '@react-native-community/datetimepicker';
import { commonStyles } from '../styles/commonStyles';
import { getServiceById } from '../services/servicesData';
import AppButton from '../components/AppButton';

const BookingScreen = ({ route, navigation }) => {
  const { serviceId, providerId } = route.params;
  const [service, setService] = useState(null);
  const [provider, setProvider] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [markedDates, setMarkedDates] = useState({});
  const [timeSlots, setTimeSlots] = useState([]);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  // For date picker on Android
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const fetchServiceAndProvider = () => {
      const foundService = getServiceById(serviceId);
      if (foundService) {
        setService(foundService);
        const foundProvider = foundService.providers.find(p => p.id === providerId);
        if (foundProvider) {
          setProvider(foundProvider);
        }
      }
    };

    fetchServiceAndProvider();
  }, [serviceId, providerId]);

  useEffect(() => {
    // Generate some time slots for the selected date
    if (selectedDate) {
      // In a real app, this would come from an API based on provider availability
      const slots = [];
      const startHour = 9; // 9 AM
      const endHour = 17; // 5 PM
      
      for (let hour = startHour; hour < endHour; hour++) {
        // Add slots at the beginning of each hour and half-hour
        slots.push({
          id: `${hour}:00`,
          time: `${hour}:00 ${hour < 12 ? 'AM' : 'PM'}`,
          available: Math.random() > 0.3, // Randomly make some slots unavailable
        });
        
        slots.push({
          id: `${hour}:30`,
          time: `${hour}:30 ${hour < 12 ? 'AM' : 'PM'}`,
          available: Math.random() > 0.3, // Randomly make some slots unavailable
        });
      }
      
      setTimeSlots(slots);
      setSelectedTimeSlot(null); // Reset selected time slot when date changes
    }
  }, [selectedDate]);

  const handleDateSelect = (day) => {
    const selected = day.dateString;
    
    // Clear previous selection
    const updatedMarkedDates = {};
    
    // Mark the selected date
    updatedMarkedDates[selected] = {
      selected: true,
      selectedColor: '#4a68aa',
    };
    
    setSelectedDate(selected);
    setMarkedDates(updatedMarkedDates);
  };

  const handleTimeChange = (event, selectedTime) => {
    setShowTimePicker(false);
    if (selectedTime) {
      setTime(selectedTime);
      
      // Format the time for display
      const hours = selectedTime.getHours();
      const minutes = selectedTime.getMinutes();
      const formattedTime = `${hours}:${minutes < 10 ? '0' + minutes : minutes} ${hours < 12 ? 'AM' : 'PM'}`;
      
      // Find or create a time slot
      const slot = {
        id: `custom-${hours}-${minutes}`,
        time: formattedTime,
        available: true,
      };
      
      setSelectedTimeSlot(slot);
    }
  };

  const handleTimeSelect = (slot) => {
    if (slot.available) {
      setSelectedTimeSlot(slot);
    }
  };

  const handleBooking = () => {
    // In a real app, this would send the booking information to an API
    // For now, we'll just navigate to the confirmation screen with the booking details
    
    if (!selectedDate || !selectedTimeSlot || !name || !email || !phone) {
      // Simple validation
      alert('Please fill in all required fields');
      return;
    }
    
    navigation.navigate('Confirmation', {
      booking: {
        service,
        provider,
        date: selectedDate,
        time: selectedTimeSlot.time,
        name,
        email,
        phone,
        notes,
      }
    });
  };

  if (!service || !provider) {
    return (
      <View style={commonStyles.centerContent}>
        <Text>Loading booking details...</Text>
      </View>
    );
  }

  return (
    <View style={commonStyles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={commonStyles.subtitle}>Selected Service</Text>
          <View style={styles.serviceInfo}>
            <Text style={commonStyles.text}>{service.name}</Text>
            <Text style={styles.price}>${service.price}</Text>
          </View>
          <Text style={commonStyles.text}>With {provider.name}</Text>
          <Text style={commonStyles.textLight}>{service.duration} minutes</Text>
        </View>

        <View style={styles.section}>
          <Text style={commonStyles.subtitle}>Select Date</Text>
          <Calendar
            minDate={new Date().toISOString().split('T')[0]}
            onDayPress={handleDateSelect}
            markedDates={markedDates}
            theme={{
              todayTextColor: '#4a68aa',
              selectedDayBackgroundColor: '#4a68aa',
              selectedDayTextColor: '#ffffff',
              arrowColor: '#4a68aa',
              monthTextColor: '#000000',
              textMonthFontWeight: 'bold',
              textDayFontSize: 14,
              textMonthFontSize: 16,
            }}
          />
        </View>

        {selectedDate && (
          <View style={styles.section}>
            <Text style={commonStyles.subtitle}>Select Time</Text>
            
            {Platform.OS === 'ios' && (
              <DateTimePicker
                value={time}
                mode="time"
                display="spinner"
                onChange={handleTimeChange}
              />
            )}
            
            {Platform.OS === 'android' && (
              <View>
                <TouchableOpacity
                  style={styles.androidTimeButton}
                  onPress={() => setShowTimePicker(true)}
                >
                  <Text>{selectedTimeSlot ? selectedTimeSlot.time : 'Select Time'}</Text>
                </TouchableOpacity>
                
                {showTimePicker && (
                  <DateTimePicker
                    value={time}
                    mode="time"
                    is24Hour={false}
                    display="default"
                    onChange={handleTimeChange}
                  />
                )}
              </View>
            )}
            
            <View style={styles.timeSlotsContainer}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {timeSlots.map((slot) => (
                  <TouchableOpacity
                    key={slot.id}
                    style={[
                      styles.timeSlot,
                      selectedTimeSlot?.id === slot.id && styles.selectedTimeSlot,
                      !slot.available && styles.unavailableTimeSlot,
                    ]}
                    onPress={() => handleTimeSelect(slot)}
                    disabled={!slot.available}
                  >
                    <Text
                      style={[
                        styles.timeSlotText,
                        selectedTimeSlot?.id === slot.id && styles.selectedTimeSlotText,
                        !slot.available && styles.unavailableTimeSlotText,
                      ]}
                    >
                      {slot.time}
                    </Text>
                    {!slot.available && (
                      <Text style={styles.unavailableText}>Unavailable</Text>
                    )}
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>
        )}

        <View style={styles.section}>
          <Text style={commonStyles.subtitle}>Your Information</Text>
          
          <TextInput
            style={commonStyles.input}
            placeholder="Full Name"
            value={name}
            onChangeText={setName}
          />
          
          <TextInput
            style={commonStyles.input}
            placeholder="Email"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          
          <TextInput
            style={commonStyles.input}
            placeholder="Phone Number"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
          
          <TextInput
            style={[commonStyles.input, styles.notesInput]}
            placeholder="Special Requests or Notes"
            multiline
            numberOfLines={3}
            value={notes}
            onChangeText={setNotes}
          />
        </View>
      </ScrollView>
      
      <View style={styles.footer}>
        <View style={styles.footerContent}>
          <View>
            <Text style={commonStyles.textLight}>Total</Text>
            <Text style={styles.totalPrice}>${service.price}</Text>
          </View>
          <AppButton
            title="Confirm Booking"
            onPress={handleBooking}
            disabled={!selectedDate || !selectedTimeSlot || !name || !email || !phone}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 8,
  },
  serviceInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4a68aa',
  },
  androidTimeButton: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    padding: 12,
    borderRadius: 8,
    marginVertical: 8,
  },
  timeSlotsContainer: {
    marginTop: 16,
  },
  timeSlot: {
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 8,
    marginRight: 8,
    minWidth: 100,
    alignItems: 'center',
  },
  selectedTimeSlot: {
    backgroundColor: '#4a68aa',
  },
  unavailableTimeSlot: {
    opacity: 0.5,
  },
  timeSlotText: {
    fontWeight: '500',
  },
  selectedTimeSlotText: {
    color: '#fff',
  },
  unavailableTimeSlotText: {
    color: '#9e9e9e',
  },
  unavailableText: {
    color: '#f44336',
    fontSize: 10,
    marginTop: 2,
  },
  notesInput: {
    height: 80,
    textAlignVertical: 'top',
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
});

export default BookingScreen; 