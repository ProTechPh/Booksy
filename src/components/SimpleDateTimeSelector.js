import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

// Simple date formatting functions instead of using date-fns
const formatDay = (date) => {
  return String(date.getDate()).padStart(2, '0');
};

const formatWeekday = (date) => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return days[date.getDay()];
};

const formatDate = (date) => {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

const addDays = (date, days) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

const SimpleDateTimeSelector = ({ onSelect, darkMode }) => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [availableDates, setAvailableDates] = useState([]);
  const [availableTimes, setAvailableTimes] = useState([]);

  // Generate next 7 days
  useEffect(() => {
    const dates = [];
    const today = new Date();
    
    for (let i = 0; i < 7; i++) {
      const date = addDays(today, i);
      dates.push(date);
    }
    
    setAvailableDates(dates);
  }, []);

  // Generate available times (9am to 5pm, 1-hour slots)
  useEffect(() => {
    if (selectedDate) {
      const times = [];
      for (let hour = 9; hour <= 17; hour++) {
        times.push(`${hour}:00`);
      }
      setAvailableTimes(times);
    }
  }, [selectedDate]);

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setSelectedTime(null);
  };

  const handleTimeSelect = (time) => {
    setSelectedTime(time);
    if (selectedDate && time) {
      onSelect(selectedDate, time);
    }
  };

  const dynamicStyles = {
    container: {
      backgroundColor: darkMode ? '#1e1e1e' : '#f9f9f9',
      borderRadius: 12,
      padding: 16,
      marginVertical: 8,
    },
    dateItem: {
      backgroundColor: darkMode ? '#333' : '#fff',
      borderRadius: 8,
      padding: 12,
      marginRight: 12,
      alignItems: 'center',
      borderWidth: 2,
      borderColor: 'transparent',
      minWidth: 70,
    },
    selectedDateItem: {
      borderColor: '#4a68aa',
      backgroundColor: darkMode ? '#4a68aa30' : '#4a68aa10',
    },
    dateText: {
      color: darkMode ? '#e0e0e0' : '#333',
      fontSize: 16,
      fontWeight: '600',
    },
    dayText: {
      color: darkMode ? '#aaa' : '#666',
      fontSize: 12,
      marginTop: 4,
    },
    selectedDateText: {
      color: '#4a68aa',
      fontWeight: '700',
    },
    timeItem: {
      backgroundColor: darkMode ? '#333' : '#fff',
      borderRadius: 8,
      padding: 12,
      margin: 6,
      alignItems: 'center',
      borderWidth: 2,
      borderColor: 'transparent',
      minWidth: 80,
    },
    selectedTimeItem: {
      borderColor: '#4a68aa',
      backgroundColor: darkMode ? '#4a68aa30' : '#4a68aa10',
    },
    timeText: {
      color: darkMode ? '#e0e0e0' : '#333',
      fontSize: 14,
    },
    selectedTimeText: {
      color: '#4a68aa',
      fontWeight: '700',
    },
    sectionTitle: {
      color: darkMode ? '#ccc' : '#555',
      fontSize: 16,
      fontWeight: '600',
      marginBottom: 12,
      marginTop: 16,
    },
  };

  return (
    <View style={styles.container}>
      <Text style={dynamicStyles.sectionTitle}>Select Date</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.datesContainer}>
        {availableDates.map((date, index) => (
          <TouchableOpacity
            key={index}
            style={[
              dynamicStyles.dateItem,
              selectedDate && formatDate(selectedDate) === formatDate(date) 
                ? dynamicStyles.selectedDateItem 
                : null
            ]}
            onPress={() => handleDateSelect(date)}
          >
            <Text style={[
              dynamicStyles.dateText,
              selectedDate && formatDate(selectedDate) === formatDate(date)
                ? dynamicStyles.selectedDateText
                : null
            ]}>
              {formatDay(date)}
            </Text>
            <Text style={[
              dynamicStyles.dayText,
              selectedDate && formatDate(selectedDate) === formatDate(date)
                ? dynamicStyles.selectedDateText
                : null
            ]}>
              {formatWeekday(date)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {selectedDate && (
        <>
          <Text style={dynamicStyles.sectionTitle}>Select Time</Text>
          <View style={styles.timesContainer}>
            {availableTimes.map((time, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  dynamicStyles.timeItem,
                  selectedTime === time ? dynamicStyles.selectedTimeItem : null
                ]}
                onPress={() => handleTimeSelect(time)}
              >
                <Text style={[
                  dynamicStyles.timeText,
                  selectedTime === time ? dynamicStyles.selectedTimeText : null
                ]}>
                  {time}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  datesContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  timesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },
});

export default SimpleDateTimeSelector;
