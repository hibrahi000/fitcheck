import React from 'react';
import { DimensionValue, StyleSheet, Text, View } from 'react-native';
import { THEME } from '../constants/theme';
import { DimensionAssessment } from '../types';

interface DimensionBarProps {
  assessment: DimensionAssessment;
  unit: string;
}

export const DimensionBar: React.FC<DimensionBarProps> = ({ assessment, unit }) => {
  const { dimension, userMeasurement, garmentMeasurement, ease, status, tensionPercent } =
    assessment;

  const isOptimal = status === 'Optimal';
  const isSnug = status === 'Snug';

  const statusColor = isOptimal
    ? THEME.colors.accentEmerald
    : isSnug
    ? THEME.colors.accentRose
    : THEME.colors.accentAmber;

  const widthStyle: DimensionValue = `${tensionPercent}%`;

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <View style={styles.dimensionLabelGroup}>
          <Text style={styles.dimensionName}>{dimension}</Text>
          <Text style={styles.measureValues}>
            User: {userMeasurement}{unit} → Garment: {garmentMeasurement}{unit}
          </Text>
        </View>
        <View style={[styles.statusPill, { borderColor: statusColor, backgroundColor: statusColor + '1A' }]}>
          <Text style={[styles.statusText, { color: statusColor }]}>{status}</Text>
        </View>
      </View>

      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            {
              width: widthStyle,
              backgroundColor: statusColor,
            },
          ]}
        />
      </View>

      <View style={styles.footerRow}>
        <Text style={styles.easeText}>
          Ease Allowance: {ease >= 0 ? `+${ease}` : `${ease}`} {unit}
        </Text>
        <Text style={styles.tensionLabel}>
          Tension: {tensionPercent}%
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: THEME.spacing.md,
    padding: THEME.spacing.md,
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    borderRadius: THEME.radii.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  dimensionLabelGroup: {
    flex: 1,
  },
  dimensionName: {
    fontSize: 14,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
  },
  measureValues: {
    fontSize: 11,
    color: THEME.colors.textMuted,
    fontFamily: THEME.typography.fontMono,
    marginTop: 2,
  },
  statusPill: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: THEME.radii.full,
    borderWidth: 1,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  track: {
    height: 6,
    borderRadius: 3,
    backgroundColor: THEME.colors.surfaceBorder,
    overflow: 'hidden',
    marginVertical: 6,
  },
  fill: {
    height: '100%',
    borderRadius: 3,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  easeText: {
    fontSize: 11,
    color: THEME.colors.textSecondary,
    fontWeight: '500',
  },
  tensionLabel: {
    fontSize: 11,
    color: THEME.colors.textMuted,
    fontFamily: THEME.typography.fontMono,
  },
});
