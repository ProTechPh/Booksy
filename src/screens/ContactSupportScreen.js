import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { commonStyles } from '../styles/commonStyles';
import { useAppContext } from '../services/AppContext';

const ContactSupportScreen = ({ navigation }) => {
  const { darkMode, currentUser } = useAppContext();
  const [name, setName] = useState(currentUser?.fullName || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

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
    sectionBackground: {
      backgroundColor: darkMode ? '#1e1e1e' : '#fff',
    },
    borderColor: {
      borderColor: darkMode ? '#333333' : '#e0e0e0',
    },
    inputBackground: {
      backgroundColor: darkMode ? '#333333' : '#f5f5f5',
    },
    inputColor: {
      color: darkMode ? '#e0e0e0' : '#2c3e50',
    },
    buttonBackground: {
      backgroundColor: darkMode ? '#006666' : '#009688',
    }
  };

  const handleSubmit = () => {
    // Validate form
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    // Simulate API call
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      Alert.alert(
        'Success',
        'Your message has been sent. We will get back to you soon.',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    }, 1500);
  };

  return (
    <View style={[commonStyles.container, dynamicStyles.container]}>
      <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />
      
      <View style={[styles.header, dynamicStyles.headerBackground, dynamicStyles.borderColor]}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={darkMode ? "#e0e0e0" : "#2c3e50"} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, dynamicStyles.textColor]}>Contact Support</Text>
        <View style={styles.placeholderButton} />
      </View>
      
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Support Form */}
        <View style={[styles.section, dynamicStyles.sectionBackground]}>
          <Text style={[styles.title, dynamicStyles.textColor]}>Get in Touch</Text>
          <Text style={[styles.subtitle, dynamicStyles.textLightColor]}>
            Fill out the form below and we'll get back to you as soon as possible.
          </Text>
          
          <Text style={[styles.inputLabel, dynamicStyles.textColor]}>Full Name</Text>
          <TextInput
            style={[styles.input, dynamicStyles.inputBackground, dynamicStyles.inputColor, dynamicStyles.borderColor]}
            placeholder="Enter your full name"
            placeholderTextColor={darkMode ? '#9e9e9e' : '#95a5a6'}
            value={name}
            onChangeText={setName}
          />
          
          <Text style={[styles.inputLabel, dynamicStyles.textColor]}>Email Address</Text>
          <TextInput
            style={[styles.input, dynamicStyles.inputBackground, dynamicStyles.inputColor, dynamicStyles.borderColor]}
            placeholder="Enter your email address"
            placeholderTextColor={darkMode ? '#9e9e9e' : '#95a5a6'}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          
          <Text style={[styles.inputLabel, dynamicStyles.textColor]}>Subject</Text>
          <TextInput
            style={[styles.input, dynamicStyles.inputBackground, dynamicStyles.inputColor, dynamicStyles.borderColor]}
            placeholder="What's this about?"
            placeholderTextColor={darkMode ? '#9e9e9e' : '#95a5a6'}
            value={subject}
            onChangeText={setSubject}
          />
          
          <Text style={[styles.inputLabel, dynamicStyles.textColor]}>Message</Text>
          <TextInput
            style={[styles.messageInput, dynamicStyles.inputBackground, dynamicStyles.inputColor, dynamicStyles.borderColor]}
            placeholder="Please describe your issue or question in detail"
            placeholderTextColor={darkMode ? '#9e9e9e' : '#95a5a6'}
            value={message}
            onChangeText={setMessage}
            multiline
            textAlignVertical="top"
            numberOfLines={6}
          />
          
          <TouchableOpacity 
            style={[styles.submitButton, dynamicStyles.buttonBackground]}
            onPress={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <ActivityIndicator color="#ffffff" size="small" />
            ) : (
              <Text style={styles.submitButtonText}>Submit</Text>
            )}
          </TouchableOpacity>
        </View>
        
        {/* Contact Information */}
        <View style={[styles.section, dynamicStyles.sectionBackground]}>
          <Text style={[styles.sectionTitle, dynamicStyles.textColor]}>Other Ways to Contact Us</Text>
          
          <View style={styles.contactMethod}>
            <Ionicons name="mail-outline" size={24} color={darkMode ? "#e0e0e0" : "#2c3e50"} />
            <View style={styles.contactMethodTextContainer}>
              <Text style={[styles.contactMethodTitle, dynamicStyles.textColor]}>Email</Text>
              <Text style={[styles.contactMethodValue, dynamicStyles.textLightColor]}>support@booksy.com</Text>
            </View>
          </View>
          
          <View style={styles.contactMethod}>
            <Ionicons name="call-outline" size={24} color={darkMode ? "#e0e0e0" : "#2c3e50"} />
            <View style={styles.contactMethodTextContainer}>
              <Text style={[styles.contactMethodTitle, dynamicStyles.textColor]}>Phone</Text>
              <Text style={[styles.contactMethodValue, dynamicStyles.textLightColor]}>+63 2 8888 9999</Text>
            </View>
          </View>
          
          <View style={styles.contactMethod}>
            <Ionicons name="location-outline" size={24} color={darkMode ? "#e0e0e0" : "#2c3e50"} />
            <View style={styles.contactMethodTextContainer}>
              <Text style={[styles.contactMethodTitle, dynamicStyles.textColor]}>Address</Text>
              <Text style={[styles.contactMethodValue, dynamicStyles.textLightColor]}>
                123 Booking Street, Suite 100{'\n'}Manila, Philippines 1200
              </Text>
            </View>
          </View>
          
          <View style={styles.contactMethod}>
            <Ionicons name="time-outline" size={24} color={darkMode ? "#e0e0e0" : "#2c3e50"} />
            <View style={styles.contactMethodTextContainer}>
              <Text style={[styles.contactMethodTitle, dynamicStyles.textColor]}>Business Hours</Text>
              <Text style={[styles.contactMethodValue, dynamicStyles.textLightColor]}>
                Monday - Friday: 9:00 AM - 6:00 PM PHT{'\n'}
                Saturday: 9:00 AM - 1:00 PM PHT{'\n'}
                Sunday: Closed
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingTop: 50,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  backButton: {
    padding: 4,
  },
  placeholderButton: {
    width: 32,
  },
  section: {
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#2c3e50',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 24,
    color: '#7f8c8d',
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
    color: '#2c3e50',
  },
  input: {
    height: 50,
    borderRadius: 8,
    paddingHorizontal: 16,
    marginBottom: 16,
    fontSize: 16,
    backgroundColor: '#f5f5f5',
  },
  messageInput: {
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
    marginBottom: 24,
    fontSize: 16,
    minHeight: 120,
    backgroundColor: '#f5f5f5',
  },
  submitButton: {
    height: 50,
    borderRadius: 8,
    backgroundColor: '#009688',
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
    color: '#2c3e50',
  },
  contactMethod: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  contactMethodTextContainer: {
    marginLeft: 16,
    flex: 1,
  },
  contactMethodTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2c3e50',
  },
  contactMethodValue: {
    fontSize: 15,
    color: '#7f8c8d',
    marginTop: 4,
  },
});

export default ContactSupportScreen; 