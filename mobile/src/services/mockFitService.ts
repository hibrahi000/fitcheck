import {
  BiometricProfile,
  DimensionAssessment,
  FitRecommendation,
  GarmentPreset,
} from '../types';

export const DEFAULT_BIOMETRICS: BiometricProfile = {
  chest: 40,
  waist: 32,
  shoulderWidth: 18.5,
  height: 70,
  unitSystem: 'IMPERIAL',
  fitPreference: 'regular',
};

export const GARMENT_PRESETS: GarmentPreset[] = [
  {
    id: 'heavyweight-hoodie',
    title: 'Heavyweight Boxy Hoodie (480gsm)',
    brand: 'Streetwear Geometry Spec',
    fabricSpec: '100% Combed Cotton Fleece • 2.5% Shrinkage',
    category: 'HOODIE',
    matrix: {
      S: { chest: 44, shoulder: 20.8, length: 26.5 },
      M: { chest: 46.5, shoulder: 21.8, length: 27.5 },
      L: { chest: 49, shoulder: 22.8, length: 28.7 },
      XL: { chest: 51.5, shoulder: 23.8, length: 30 },
    },
  },
  {
    id: 'oxford-shirt',
    title: 'Tailored Oxford Button-Down',
    brand: 'Classic Menswear Standard',
    fabricSpec: '2-Ply Pinpoint Oxford Cotton • Zero Stretch',
    category: 'SHIRT',
    matrix: {
      S: { chest: 40.2, shoulder: 17.5, length: 29.1 },
      M: { chest: 42.5, shoulder: 18.3, length: 29.9 },
      L: { chest: 45.2, shoulder: 19.1, length: 30.7 },
      XL: { chest: 48, shoulder: 19.9, length: 31.5 },
    },
  },
  {
    id: 'utility-jacket',
    title: 'Tapered Technical Utility Jacket',
    brand: 'Articulated Outerwear Spec',
    fabricSpec: '3-Layer Stretch Ripstop • DWR Waterproofing',
    category: 'OUTERWEAR',
    matrix: {
      S: { chest: 41.7, shoulder: 18.1, length: 26.8 },
      M: { chest: 44.1, shoulder: 18.9, length: 27.8 },
      L: { chest: 46.8, shoulder: 19.7, length: 28.7 },
      XL: { chest: 49.6, shoulder: 20.5, length: 29.7 },
    },
  },
];

/**
 * Pure deterministic fit calculation engine.
 * Computes dimensional ease vectors across Chest, Shoulder, and Length
 * and evaluates optimal garment size based on user biometric tolerances.
 */
export const calculateFitRecommendation = (
  profile: BiometricProfile,
  garment: GarmentPreset
): FitRecommendation => {
  // Convert cm to inches if metric is used
  const isMetric = profile.unitSystem === 'METRIC';
  const chestInches = isMetric ? profile.chest / 2.54 : profile.chest;
  const shoulderInches = isMetric ? profile.shoulderWidth / 2.54 : profile.shoulderWidth;
  const heightInches = isMetric ? profile.height / 2.54 : profile.height;

  // Target ease allowance based on preference
  const targetEase =
    profile.fitPreference === 'tailored'
      ? 2.5
      : profile.fitPreference === 'regular'
      ? 4.5
      : 6.5;

  const targetGarmentChest = chestInches + targetEase;
  const sizes: ('S' | 'M' | 'L' | 'XL')[] = ['S', 'M', 'L', 'XL'];

  let bestSize: 'S' | 'M' | 'L' | 'XL' = 'M';
  let minPenalty = Infinity;

  sizes.forEach((size) => {
    const spec = garment.matrix[size];
    const chestDiff = Math.abs(spec.chest - targetGarmentChest);
    const shoulderDiff = Math.abs(spec.shoulder - (shoulderInches + targetEase * 0.25)) * 1.5;
    const expectedLength = heightInches * 0.4;
    const lengthDiff = Math.abs(spec.length - expectedLength);

    const totalPenalty = chestDiff + shoulderDiff + lengthDiff;
    if (totalPenalty < minPenalty) {
      minPenalty = totalPenalty;
      bestSize = size;
    }
  });

  const chosenSpec = garment.matrix[bestSize];
  const chestEase = chosenSpec.chest - chestInches;
  const shoulderEase = chosenSpec.shoulder - shoulderInches;
  const expectedLength = heightInches * 0.4;
  const lengthEase = chosenSpec.length - expectedLength;

  const confidenceScore = Math.max(88, Math.min(98, Math.round(98 - minPenalty * 1.8)));

  const breakdown: DimensionAssessment[] = [
    {
      dimension: 'Chest',
      userMeasurement: +(isMetric ? profile.chest : chestInches).toFixed(1),
      garmentMeasurement: +(isMetric ? chosenSpec.chest * 2.54 : chosenSpec.chest).toFixed(1),
      ease: +(isMetric ? chestEase * 2.54 : chestEase).toFixed(1),
      status: chestEase < 2 ? 'Snug' : chestEase > 6 ? 'Relaxed' : 'Optimal',
      tensionPercent: Math.min(95, Math.max(30, Math.round(100 - chestEase * 7))),
    },
    {
      dimension: 'Shoulder',
      userMeasurement: +(isMetric ? profile.shoulderWidth : shoulderInches).toFixed(1),
      garmentMeasurement: +(isMetric ? chosenSpec.shoulder * 2.54 : chosenSpec.shoulder).toFixed(1),
      ease: +(isMetric ? shoulderEase * 2.54 : shoulderEase).toFixed(1),
      status: shoulderEase < 1 ? 'Snug' : shoulderEase > 3.5 ? 'Relaxed' : 'Optimal',
      tensionPercent: Math.min(95, Math.max(35, Math.round(100 - shoulderEase * 12))),
    },
    {
      dimension: 'Length',
      userMeasurement: +(isMetric ? profile.height : heightInches).toFixed(1),
      garmentMeasurement: +(isMetric ? chosenSpec.length * 2.54 : chosenSpec.length).toFixed(1),
      ease: +(isMetric ? lengthEase * 2.54 : lengthEase).toFixed(1),
      status: lengthEase < 1 ? 'Snug' : lengthEase > 3.5 ? 'Relaxed' : 'Optimal',
      tensionPercent: Math.min(90, Math.max(40, Math.round(100 - lengthEase * 10))),
    },
  ];

  const alternativeSize =
    bestSize === 'M'
      ? {
          size: 'L' as const,
          reason: 'For an exaggerated drape with +2.5" extra chest volume',
        }
      : bestSize === 'L'
      ? {
          size: 'M' as const,
          reason: 'For a closer tailored silhouette with -2.5" chest volume',
        }
      : undefined;

  return {
    recommendedSize: bestSize,
    confidenceScore,
    summary: `Size ${bestSize} provides the ideal ${profile.fitPreference} silhouette with +${chestEase.toFixed(1)}" chest ease.`,
    breakdown,
    alternativeSize,
  };
};
