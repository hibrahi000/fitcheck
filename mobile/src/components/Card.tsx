import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { THEME } from '../constants/theme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  highlight?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, style, highlight }) => {
  return (
    <View
      style={[
        styles.card,
        highlight && styles.cardHighlight,
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.lg,
    padding: THEME.spacing.lg,
    borderWidth: 1,
    borderColor: THEME.colors.surfaceBorder,
  },
  cardHighlight: {
    borderColor: 'rgba(99, 102, 241, 0.45)',
    backgroundColor: THEME.colors.surfaceElevated,
  },
});
