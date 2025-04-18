# Booksy - A React Native Booking App

Booksy is a cross-platform (iOS and Android) mobile application built with React Native that allows users to browse and book various services such as haircuts, massages, nail treatments, and more.

## Features

- Browse services by category
- View detailed service information
- Select service providers
- Book appointments with date and time selection
- View booking confirmations
- Manage user profile and view booking history
- Cross-platform support for both iOS and Android
- Dark mode support throughout the app
- Terms of Service, Privacy Policy, and Contact Support screens

## Screenshots

(Placeholder for app screenshots)

## Technologies Used

- React Native
- Expo
- React Navigation
- React Native Calendars
- React Native DateTimePicker
- React Native Gesture Handler
- React Native Reanimated
- React Native Safe Area Context

## Installation

1. Clone the repository:
```
git clone <repository-url>
cd booksy
```

2. Install the dependencies:
```
npm install
```

3. Start the development server:
```
npm start
```

4. Follow the Expo instructions to run the app on your device or emulator.

## Project Structure

```
booksy/
├── assets/                    # App assets like images, fonts
├── src/
│   ├── components/            # Reusable UI components
│   ├── navigation/            # Navigation configurations
│   ├── screens/               # App screens
│   │   ├── HomeScreen.js         # Main home screen
│   │   ├── ServiceListScreen.js  # List of services
│   │   ├── ServiceDetailScreen.js # Service details
│   │   ├── ProfileScreen.js      # User profile
│   │   ├── TermsOfServiceScreen.js # Terms of service
│   │   ├── PrivacyPolicyScreen.js # Privacy policy
│   │   └── ContactSupportScreen.js # Contact support form
│   ├── services/              # API services and mock data
│   └── styles/                # Global styles
├── App.js                     # Main app component
├── app.json                   # Expo configuration
└── package.json               # Project dependencies
```

## Usage

- Browse available services on the home screen
- Filter services by category
- View detailed information about each service and its providers
- Select a date and time for booking a service
- Enter user information for the booking
- View booking confirmation and history
- Manage profile settings
- Toggle between light and dark mode
- Access Terms of Service, Privacy Policy, and Contact Support from the Profile screen

## Future Enhancements

- User authentication and registration
- Payment integration
- Push notifications for booking reminders
- Real-time availability updates
- Provider ratings and reviews
- Admin panel for service management

## License

This project is licensed under the MIT License.

## Acknowledgements

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [React Native Calendars](https://github.com/wix/react-native-calendars)

# Booksy - Dark Mode Implementation Guide

This README provides guidance on how dark mode has been implemented in the Booksy app and how to implement it in new components.

## Overview

The app now has a full dark mode implementation that includes:

1. Dark mode toggle in the Profile screen
2. Theme-aware components
3. Consistent styling across the app
4. Utilities for easily applying dark mode to new components

## Dark Mode State

Dark mode state is managed in the AppContext:

```javascript
// src/services/AppContext.js
const AppProvider = ({ children }) => {
  // ... other state
  const [darkMode, setDarkMode] = useState(false);
  
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    // Update settings
    updateSettings({
      ...settings,
      darkMode: !darkMode
    });
  };
  
  // ... rest of context
}
```

## Key Components Updated for Dark Mode

The following components now support dark mode:

- AppButton
- FavoriteButton
- ServiceCard
- SearchBar
- DateTimeSelector
- HomeScreen
- ServiceDetailScreen
- ServiceListScreen
- ProfileScreen
- TermsOfServiceScreen
- PrivacyPolicyScreen
- ContactSupportScreen

## Theme Utilities

A new utility file `src/styles/themeUtils.js` provides helpers for implementing dark mode:

```javascript
// Get a color based on the current theme
const color = getThemedColor('primary', darkMode);

// Create theme-aware styles
const styles = createThemedStyles(lightStyles, darkStyles, darkMode);

// Choose between two colors based on theme
const textColor = getThemeAwareColor('#2c3e50', '#e0e0e0', darkMode);
```

## How to Add Dark Mode to New Components

1. Import the AppContext:
```javascript
import { useAppContext } from '../services/AppContext';
```

2. Get the darkMode state:
```javascript
const { darkMode } = useAppContext();
```

3. Create dynamic styles:
```javascript
const dynamicStyles = {
  container: {
    backgroundColor: darkMode ? '#121212' : '#ffffff',
  },
  text: {
    color: darkMode ? '#e0e0e0' : '#2c3e50',
  }
};
```

4. Apply the dynamic styles:
```jsx
<View style={[styles.container, dynamicStyles.container]}>
  <Text style={[styles.text, dynamicStyles.text]}>Hello World</Text>
</View>
```

## Dark Mode Toggle Component

A reusable dark mode toggle component is available:

```javascript
import DarkModeToggle from '../components/DarkModeToggle';

// In your component:
<DarkModeToggle showLabel={true} />
```

## Color Palettes

Dark mode and light mode color palettes are defined in `src/styles/commonStyles.js`:

- For light mode: `colors` object
- For dark mode: `darkColors` object

When creating new components, use these color palettes for consistency.

## Testing Dark Mode

To test dark mode, navigate to the Profile screen and toggle the Dark Mode setting, or programmatically call:

```javascript
const { toggleDarkMode } = useAppContext();
toggleDarkMode();
```

## Future Improvements

- Add system theme detection
- Add animations for theme transitions
- Persist theme preference across app restarts 