import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Header } from '../components/Header';
import { THEME } from '../constants/theme';
import { GARMENT_PRESETS } from '../services/mockFitService';
import { BiometricProfile, GarmentPreset } from '../types';

interface ScanScreenProps {
  profile: BiometricProfile;
  selectedGarment: GarmentPreset;
  onSelectGarment: (garment: GarmentPreset) => void;
  onRunAnalysis: () => void;
  isAnalyzing: boolean;
}

export const ScanScreen: React.FC<ScanScreenProps> = ({
  profile,
  selectedGarment,
  onSelectGarment,
  onRunAnalysis,
  isAnalyzing,
}) => {
  const [activeTab, setActiveTab] = useState<'presets' | 'ocr'>('presets');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Header
        title="Fit Analysis"
        subtitle="Select a garment geometry profile or scan a care tag to analyze sizing."
        badge="MVP 1 • Ingestion"
      />

      {/* Mode Switcher */}
      <View style={styles.modeSwitcher}>
        <TouchableOpacity
          style={[styles.modeButton, activeTab === 'presets' && styles.modeButtonActive]}
          onPress={() => setActiveTab('presets')}
        >
          <Text
            style={[
              styles.modeButtonText,
              activeTab === 'presets' && styles.modeButtonTextActive,
            ]}
          >
            Garment Presets
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.modeButton, activeTab === 'ocr' && styles.modeButtonActive]}
          onPress={() => setActiveTab('ocr')}
        >
          <Text
            style={[
              styles.modeButtonText,
              activeTab === 'ocr' && styles.modeButtonTextActive,
            ]}
          >
            OCR Tag Scanner (Demo)
          </Text>
        </TouchableOpacity>
      </View>

      {/* Active Mode Content */}
      {activeTab === 'presets' ? (
        <View style={styles.presetsSection}>
          <Text style={styles.sectionHeader}>SELECT APPAREL SPECIFICATION</Text>
          {GARMENT_PRESETS.map((preset) => {
            const isSelected = preset.id === selectedGarment.id;
            return (
              <TouchableOpacity
                key={preset.id}
                activeOpacity={0.8}
                onPress={() => onSelectGarment(preset)}
              >
                <Card highlight={isSelected} style={styles.presetCard}>
                  <View style={styles.presetHeader}>
                    <Text style={styles.presetTitle}>{preset.title}</Text>
                    {isSelected ? (
                      <View style={styles.activePill}>
                        <Text style={styles.activePillText}>Selected</Text>
                      </View>
                    ) : null}
                  </View>
                  <Text style={styles.presetBrand}>{preset.brand}</Text>
                  <Text style={styles.presetFabric}>{preset.fabricSpec}</Text>

                  {/* Size Matrix Preview */}
                  <View style={styles.matrixRow}>
                    {(['S', 'M', 'L', 'XL'] as const).map((sz) => (
                      <View key={sz} style={styles.matrixCell}>
                        <Text style={styles.cellSize}>{sz}</Text>
                        <Text style={styles.cellDim}>{preset.matrix[sz].chest}"</Text>
                      </View>
                    ))}
                  </View>
                </Card>
              </TouchableOpacity>
            );
          })}
        </View>
      ) : (
        <Card style={styles.ocrCard}>
          <View style={styles.scannerViewport}>
            <View style={styles.scanLaser} />
            <Text style={styles.scannerText}>📷 Position Care Label / Size Chart within Frame</Text>
            <Text style={styles.scannerSubtext}>Tesseract OCR & OpenAI Vision Pipeline Mock</Text>
          </View>
          <Text style={styles.ocrInfo}>
            Optical character recognition extracts tabular chest/shoulder metrics and maps to normalized brand sizing schemas.
          </Text>
        </Card>
      )}

      {/* Target User Quick Glance */}
      <Card style={styles.userGlanceCard}>
        <Text style={styles.glanceTitle}>ACTIVE BIOMETRIC CONTEXT</Text>
        <Text style={styles.glanceData}>
          Chest: {profile.chest}"  |  Shoulder: {profile.shoulderWidth}"  |  Fit: {profile.fitPreference.toUpperCase()}
        </Text>
      </Card>

      <Button
        title={isAnalyzing ? 'Evaluating Dimensional Ease...' : 'Compute Personalized Fit'}
        onPress={onRunAnalysis}
        loading={isAnalyzing}
        style={styles.actionButton}
      />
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
  modeSwitcher: {
    flexDirection: 'row',
    marginHorizontal: THEME.spacing.lg,
    backgroundColor: THEME.colors.surface,
    borderRadius: THEME.radii.md,
    padding: 4,
    borderWidth: 1,
    borderColor: THEME.colors.surfaceBorder,
    marginBottom: THEME.spacing.lg,
  },
  modeButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: THEME.radii.sm,
  },
  modeButtonActive: {
    backgroundColor: THEME.colors.primary,
  },
  modeButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: THEME.colors.textSecondary,
  },
  modeButtonTextActive: {
    color: '#FFF',
  },
  presetsSection: {
    paddingHorizontal: THEME.spacing.lg,
  },
  sectionHeader: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: THEME.colors.primaryLight,
    fontFamily: THEME.typography.fontMono,
    marginBottom: THEME.spacing.sm,
  },
  presetCard: {
    marginBottom: THEME.spacing.md,
  },
  presetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  presetTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: THEME.colors.textPrimary,
    flex: 1,
  },
  activePill: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: THEME.radii.full,
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    borderWidth: 1,
    borderColor: THEME.colors.primaryLight,
  },
  activePillText: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.primaryLight,
  },
  presetBrand: {
    fontSize: 12,
    color: THEME.colors.accent,
    marginBottom: 2,
    fontWeight: '500',
  },
  presetFabric: {
    fontSize: 12,
    color: THEME.colors.textMuted,
    marginBottom: THEME.spacing.md,
  },
  matrixRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    borderRadius: THEME.radii.sm,
    padding: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  matrixCell: {
    alignItems: 'center',
  },
  cellSize: {
    fontSize: 11,
    fontWeight: '700',
    color: THEME.colors.textSecondary,
  },
  cellDim: {
    fontSize: 12,
    fontWeight: '600',
    color: THEME.colors.textPrimary,
    fontFamily: THEME.typography.fontMono,
    marginTop: 2,
  },
  ocrCard: {
    marginHorizontal: THEME.spacing.lg,
    alignItems: 'center',
  },
  scannerViewport: {
    width: '100%',
    height: 180,
    borderRadius: THEME.radii.md,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.3)',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  scanLaser: {
    width: '80%',
    height: 2,
    backgroundColor: THEME.colors.accent,
    marginBottom: 16,
  },
  scannerText: {
    fontSize: 13,
    fontWeight: '600',
    color: THEME.colors.textPrimary,
    textAlign: 'center',
  },
  scannerSubtext: {
    fontSize: 11,
    color: THEME.colors.accent,
    marginTop: 4,
    fontFamily: THEME.typography.fontMono,
  },
  ocrInfo: {
    fontSize: 12,
    color: THEME.colors.textMuted,
    marginTop: THEME.spacing.md,
    lineHeight: 18,
    textAlign: 'center',
  },
  userGlanceCard: {
    marginHorizontal: THEME.spacing.lg,
    marginVertical: THEME.spacing.md,
    padding: THEME.spacing.md,
  },
  glanceTitle: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: THEME.colors.textMuted,
    fontFamily: THEME.typography.fontMono,
    marginBottom: 4,
  },
  glanceData: {
    fontSize: 13,
    fontWeight: '600',
    color: THEME.colors.textPrimary,
    fontFamily: THEME.typography.fontMono,
  },
  actionButton: {
    marginHorizontal: THEME.spacing.lg,
    marginTop: THEME.spacing.sm,
  },
});
