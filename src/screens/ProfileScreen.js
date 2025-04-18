import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { commonStyles } from '../styles/commonStyles';
import { useAppContext } from '../services/AppContext';
import AppButton from '../components/AppButton';
import DarkModeToggle from '../components/DarkModeToggle';

const ProfileScreen = ({ navigation }) => {
  const { 
    user, 
    darkMode, 
    toggleDarkMode, 
    settings,
    updateSettings
  } = useAppContext();

  // Mock booking history - in a real app, this would come from an API
  const bookings = [
    {
      id: 1,
      serviceName: 'Haircut & Styling',
      providerName: 'Maria Garcia',
      date: '2023-12-15',
      time: '10:00 AM',
      status: 'completed',
    },
    {
      id: 2,
      serviceName: 'Full Body Massage',
      providerName: 'Sarah Johnson',
      date: '2024-01-20',
      time: '2:30 PM',
      status: 'completed',
    },
    {
      id: 3,
      serviceName: 'Facial Treatment',
      providerName: 'Emma Wilson',
      date: '2024-03-05',
      time: '11:00 AM',
      status: 'upcoming',
    },
  ];

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Dynamic styles based on dark mode
  const dynamicStyles = {
    container: {
      backgroundColor: darkMode ? '#121212' : commonStyles.container.backgroundColor,
    },
    headerBackground: {
      backgroundColor: darkMode ? '#1e1e1e' : '#fff',
    },
    sectionBackground: {
      backgroundColor: darkMode ? '#1e1e1e' : '#fff',
    },
    textColor: {
      color: darkMode ? '#e0e0e0' : '#2c3e50',
    },
    textLightColor: {
      color: darkMode ? '#9e9e9e' : '#7f8c8d',
    },
    borderColor: {
      borderColor: darkMode ? '#333333' : '#e0e0e0',
    }
  };

  return (
    <View style={[commonStyles.container, dynamicStyles.container]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={[styles.profileHeader, dynamicStyles.headerBackground, dynamicStyles.borderColor]}>
          <Image 
            source={{ uri: user.profilePicture }} 
            style={styles.profilePicture} 
          />
          <Text style={[styles.userName, dynamicStyles.textColor]}>{user.name}</Text>
          <Text style={[commonStyles.text, dynamicStyles.textColor]}>{user.email}</Text>
          <Text style={[commonStyles.textLight, dynamicStyles.textLightColor]}>{user.phone}</Text>
          
          <TouchableOpacity style={styles.editProfileButton}>
            <Text style={styles.editProfileText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Upcoming Appointments */}
        <View style={[styles.section, dynamicStyles.sectionBackground]}>
          <Text style={[commonStyles.subtitle, dynamicStyles.textColor]}>Upcoming Appointments</Text>
          
          {bookings.filter(booking => booking.status === 'upcoming').length > 0 ? (
            bookings
              .filter(booking => booking.status === 'upcoming')
              .map(booking => (
                <View key={booking.id} style={[styles.bookingCard, dynamicStyles.borderColor]}>
                  <View style={styles.bookingHeader}>
                    <Text style={[styles.bookingService, dynamicStyles.textColor]}>{booking.serviceName}</Text>
                    <View style={styles.statusBadge}>
                      <Text style={styles.statusText}>Upcoming</Text>
                    </View>
                  </View>
                  
                  <View style={styles.bookingDetails}>
                    <Text style={[commonStyles.text, dynamicStyles.textColor]}>{booking.providerName}</Text>
                    <Text style={[commonStyles.textLight, dynamicStyles.textLightColor]}>
                      {formatDate(booking.date)} at {booking.time}
                    </Text>
                  </View>
                  
                  <View style={styles.bookingActions}>
                    <TouchableOpacity style={styles.rescheduleButton}>
                      <Text style={styles.rescheduleText}>Reschedule</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.cancelButton}>
                      <Text style={styles.cancelText}>Cancel</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={[commonStyles.text, dynamicStyles.textColor]}>You have no upcoming appointments.</Text>
              <AppButton
                title="Book a Service"
                onPress={() => navigation.navigate('Home', { screen: 'ServiceList' })}
                style={styles.bookButton}
              />
            </View>
          )}
        </View>

        {/* Booking History */}
        <View style={[styles.section, dynamicStyles.sectionBackground]}>
          <Text style={[commonStyles.subtitle, dynamicStyles.textColor]}>Booking History</Text>
          
          {bookings.filter(booking => booking.status === 'completed').length > 0 ? (
            bookings
              .filter(booking => booking.status === 'completed')
              .map(booking => (
                <View key={booking.id} style={[styles.bookingCard, dynamicStyles.borderColor]}>
                  <View style={styles.bookingHeader}>
                    <Text style={[styles.bookingService, dynamicStyles.textColor]}>{booking.serviceName}</Text>
                    <View style={[styles.statusBadge, styles.completedBadge]}>
                      <Text style={styles.completedText}>Completed</Text>
                    </View>
                  </View>
                  
                  <View style={styles.bookingDetails}>
                    <Text style={[commonStyles.text, dynamicStyles.textColor]}>{booking.providerName}</Text>
                    <Text style={[commonStyles.textLight, dynamicStyles.textLightColor]}>
                      {formatDate(booking.date)} at {booking.time}
                    </Text>
                  </View>
                  
                  <View style={styles.bookingActions}>
                    <TouchableOpacity style={styles.rebookButton}>
                      <Text style={styles.rebookText}>Book Again</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={[commonStyles.text, dynamicStyles.textColor]}>You have no booking history.</Text>
            </View>
          )}
        </View>

        {/* Settings */}
        <View style={[styles.section, dynamicStyles.sectionBackground]}>
          <Text style={[commonStyles.subtitle, dynamicStyles.textColor]}>Settings</Text>
          
          <View style={[styles.settingItem, dynamicStyles.borderColor]}>
            <Text style={[commonStyles.text, dynamicStyles.textColor]}>Push Notifications</Text>
            <Switch
              value={settings.notificationsEnabled}
              onValueChange={() => updateSettings({...settings, notificationsEnabled: !settings.notificationsEnabled})}
              trackColor={{ false: '#e0e0e0', true: '#4a68aa' }}
              thumbColor={settings.notificationsEnabled ? '#fff' : '#f5f5f5'}
            />
          </View>
          
          <View style={[styles.settingItem, dynamicStyles.borderColor]}>
            <Text style={[commonStyles.text, dynamicStyles.textColor]}>Email Updates</Text>
            <Switch
              value={settings.emailUpdatesEnabled}
              onValueChange={() => updateSettings({...settings, emailUpdatesEnabled: !settings.emailUpdatesEnabled})}
              trackColor={{ false: '#e0e0e0', true: '#4a68aa' }}
              thumbColor={settings.emailUpdatesEnabled ? '#fff' : '#f5f5f5'}
            />
          </View>
          
          <View style={[styles.settingItem, dynamicStyles.borderColor]}>
            <Text style={[commonStyles.text, dynamicStyles.textColor]}>Dark Mode</Text>
            <DarkModeToggle />
          </View>
        </View>

        {/* App Info */}
        <View style={[styles.section, dynamicStyles.sectionBackground]}>
          <Text style={[commonStyles.subtitle, dynamicStyles.textColor]}>About</Text>
          
          <TouchableOpacity 
            style={[styles.infoItem, dynamicStyles.borderColor]} 
            onPress={() => navigation.navigate('TermsOfService')}
          >
            <Text style={[commonStyles.text, dynamicStyles.textColor]}>Terms of Service</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.infoItem, dynamicStyles.borderColor]} 
            onPress={() => navigation.navigate('PrivacyPolicy')}
          >
            <Text style={[commonStyles.text, dynamicStyles.textColor]}>Privacy Policy</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.infoItem, dynamicStyles.borderColor]} 
            onPress={() => navigation.navigate('ContactSupport')}
          >
            <Text style={[commonStyles.text, dynamicStyles.textColor]}>Contact Support</Text>
          </TouchableOpacity>
          
          <Text style={styles.versionText}>Version 1.0.0</Text>
        </View>

        {/* Logout Button */}
        <View style={styles.logoutContainer}>
          <AppButton
            title="Logout"
            onPress={() => {/* Implement logout functionality */}}
            style={styles.logoutButton}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  profileHeader: {
    backgroundColor: '#fff',
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    paddingTop: 50,
  },
  profilePicture: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  editProfileButton: {
    marginTop: 16,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#4a68aa',
    borderRadius: 20,
  },
  editProfileText: {
    color: '#4a68aa',
    fontWeight: '500',
  },
  section: {
    backgroundColor: '#fff',
    padding: 16,
    marginTop: 16,
  },
  bookingCard: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    padding: 16,
    marginTop: 12,
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  bookingService: {
    fontSize: 16,
    fontWeight: '600',
  },
  statusBadge: {
    backgroundColor: '#4a68aa',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  completedBadge: {
    backgroundColor: '#4caf50',
  },
  completedText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  bookingDetails: {
    marginBottom: 12,
  },
  bookingActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  rescheduleButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#ff9800',
    borderRadius: 4,
    marginRight: 8,
  },
  rescheduleText: {
    color: '#ff9800',
    fontWeight: '500',
  },
  cancelButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#f44336',
    borderRadius: 4,
  },
  cancelText: {
    color: '#f44336',
    fontWeight: '500',
  },
  rebookButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#4a68aa',
    borderRadius: 4,
  },
  rebookText: {
    color: '#fff',
    fontWeight: '500',
  },
  emptyState: {
    padding: 20,
    alignItems: 'center',
  },
  bookButton: {
    marginTop: 12,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  versionText: {
    marginTop: 12,
    color: '#9e9e9e',
    fontSize: 12,
    textAlign: 'center',
  },
  logoutContainer: {
    padding: 16,
    marginTop: 8,
    marginBottom: 32,
  },
  logoutButton: {
    backgroundColor: '#f44336',
  },
});

export default ProfileScreen; 