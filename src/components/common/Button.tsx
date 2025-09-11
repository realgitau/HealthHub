import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Colors, Typography, Components } from '../../constants/theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  fullWidth = false,
  style,
  textStyle,
  leftIcon,
  rightIcon,
}) => {
  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: Components.button.primary.borderRadius,
      opacity: disabled || loading ? 0.6 : 1,
    };

    // Size styles
    let sizeStyle: ViewStyle = {};
    switch (size) {
      case 'small':
        sizeStyle = {
          paddingHorizontal: 12,
          paddingVertical: 8,
          minHeight: 36,
        };
        break;
      case 'large':
        sizeStyle = {
          paddingHorizontal: 32,
          paddingVertical: 20,
          minHeight: 56,
        };
        break;
      default:
        sizeStyle = {
          paddingHorizontal: Components.button.primary.paddingHorizontal,
          paddingVertical: Components.button.primary.paddingVertical,
          minHeight: Components.button.primary.minHeight,
        };
    }

    // Variant styles
    let variantStyle: ViewStyle = {};
    switch (variant) {
      case 'secondary':
        variantStyle = {
          backgroundColor: Components.button.secondary.backgroundColor,
          borderWidth: Components.button.secondary.borderWidth,
          borderColor: Components.button.secondary.borderColor,
        };
        break;
      case 'outline':
        variantStyle = {
          backgroundColor: Components.button.outline.backgroundColor,
          borderWidth: Components.button.outline.borderWidth,
          borderColor: Components.button.outline.borderColor,
        };
        break;
      case 'ghost':
        variantStyle = {
          backgroundColor: 'transparent',
        };
        break;
      default:
        variantStyle = {
          backgroundColor: Components.button.primary.backgroundColor,
        };
    }

    // Full width style
    const widthStyle: ViewStyle = fullWidth ? { width: '100%' } : {};

    return {
      ...baseStyle,
      ...sizeStyle,
      ...variantStyle,
      ...widthStyle,
    };
  };

  const getTextStyle = (): TextStyle => {
    let baseTextStyle: TextStyle = {
      ...Typography.styles.button,
      textAlign: 'center',
    };

    // Size text styles
    switch (size) {
      case 'small':
        baseTextStyle.fontSize = Typography.fontSize.sm;
        break;
      case 'large':
        baseTextStyle.fontSize = Typography.fontSize.lg;
        break;
      default:
        baseTextStyle.fontSize = Typography.fontSize.base;
    }

    // Variant text styles
    switch (variant) {
      case 'secondary':
        baseTextStyle.color = Colors.primaryDark;
        break;
      case 'outline':
        baseTextStyle.color = Colors.accent;
        break;
      case 'ghost':
        baseTextStyle.color = Colors.accent;
        break;
      default:
        baseTextStyle.color = Colors.text.inverse;
    }

    return baseTextStyle;
  };

  return (
    <TouchableOpacity
      style={[getButtonStyle(), style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading && (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' ? Colors.text.inverse : Colors.accent}
          style={{ marginRight: leftIcon || title ? 8 : 0 }}
        />
      )}
      
      {!loading && leftIcon && (
        <React.Fragment>{leftIcon}</React.Fragment>
      )}
      
      {title && !loading && (
        <Text
          style={[
            getTextStyle(),
            textStyle,
            (leftIcon || rightIcon) && { marginHorizontal: 8 },
          ]}
        >
          {title}
        </Text>
      )}
      
      {!loading && rightIcon && (
        <React.Fragment>{rightIcon}</React.Fragment>
      )}
    </TouchableOpacity>
  );
};

export default Button;
