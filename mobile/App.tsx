import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { THEME } from './src/constants/theme';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { ResultsScreen } from './src/screens/ResultsScreen';
import { ScanScreen } from './src/screens/ScanScreen';
import {
  calculateFitRecommendation,
  DEFAULT_BIOMETRICS,
  GARMENT_PRESETS,
} from './src/services/mockFitService';
import { BiometricProfile, FitRecommendation, GarmentPreset } from './src/types';

type TabKey = 'scan' | 'results' | 'profile';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('scan');
  const [profile, setProfile] = useState<BiometricProfile>(DEFAULT_BIOMETRICS);
  const [selectedGarment, setSelectedGarment] = useState<GarmentPreset>(
    GARMENT_PRESETS[0]
  );
  const [recommendation, setRecommendation] = useState<FitRecommendation>(() =>
    calculateFitRecommendation(DEFAULT_BIOMETRICS, GARMENT_PRESETS[0])
  );
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  const handleRunAnalysis = () => {
    setIsAnalyzing(true);
    // Simulate brief asynchronous processing pipeline
    setTimeout(() => {
      const res = calculateFitRecommendation(profile, selectedGarment);
      setRecommendation(res);
      setIsAnalyzing(false);
      setActiveTab('results');
    }, 700);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />

      {/* Screen Body */}
      <View style={styles.body}>
        {activeTab === 'scan' ? (
          <ScanScreen
            profile={profile}
            selectedGarment={selectedGarment}
            onSelectGarment={setSelectedGarment}
            onRunAnalysis={handleRunAnalysis}
            isAnalyzing={isAnalyzing}
          />
        ) : activeTab === 'results' ? (
          <ResultsScreen
            recommendation={recommendation}
            garment={selectedGarment}
            profile={profile}
            onScanAnother={() => setActiveTab('scan')}
          />
        ) : (
          <ProfileScreen profile={profile} onUpdateProfile={setProfile} />
        )}
      </View>

      {/* Modern Bottom Navigation Bar */}
      <View style={styles.navBar}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => setActiveTab('scan')}
        >
          <Text
            style={[
              styles.navText,
              activeTab === 'scan' && styles.navTextActive,
            ]}
          >
            🔍 Analyze
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => setActiveTab('results')}
        >
          <Text
            style={[
              styles.navText,
              activeTab === 'results' && styles.navTextActive,
            ]}
          >
            📊 Results
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => setActiveTab('profile')}
        >
          <Text
            style={[
              styles.navText,
              activeTab === 'profile' && styles.navTextActive,
            ]}
          >
            👤 Profile
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  body: {
    flex: 1,
  },
  navBar: {
    flexDirection: 'row',
    backgroundColor: THEME.colors.surface,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.surfaceBorder,
    paddingVertical: 12,
    paddingBottom: 24,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navText: {
    fontSize: 13,
    fontWeight: '600',
    color: THEME.colors.textMuted,
  },
  navTextActive: {
    color: THEME.colors.accent,
    fontWeight: '700',
  },
});
