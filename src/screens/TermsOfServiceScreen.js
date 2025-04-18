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

const TermsOfServiceScreen = ({ navigation }) => {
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
        <Text style={[styles.headerTitle, dynamicStyles.textColor]}>Terms of Service</Text>
        <View style={styles.placeholderButton} />
      </View>
      
      <ScrollView 
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.section, dynamicStyles.sectionBackground]}>
          <Text style={[styles.title, dynamicStyles.textColor]}>Terms of Service</Text>
          <Text style={[styles.lastUpdated, dynamicStyles.textLightColor]}>Last Updated: April 19, 2023</Text>
          
          <Text style={[styles.sectionTitle, dynamicStyles.textColor]}>1. Acceptance of Terms</Text>
          <Text style={[styles.paragraph, dynamicStyles.textColor]}>
            Welcome to Booksy. By accessing or using our mobile application, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
          </Text>
          
          <Text style={[styles.sectionTitle, dynamicStyles.textColor]}>2. Description of Service</Text>
          <Text style={[styles.paragraph, dynamicStyles.textColor]}>
            Booksy provides a platform for users to browse and book various services from service providers. The app allows you to discover services, view provider details, select appointment times, and manage your bookings.
          </Text>
          
          <Text style={[styles.sectionTitle, dynamicStyles.textColor]}>3. User Accounts</Text>
          <Text style={[styles.paragraph, dynamicStyles.textColor]}>
            To use certain features of our service, you may be required to create an account. You are responsible for maintaining the confidentiality of your account information and for all activities that occur under your account.
          </Text>
          
          <Text style={[styles.sectionTitle, dynamicStyles.textColor]}>4. Booking and Cancellation Policy</Text>
          <Text style={[styles.paragraph, dynamicStyles.textColor]}>
            When you book a service through our platform, you agree to the individual service provider's cancellation policies. In general, we recommend cancelling at least 24 hours in advance to avoid potential cancellation fees.
          </Text>
          
          <Text style={[styles.sectionTitle, dynamicStyles.textColor]}>5. User Conduct</Text>
          <Text style={[styles.paragraph, dynamicStyles.textColor]}>
            You agree not to use our service for any unlawful purpose or in any way that could damage, disable, overburden, or impair our service. You also agree not to attempt to gain unauthorized access to any part of our service, systems, or networks.
          </Text>
          
          <Text style={[styles.sectionTitle, dynamicStyles.textColor]}>6. Intellectual Property</Text>
          <Text style={[styles.paragraph, dynamicStyles.textColor]}>
            All content, features, and functionality of our service, including but not limited to text, graphics, logos, and software, are owned by Booksy, its licensors, or other providers and are protected by copyright, trademark, and other intellectual property laws.
          </Text>
          
          <Text style={[styles.sectionTitle, dynamicStyles.textColor]}>7. Disclaimer of Warranties</Text>
          <Text style={[styles.paragraph, dynamicStyles.textColor]}>
            Our service is provided "as is" and "as available" without any warranties, either express or implied. We do not guarantee that our service will be uninterrupted, secure, or error-free.
          </Text>
          
          <Text style={[styles.sectionTitle, dynamicStyles.textColor]}>8. Limitation of Liability</Text>
          <Text style={[styles.paragraph, dynamicStyles.textColor]}>
            To the fullest extent permitted by applicable law, in no event will Booksy be liable for any indirect, incidental, special, consequential, or punitive damages, including lost profits, arising out of or in connection with your use of our service.
          </Text>
          
          <Text style={[styles.sectionTitle, dynamicStyles.textColor]}>9. Changes to Terms</Text>
          <Text style={[styles.paragraph, dynamicStyles.textColor]}>
            We reserve the right to modify these Terms of Service at any time. If we make material changes, we will notify you through our app or by other means. Your continued use of our service after such changes constitutes your acceptance of the new terms.
          </Text>
          
          <Text style={[styles.sectionTitle, dynamicStyles.textColor]}>10. Governing Law</Text>
          <Text style={[styles.paragraph, dynamicStyles.textColor]}>
            These Terms of Service shall be governed by and construed in accordance with the laws of the Philippines, without regard to its conflict of law provisions.
          </Text>
          
          <Text style={[styles.contactInfo, dynamicStyles.textLightColor]}>
            If you have any questions about these Terms of Service, please contact us at legal@booksy.com.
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

export default TermsOfServiceScreen; 