import React from 'react';
import {
  TouchableOpacity,
  View,
  ViewStyle,
  StyleSheet,
} from 'react-native';
import { Components, Shadows } from '../../constants/theme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  pressable?: boolean;
  shadow?: 'sm' | 'md' | 'lg' | 'xl';
  padding?: number;
}

const Card: React.FC<CardProps> = ({
  children,
  style,
  onPress,
  pressable = false,
  shadow = 'sm',
  padding,
}) => {
  const cardStyle: ViewStyle = {
    ...Components.card,
    ...Shadows[shadow],
  };

  if (padding !== undefined) {
    cardStyle.padding = padding;
  }

  const CardContent = () => (
    <View style={[cardStyle, style]}>
      {children}
    </View>
  );

  if (pressable && onPress) {
    return (
      <TouchableOpacity 
        onPress={onPress}
        activeOpacity={0.7}
        style={[cardStyle, style]}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return <CardContent />;
};

export default Card;
