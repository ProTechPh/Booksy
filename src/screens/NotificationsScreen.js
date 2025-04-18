import React, { useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { commonStyles } from '../styles/commonStyles';
import { useAppContext } from '../services/AppContext';

const NotificationsScreen = ({ navigation }) => {
  const { 
    notifications, 
    markNotificationAsRead, 
    markAllNotificationsAsRead,
    darkMode
  } = useAppContext();

  // Dynamic styles based on dark mode
  const dynamicStyles = {
    container: {
      backgroundColor: darkMode ? '#121212' : commonStyles.container.backgroundColor,
    },
    headerBackground: {
      backgroundColor: darkMode ? '#1e1e1e' : '#fff',
    },
    itemBackground: {
      backgroundColor: darkMode ? '#1e1e1e' : '#fff',
    },
    unreadBackground: {
      backgroundColor: darkMode ? '#2c2c2c' : '#f8f9ff',
    },
    textColor: {
      color: darkMode ? '#e0e0e0' : '#2c3e50',
    },
    textLightColor: {
      color: darkMode ? '#9e9e9e' : '#7f8c8d',
    },
    borderColor: {
      borderColor: darkMode ? '#333333' : '#e0e0e0',
    },
    borderLightColor: {
      borderColor: darkMode ? '#333333' : '#f0f0f0',
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 60) {
      return `${diffMins} min${diffMins !== 1 ? 's' : ''} ago`;
    } else if (diffHours < 24) {
      return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
    } else if (diffDays < 7) {
      return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={[
        styles.notificationItem, 
        !item.read ? dynamicStyles.unreadBackground : dynamicStyles.itemBackground,
        dynamicStyles.borderLightColor
      ]}
      onPress={() => markNotificationAsRead(item.id)}
    >
      <View style={styles.notificationContent}>
        <View style={styles.notificationHeader}>
          <Text style={[styles.notificationTitle, dynamicStyles.textColor]}>{item.title}</Text>
          {!item.read && <View style={styles.unreadDot} />}
        </View>
        <Text style={[styles.notificationMessage, dynamicStyles.textLightColor]}>{item.message}</Text>
        <Text style={styles.notificationDate}>{formatDate(item.date)}</Text>
      </View>
    </TouchableOpacity>
  );

  const handleMarkAllAsRead = () => {
    markAllNotificationsAsRead();
  };

  // Render empty state if no notifications
  const renderEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="notifications-off-outline" size={64} color="#e0e0e0" />
      <Text style={[styles.emptyText, dynamicStyles.textColor]}>No notifications yet</Text>
      <Text style={[styles.emptySubtext, dynamicStyles.textLightColor]}>We'll notify you when there are updates or reminders about your bookings.</Text>
    </View>
  );

  return (
    <View style={[commonStyles.container, dynamicStyles.container]}>
      <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />
      
      <View style={[styles.header, dynamicStyles.headerBackground, dynamicStyles.borderColor]}>
        <Text style={[styles.headerTitle, dynamicStyles.textColor]}>Notifications</Text>
        {notifications.length > 0 && (
          <TouchableOpacity onPress={handleMarkAllAsRead}>
            <Text style={styles.markAllText}>Mark all as read</Text>
          </TouchableOpacity>
        )}
      </View>
      
      <FlatList
        data={notifications}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  markAllText: {
    color: '#4e6cff',
    fontWeight: '600',
  },
  listContainer: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  notificationItem: {
    backgroundColor: 'white',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  unreadNotification: {
    backgroundColor: '#f8f9ff',
  },
  notificationContent: {
    flex: 1,
  },
  notificationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  notificationMessage: {
    fontSize: 15,
    color: '#7f8c8d',
    marginBottom: 8,
    lineHeight: 20,
  },
  notificationDate: {
    fontSize: 12,
    color: '#95a5a6',
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#4e6cff',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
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
    lineHeight: 20,
  },
});

export default NotificationsScreen; 