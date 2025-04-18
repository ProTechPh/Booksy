import commonStyles from './commonStyles';

const { colors, darkColors } = commonStyles;

/**
 * Gets the appropriate color based on the current theme mode
 * @param {string} colorKey - The color key from the colors object
 * @param {boolean} isDarkMode - Whether dark mode is enabled
 * @returns {string} The color value
 */
export const getThemedColor = (colorKey, isDarkMode) => {
  return isDarkMode ? darkColors[colorKey] : colors[colorKey];
};

/**
 * Creates dynamic styles based on the current theme mode
 * @param {object} lightStyles - Base styles for light mode
 * @param {object} darkStyles - Dark mode style overrides
 * @param {boolean} isDarkMode - Whether dark mode is enabled
 * @returns {object} The combined styles for the current theme
 */
export const createThemedStyles = (lightStyles, darkStyles, isDarkMode) => {
  return isDarkMode ? { ...lightStyles, ...darkStyles } : lightStyles;
};

/**
 * Gets color variant based on theme
 * @param {string} lightColor - The color to use in light mode
 * @param {string} darkColor - The color to use in dark mode
 * @param {boolean} isDarkMode - Whether dark mode is enabled
 * @returns {string} The appropriate color for the current theme
 */
export const getThemeAwareColor = (lightColor, darkColor, isDarkMode) => {
  return isDarkMode ? darkColor : lightColor;
};

export default {
  getThemedColor,
  createThemedStyles,
  getThemeAwareColor,
}; 