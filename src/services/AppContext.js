import React, { createContext, useState, useContext, useEffect } from 'react';
import { servicesData } from './servicesData';

// Create the app context
const AppContext = createContext();

// Custom hook to use the app context
export const useAppContext = () => useContext(AppContext);

// Provider component for the app context
export const AppProvider = ({ children }) => {
  // User state
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (123) 456-7890',
    profilePicture: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    isLoggedIn: true,
  });

  // Favorites state
  const [favorites, setFavorites] = useState([]);

  // Recent searches
  const [recentSearches, setRecentSearches] = useState([]);

  // Bookings state
  const [bookings, setBookings] = useState([
    {
      id: 1,
      serviceId: 1,
      providerId: 2,
      date: '2023-12-15',
      time: '10:00 AM',
      status: 'completed',
    },
    {
      id: 2,
      serviceId: 2,
      providerId: 4,
      date: '2024-01-20',
      time: '2:30 PM',
      status: 'completed',
    },
    {
      id: 3,
      serviceId: 4,
      providerId: 8,
      date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      time: '11:00 AM',
      status: 'upcoming',
    },
  ]);

  // Notifications
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'Booking Confirmed',
      message: 'Your appointment for Facial Treatment has been confirmed.',
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      read: true,
    },
    {
      id: 2,
      title: 'Upcoming Appointment',
      message: 'Reminder: You have an appointment tomorrow at 11:00 AM.',
      date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      read: false,
    },
    {
      id: 3,
      title: 'Special Offer',
      message: 'Get 20% off on your next massage booking!',
      date: new Date().toISOString(),
      read: false,
    },
  ]);

  // Settings
  const [settings, setSettings] = useState({
    notificationsEnabled: true,
    emailUpdatesEnabled: true,
    darkModeEnabled: false,
    locationEnabled: true,
  });

  // Dark mode state
  const [darkMode, setDarkMode] = useState(false);

  // Toggle dark mode
  const toggleDarkMode = () => {
    const newDarkModeValue = !darkMode;
    setDarkMode(newDarkModeValue);
    
    // Also update the settings
    setSettings(prev => ({
      ...prev,
      darkModeEnabled: newDarkModeValue,
    }));
  };

  // Toggle favorite
  const toggleFavorite = (serviceId) => {
    setFavorites(prevFavorites => {
      if (prevFavorites.includes(serviceId)) {
        return prevFavorites.filter(id => id !== serviceId);
      } else {
        return [...prevFavorites, serviceId];
      }
    });
  };

  // Check if a service is favorited
  const isFavorite = (serviceId) => {
    return favorites.includes(serviceId);
  };

  // Add search to recent searches
  const addToRecentSearches = (query) => {
    if (!query.trim()) return;
    
    setRecentSearches(prev => {
      // Remove the query if it already exists to avoid duplicates
      const filtered = prev.filter(item => item.toLowerCase() !== query.toLowerCase());
      // Add the new query to the beginning and keep only the 5 most recent
      return [query, ...filtered].slice(0, 5);
    });
  };

  // Clear recent searches
  const clearRecentSearches = () => {
    setRecentSearches([]);
  };

  // Add a new booking
  const addBooking = (booking) => {
    const newBooking = {
      id: bookings.length + 1,
      ...booking,
      status: 'upcoming',
    };
    
    setBookings(prev => [...prev, newBooking]);
    
    // Also add a notification for the new booking
    addNotification({
      title: 'Booking Confirmed',
      message: `Your appointment for ${servicesData.find(s => s.id === booking.serviceId)?.name} has been confirmed.`,
    });
    
    return newBooking;
  };

  // Cancel a booking
  const cancelBooking = (bookingId) => {
    setBookings(prev => 
      prev.map(booking => 
        booking.id === bookingId 
          ? { ...booking, status: 'cancelled' } 
          : booking
      )
    );
  };

  // Add a notification
  const addNotification = ({ title, message }) => {
    const newNotification = {
      id: notifications.length + 1,
      title,
      message,
      date: new Date().toISOString(),
      read: false,
    };
    
    setNotifications(prev => [newNotification, ...prev]);
    
    return newNotification;
  };

  // Mark notification as read
  const markNotificationAsRead = (notificationId) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, read: true } 
          : notification
      )
    );
  };

  // Mark all notifications as read
  const markAllNotificationsAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
  };

  // Update user settings
  const updateSettings = (newSettings) => {
    setSettings(prev => ({
      ...prev,
      ...newSettings,
    }));
  };

  // Update user profile
  const updateUserProfile = (userData) => {
    setUser(prev => ({
      ...prev,
      ...userData,
    }));
  };

  // Get unread notifications count
  const getUnreadNotificationsCount = () => {
    return notifications.filter(n => !n.read).length;
  };

  // Get upcoming bookings
  const getUpcomingBookings = () => {
    return bookings.filter(booking => booking.status === 'upcoming');
  };

  // Provide the context value
  const contextValue = {
    user,
    favorites,
    bookings,
    notifications,
    settings,
    recentSearches,
    darkMode,
    toggleDarkMode,
    toggleFavorite,
    isFavorite,
    addToRecentSearches,
    clearRecentSearches,
    addBooking,
    cancelBooking,
    addNotification,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    updateSettings,
    updateUserProfile,
    getUnreadNotificationsCount,
    getUpcomingBookings,
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContext; 