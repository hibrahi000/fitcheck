import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { DimensionBar } from '../components/DimensionBar';
import { FitScoreBadge } from '../components/FitScoreBadge';
import { Header } from '../components/Header';
import { THEME } from '../constants/theme';
import { BiometricProfile, FitRecommendation, GarmentPreset } from '../types';

interface ResultsScreenProps {
  recommendation: FitRecommendation;
  garment: GarmentPreset;
  profile: BiometricProfile;
  onScanAnother: () => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  recommendation,
  garment,
  profile,
  onScanAnother,
}) => {
  const [feedbackSaved, setFeedbackSaved] = useState<string | null>(null);

  const unit = profile.unitSystem === 'METRIC' ? 'cm' : '"';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Header
        title="Fit Results"
        subtitle={`${garment.title} • ${garment.brand}`}
        badge="Prediction Engine"
      />

      <View style={styles.section}>
        <FitScoreBadge
          score={recommendation.confidenceScore}
          size={recommendation.recommendedSize}
        />

        {/* Narrative Summary */}
        <Card style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>ALGORITHM ASSESSMENT</Text>
          <Text style={styles.summaryText}>{recommendation.summary}</Text>
          {recommendation.alternativeSize ? (
            <View style={styles.alternativeBox}>
              <Text style={styles.alternativeTitle}>
                Alternative Drape: Size {recommendation.alternativeSize.size}
              </Text>
              <Text style={styles.alternativeReason}>
                {recommendation.alternativeSize.reason}
              </Text>
            </View>
          ) : null}
        </Card>

        {/* Dimensional Tension Breakdown */}
        <Text style={styles.sectionTitle}>DIMENSIONAL EASE BREAKDOWN</Text>
        {recommendation.breakdown.map((item) => (
          <DimensionBar key={item.dimension} assessment={item} unit={unit} />
        ))}

        {/* Purchase Feedback Simulation */}
        <Card style={styles.feedbackCard}>
          <Text style={styles.feedbackTitle}>POST-PURCHASE FEEDBACK LOOP</Text>
          <Text style={styles.feedbackSubtitle}>
            Calibrate machine learning weights for this brand by confirming fit:
          </Text>
          <View style={styles.feedbackButtons}>
            {(['Tight', 'Perfect Fit', 'Loose'] as const).map((rating) => (
              <Button
                key={rating}
                title={rating}
                variant={feedbackSaved === rating ? 'primary' : 'secondary'}
                onPress={() => setFeedbackSaved(rating)}
                style={styles.feedButton}
              />
            ))}
          </View>
          {feedbackSaved ? (
            <Text style={styles.feedbackConfirmation}>
              ✓ Calibration recorded for {garment.brand} ({feedbackSaved})
            </Text>
          ) : null}
        </Card>

        <Button
          title="Analyze Another Garment"
          variant="outline"
          onPress={onScanAnother}
          style={styles.anotherButton}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  content: {
    paddingBottom: 40,
  },
  section: {
    paddingHorizontal: THEME.spacing.lg,
  },
  summaryCard: {
    marginBottom: THEME.spacing.lg,
  },
  summaryLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: THEME.colors.primaryLight,
    fontFamily: THEME.typography.fontMono,
    marginBottom: 6,
  },
  summaryText: {
    fontSize: 14,
    color: THEME.colors.textPrimary,
    lineHeight: 20,
    fontWeight: '500',
  },
  alternativeBox: {
    marginTop: THEME.spacing.md,
    paddingTop: THEME.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.08)',
  },
  alternativeTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: THEME.colors.accent,
  },
  alternativeReason: {
    fontSize: 12,
    color: THEME.colors.textSecondary,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: THEME.colors.textMuted,
    fontFamily: THEME.typography.fontMono,
    marginBottom: THEME.spacing.sm,
  },
  feedbackCard: {
    marginTop: THEME.spacing.md,
  },
  feedbackTitle: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: THEME.colors.accentEmerald,
    fontFamily: THEME.typography.fontMono,
  },
  feedbackSubtitle: {
    fontSize: 12,
    color: THEME.colors.textSecondary,
    marginTop: 4,
    marginBottom: THEME.spacing.md,
  },
  feedbackButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  feedButton: {
    flex: 1,
    paddingVertical: 10,
  },
  feedbackConfirmation: {
    marginTop: THEME.spacing.md,
    fontSize: 12,
    fontWeight: '600',
    color: THEME.colors.accentEmerald,
    textAlign: 'center',
    fontFamily: THEME.typography.fontMono,
  },
  anotherButton: {
    marginTop: THEME.spacing.lg,
  },
});
