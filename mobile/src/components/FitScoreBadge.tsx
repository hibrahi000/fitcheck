import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { THEME } from '../constants/theme';

interface FitScoreBadgeProps {
  score: number;
  size: 'S' | 'M' | 'L' | 'XL';
}

export const FitScoreBadge: React.FC<FitScoreBadgeProps> = ({ score, size }) => {
  return (
    <View style={styles.container}>
      <View style={styles.scoreRow}>
        <Text style={styles.sizeLabel}>SIZE</Text>
        <Text style={styles.sizeValue}>{size}</Text>
      </View>
      <View style={styles.confidenceRow}>
        <View style={styles.dot} />
        <Text style={styles.confidenceText}>{score}% Match Confidence</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: THEME.spacing.lg,
    paddingHorizontal: THEME.spacing.xl,
    backgroundColor: THEME.colors.surfaceElevated,
    borderRadius: THEME.radii.xl,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.4)',
    marginVertical: THEME.spacing.md,
  },
  scoreRow: {
    alignItems: 'center',
    marginBottom: THEME.spacing.xs,
  },
  sizeLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: THEME.colors.primaryLight,
    letterSpacing: 2,
    fontFamily: THEME.typography.fontMono,
  },
  sizeValue: {
    fontSize: 48,
    fontWeight: '900',
    color: THEME.colors.textPrimary,
    letterSpacing: -1,
  },
  confidenceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: THEME.radii.full,
    backgroundColor: 'rgba(16, 185, 129, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: THEME.colors.accentEmerald,
  },
  confidenceText: {
    fontSize: 12,
    fontWeight: '700',
    color: THEME.colors.accentEmerald,
  },
});
