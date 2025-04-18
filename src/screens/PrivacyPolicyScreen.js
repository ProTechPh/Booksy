import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { commonStyles } from '../styles/commonStyles';
import { useAppContext } from '../services/AppContext';

const PrivacyPolicyScreen = ({ navigation }) => {
  const { darkMode } = useAppContext();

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
    }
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
        <Text style={[styles.headerTitle, dynamicStyles.textColor]}>Privacy Policy</Text>
        <View style={styles.placeholderButton} />
      </View>
      
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.section, dynamicStyles.sectionBackground]}>
          <Text style={[styles.title, dynamicStyles.textColor]}>Privacy Policy</Text>
          <Text style={[styles.lastUpdated, dynamicStyles.textLightColor]}>Last Updated: April 19, 2023</Text>
          
          <Text style={[styles.sectionTitle, dynamicStyles.textColor]}>1. Introduction</Text>
          <Text style={[styles.paragraph, dynamicStyles.textColor]}>
            Booksy ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application.
          </Text>
          
          <Text style={[styles.sectionTitle, dynamicStyles.textColor]}>2. Information We Collect</Text>
          <Text style={[styles.paragraph, dynamicStyles.textColor]}>
            We collect information that you provide directly to us, such as when you create an account, make a booking, or contact us. This may include your name, email address, phone number, and payment information.
          </Text>
          
          <Text style={[styles.sectionTitle, dynamicStyles.textColor]}>3. How We Use Your Information</Text>
          <Text style={[styles.paragraph, dynamicStyles.textColor]}>
            We use the information we collect to provide, maintain, and improve our services, to process your bookings, to communicate with you, and to personalize your experience.
          </Text>
          
          <Text style={[styles.sectionTitle, dynamicStyles.textColor]}>4. Information Sharing and Disclosure</Text>
          <Text style={[styles.paragraph, dynamicStyles.textColor]}>
            We may share your information with service providers to facilitate your bookings. We may also share your information when required by law or to protect our rights and safety.
          </Text>
          
          <Text style={[styles.sectionTitle, dynamicStyles.textColor]}>5. Your Choices</Text>
          <Text style={[styles.paragraph, dynamicStyles.textColor]}>
            You can update your account information at any time through the app. You can also choose to opt out of receiving promotional communications from us by following the instructions in those communications.
          </Text>
          
          <Text style={[styles.sectionTitle, dynamicStyles.textColor]}>6. Data Security</Text>
          <Text style={[styles.paragraph, dynamicStyles.textColor]}>
            We take reasonable measures to help protect your personal information from loss, theft, misuse, and unauthorized access, disclosure, alteration, and destruction.
          </Text>
          
          <Text style={[styles.sectionTitle, dynamicStyles.textColor]}>7. Data Retention</Text>
          <Text style={[styles.paragraph, dynamicStyles.textColor]}>
            We will retain your information for as long as your account is active or as needed to provide you services. We will also retain and use your information as necessary to comply with our legal obligations.
          </Text>
          
          <Text style={[styles.sectionTitle, dynamicStyles.textColor]}>8. Children's Privacy</Text>
          <Text style={[styles.paragraph, dynamicStyles.textColor]}>
            Our services are not directed to children under 16, and we do not knowingly collect personal information from children under 16. If you become aware that a child has provided us with personal information, please contact us.
          </Text>
          
          <Text style={[styles.sectionTitle, dynamicStyles.textColor]}>9. Changes to This Privacy Policy</Text>
          <Text style={[styles.paragraph, dynamicStyles.textColor]}>
            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.
          </Text>
          
          <Text style={[styles.sectionTitle, dynamicStyles.textColor]}>10. Contact Us</Text>
          <Text style={[styles.paragraph, dynamicStyles.textColor]}>
            If you have any questions about this Privacy Policy, please contact us at privacy@booksy.com.
          </Text>
          
          <Text style={[styles.contactInfo, dynamicStyles.textLightColor]}>
            Booksy, Inc. | 123 Booking Street, Suite 100 | Manila, Philippines
          </Text>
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
  lastUpdated: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 8,
    color: '#2c3e50',
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
    color: '#2c3e50',
  },
  contactInfo: {
    fontSize: 14,
    fontStyle: 'italic',
    marginTop: 30,
    color: '#7f8c8d',
  },
});

export default PrivacyPolicyScreen; 