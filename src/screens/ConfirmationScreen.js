import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import { commonStyles } from '../styles/commonStyles';
import AppButton from '../components/AppButton';

const ConfirmationScreen = ({ route, navigation }) => {
  const { booking } = route.params;

  const formatDate = (dateString) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const navigateToHome = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    });
  };

  return (
    <View style={commonStyles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.successContainer}>
          <Image
            source={{ uri: 'https://via.placeholder.com/150/4a68aa/ffffff?text=✓' }}
            style={styles.successIcon}
          />
          <Text style={styles.successTitle}>Booking Confirmed!</Text>
          <Text style={commonStyles.text}>
            Your appointment has been successfully booked. You will receive a confirmation email shortly.
          </Text>
        </View>

        <View style={commonStyles.card}>
          <Text style={commonStyles.subtitle}>Booking Details</Text>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Service:</Text>
            <Text style={styles.detailValue}>{booking.service.name}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Provider:</Text>
            <Text style={styles.detailValue}>{booking.provider.name}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Date:</Text>
            <Text style={styles.detailValue}>{formatDate(booking.date)}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Time:</Text>
            <Text style={styles.detailValue}>{booking.time}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Duration:</Text>
            <Text style={styles.detailValue}>{booking.service.duration} minutes</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Price:</Text>
            <Text style={[styles.detailValue, styles.price]}>${booking.service.price}</Text>
          </View>
        </View>

        <View style={commonStyles.card}>
          <Text style={commonStyles.subtitle}>Your Information</Text>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Name:</Text>
            <Text style={styles.detailValue}>{booking.name}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Email:</Text>
            <Text style={styles.detailValue}>{booking.email}</Text>
          </View>
          
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Phone:</Text>
            <Text style={styles.detailValue}>{booking.phone}</Text>
          </View>
          
          {booking.notes && (
            <View style={styles.notes}>
              <Text style={styles.detailLabel}>Notes:</Text>
              <Text style={styles.detailValue}>{booking.notes}</Text>
            </View>
          )}
        </View>

        <View style={styles.reminderContainer}>
          <Text style={styles.reminderTitle}>What's Next?</Text>
          <Text style={commonStyles.text}>
            You'll receive a confirmation email with all the details. Please arrive 10 minutes before your appointment.
          </Text>
          <Text style={[commonStyles.text, styles.cancelInfo]}>
            If you need to cancel or reschedule, please contact us at least 24 hours in advance.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <AppButton
          title="Return to Home"
          onPress={navigateToHome}
        />
        <AppButton
          title="Browse More Services"
          onPress={() => navigation.navigate('Home', { screen: 'ServiceList' })}
          style={styles.secondaryButton}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  successContainer: {
    backgroundColor: '#fff',
    padding: 24,
    marginBottom: 16,
    alignItems: 'center',
  },
  successIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4a68aa',
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  detailLabel: {
    fontWeight: '600',
    color: '#757575',
  },
  detailValue: {
    maxWidth: '60%',
    textAlign: 'right',
  },
  price: {
    fontWeight: 'bold',
    color: '#4a68aa',
  },
  notes: {
    marginTop: 12,
  },
  reminderContainer: {
    backgroundColor: '#fff',
    padding: 16,
    marginTop: 16,
    marginBottom: 100,
  },
  reminderTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  cancelInfo: {
    marginTop: 8,
    fontStyle: 'italic',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    padding: 16,
  },
  secondaryButton: {
    marginTop: 8,
  },
});

export default ConfirmationScreen; 