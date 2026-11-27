export type UnitSystem = 'IMPERIAL' | 'METRIC';
export type FitPreference = 'tailored' | 'regular' | 'relaxed';

export interface BiometricProfile {
  chest: number; // inches or cm
  waist: number;
  shoulderWidth: number;
  height: number;
  unitSystem: UnitSystem;
  fitPreference: FitPreference;
}

export type GarmentCategory = 'HOODIE' | 'SHIRT' | 'OUTERWEAR';

export interface GarmentDimensions {
  chest: number;
  shoulder: number;
  length: number;
}

export interface GarmentPreset {
  id: string;
  title: string;
  brand: string;
  fabricSpec: string;
  category: GarmentCategory;
  matrix: Record<'S' | 'M' | 'L' | 'XL', GarmentDimensions>;
}

export interface DimensionAssessment {
  dimension: 'Chest' | 'Shoulder' | 'Length';
  userMeasurement: number;
  garmentMeasurement: number;
  ease: number; // positive = excess room, negative = tight
  status: 'Optimal' | 'Snug' | 'Relaxed';
  tensionPercent: number; // 0 - 100
}

export interface FitRecommendation {
  recommendedSize: 'S' | 'M' | 'L' | 'XL';
  confidenceScore: number; // 0 - 100
  summary: string;
  breakdown: DimensionAssessment[];
  alternativeSize?: {
    size: 'S' | 'M' | 'L' | 'XL';
    reason: string;
  };
}
