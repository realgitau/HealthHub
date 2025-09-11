import { Dimensions } from 'react-native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export const Colors = {
  // Primary Colors (MANDATORY)
  primaryDark: '#222936',    // Dark navy/charcoal
  primaryLight: '#FAEAE1',   // Warm cream/beige
  accent: '#E83C75',         // Vibrant pink/magenta

  // Semantic Colors
  background: '#FAFAFA',
  surface: '#FFFFFF',
  text: {
    primary: '#222936',
    secondary: '#666666',
    tertiary: '#999999',
    inverse: '#FFFFFF',
    accent: '#E83C75',
  },

  // Status Colors
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',

  // Healthcare-specific Colors
  emergency: '#DC2626',
  available: '#10B981',
  busy: '#F59E0B',
  offline: '#6B7280',

  // Neutral Colors
  gray: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },

  // Opacity variants
  overlay: 'rgba(34, 41, 54, 0.5)',
  shadow: 'rgba(0, 0, 0, 0.1)',
};

export const Typography = {
  // Font Families
  fontFamily: {
    regular: 'System',
    medium: 'System-Medium',
    semibold: 'System-SemiBold',
    bold: 'System-Bold',
  },

  // Font Sizes
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
  },

  // Line Heights
  lineHeight: {
    xs: 16,
    sm: 20,
    base: 24,
    lg: 28,
    xl: 32,
    '2xl': 36,
    '3xl': 42,
    '4xl': 48,
    '5xl': 60,
  },

  // Text Styles
  styles: {
    h1: {
      fontSize: 32,
      lineHeight: 40,
      fontWeight: 'bold' as const,
      color: Colors.text.primary,
    },
    h2: {
      fontSize: 28,
      lineHeight: 36,
      fontWeight: 'bold' as const,
      color: Colors.text.primary,
    },
    h3: {
      fontSize: 24,
      lineHeight: 32,
      fontWeight: '600' as const,
      color: Colors.text.primary,
    },
    h4: {
      fontSize: 20,
      lineHeight: 28,
      fontWeight: '600' as const,
      color: Colors.text.primary,
    },
    body1: {
      fontSize: 16,
      lineHeight: 24,
      fontWeight: 'normal' as const,
      color: Colors.text.primary,
    },
    body2: {
      fontSize: 14,
      lineHeight: 20,
      fontWeight: 'normal' as const,
      color: Colors.text.secondary,
    },
    caption: {
      fontSize: 12,
      lineHeight: 16,
      fontWeight: 'normal' as const,
      color: Colors.text.tertiary,
    },
    button: {
      fontSize: 16,
      lineHeight: 24,
      fontWeight: '600' as const,
    },
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  '3xl': 64,
};

export const BorderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
};

export const Shadows = {
  sm: {
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  lg: {
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  xl: {
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 24,
    elevation: 16,
  },
};

export const Layout = {
  screen: {
    width: screenWidth,
    height: screenHeight,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.lg,
  },
  container: {
    maxWidth: 400,
    paddingHorizontal: Spacing.md,
  },
  section: {
    marginBottom: Spacing.lg,
  },
};

export const Components = {
  button: {
    primary: {
      backgroundColor: Colors.accent,
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.md,
      borderRadius: BorderRadius.md,
      minHeight: 48,
    },
    secondary: {
      backgroundColor: Colors.primaryLight,
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.md,
      borderRadius: BorderRadius.md,
      minHeight: 48,
      borderWidth: 1,
      borderColor: Colors.primaryDark,
    },
    outline: {
      backgroundColor: 'transparent',
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.md,
      borderRadius: BorderRadius.md,
      minHeight: 48,
      borderWidth: 1,
      borderColor: Colors.accent,
    },
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    ...Shadows.sm,
  },
  input: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.gray[300],
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    minHeight: 48,
    fontSize: Typography.fontSize.base,
  },
};

export const Theme = {
  Colors,
  Typography,
  Spacing,
  BorderRadius,
  Shadows,
  Layout,
  Components,
};

export default Theme;
