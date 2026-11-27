import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Header } from '../components/Header';
import { THEME } from '../constants/theme';
import { BiometricProfile, FitPreference, UnitSystem } from '../types';

interface ProfileScreenProps {
  profile: BiometricProfile;
  onUpdateProfile: (updated: BiometricProfile) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  profile,
  onUpdateProfile,
}) => {
  const [chest, setChest] = useState<string>(profile.chest.toString());
  const [waist, setWaist] = useState<string>(profile.waist.toString());
  const [shoulder, setShoulder] = useState<string>(profile.shoulderWidth.toString());
  const [height, setHeight] = useState<string>(profile.height.toString());
  const [unitSystem, setUnitSystem] = useState<UnitSystem>(profile.unitSystem);
  const [preference, setPreference] = useState<FitPreference>(profile.fitPreference);
  const [savedNotice, setSavedNotice] = useState<boolean>(false);

  const handleSave = () => {
    onUpdateProfile({
      chest: parseFloat(chest) || profile.chest,
      waist: parseFloat(waist) || profile.waist,
      shoulderWidth: parseFloat(shoulder) || profile.shoulderWidth,
      height: parseFloat(height) || profile.height,
      unitSystem,
      fitPreference: preference,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const unitLabel = unitSystem === 'IMPERIAL' ? 'inches' : 'cm';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Header
        title="My Biometrics"
        subtitle="Calibrate your personal dimensions to ensure consistent size recommendations."
        badge="Profile Store"
      />

      <View style={styles.section}>
        {/* Unit Toggle */}
        <Card style={styles.card}>
          <Text style={styles.fieldLabel}>MEASUREMENT SYSTEM</Text>
          <View style={styles.toggleRow}>
            {(['IMPERIAL', 'METRIC'] as const).map((sys) => (
              <TouchableOpacity
                key={sys}
                onPress={() => setUnitSystem(sys)}
                style={[
                  styles.toggleButton,
                  unitSystem === sys && styles.toggleButtonActive,
                ]}
              >
                <Text
                  style={[
                    styles.toggleText,
                    unitSystem === sys && styles.toggleTextActive,
                  ]}
                >
                  {sys === 'IMPERIAL' ? 'Imperial (Inches / lbs)' : 'Metric (Centimeters / kg)'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        {/* Inputs */}
        <Card style={styles.card}>
          <Text style={styles.fieldLabel}>BODY DIMENSIONS ({unitLabel.toUpperCase()})</Text>

          <View style={styles.inputRow}>
            <View style={styles.inputCol}>
              <Text style={styles.inputLabel}>Chest Circumference</Text>
              <TextInput
                style={styles.textInput}
                keyboardType="numeric"
                value={chest}
                onChangeText={setChest}
                placeholderTextColor={THEME.colors.textMuted}
              />
            </View>
            <View style={styles.inputCol}>
              <Text style={styles.inputLabel}>Shoulder Width</Text>
              <TextInput
                style={styles.textInput}
                keyboardType="numeric"
                value={shoulder}
                onChangeText={setShoulder}
                placeholderTextColor={THEME.colors.textMuted}
              />
            </View>
          </View>

          <View style={styles.inputRow}>
            <View style={styles.inputCol}>
              <Text style={styles.inputLabel}>Natural Waist</Text>
              <TextInput
                style={styles.textInput}
                keyboardType="numeric"
                value={waist}
                onChangeText={setWaist}
                placeholderTextColor={THEME.colors.textMuted}
              />
            </View>
            <View style={styles.inputCol}>
              <Text style={styles.inputLabel}>Height</Text>
              <TextInput
                style={styles.textInput}
                keyboardType="numeric"
                value={height}
                onChangeText={setHeight}
                placeholderTextColor={THEME.colors.textMuted}
              />
            </View>
          </View>
        </Card>

        {/* Fit Preference */}
        <Card style={styles.card}>
          <Text style={styles.fieldLabel}>PREFERRED SILHOUETTE EASE</Text>
          <View style={styles.preferenceRow}>
            {(['tailored', 'regular', 'relaxed'] as const).map((pref) => {
              const isSelected = preference === pref;
              return (
                <TouchableOpacity
                  key={pref}
                  onPress={() => setPreference(pref)}
                  style={[
                    styles.prefButton,
                    isSelected && styles.prefButtonActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.prefButtonText,
                      isSelected && styles.prefButtonTextActive,
                    ]}
                  >
                    {pref.charAt(0).toUpperCase() + pref.slice(1)}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </Card>

        <Button
          title={savedNotice ? '✓ Profile Synchronized' : 'Save Biometric Profile'}
          onPress={handleSave}
          variant={savedNotice ? 'secondary' : 'primary'}
          style={styles.saveButton}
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
  card: {
    marginBottom: THEME.spacing.md,
  },
  fieldLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: THEME.colors.primaryLight,
    fontFamily: THEME.typography.fontMono,
    marginBottom: THEME.spacing.sm,
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 8,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: THEME.radii.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  toggleButtonActive: {
    backgroundColor: THEME.colors.primary,
    borderColor: THEME.colors.primaryLight,
  },
  toggleText: {
    fontSize: 11,
    fontWeight: '600',
    color: THEME.colors.textSecondary,
    textAlign: 'center',
  },
  toggleTextActive: {
    color: '#FFF',
  },
  inputRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  inputCol: {
    flex: 1,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: THEME.colors.textSecondary,
    marginBottom: 6,
  },
  textInput: {
    backgroundColor: THEME.colors.surfaceElevated,
    borderRadius: THEME.radii.sm,
    borderWidth: 1,
    borderColor: THEME.colors.surfaceBorder,
    color: THEME.colors.textPrimary,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    fontWeight: '600',
    fontFamily: THEME.typography.fontMono,
  },
  preferenceRow: {
    flexDirection: 'row',
    gap: 8,
  },
  prefButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: THEME.radii.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  prefButtonActive: {
    backgroundColor: 'rgba(56, 189, 248, 0.15)',
    borderColor: THEME.colors.accent,
  },
  prefButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: THEME.colors.textSecondary,
  },
  prefButtonTextActive: {
    color: THEME.colors.accent,
    fontWeight: '700',
  },
  saveButton: {
    marginTop: THEME.spacing.md,
  },
});
