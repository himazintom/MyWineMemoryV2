/**
 * Type definitions for AddTastingRecord form components
 */

export interface VisualAnalysisData {
  color: string;
  clarity: string;
  viscosity: string;
}

export interface AromaAnalysisData {
  firstImpression: string;
  afterSwirling: string;
  aromaIntensity: number;
  aromaCategories: string[];
}

export interface TasteAnalysisData {
  attack: string;
  development: string;
  finish: string;
  finishLength: number;
}

export interface ComponentAnalysisData {
  acidity: number;
  tannins: number;
  sweetness: number;
  body: number;
  alcohol: number;
}

export interface EnvironmentalFactorsData {
  temperature: string;
  glassware: string;
  decantingTime: string;
}

export interface TastingRecordFormData {
  overallRating: number;
  notes: string;
  tastingDate: string;
  images: File[];
  drawingDataUrl: string;
  visualAnalysis: VisualAnalysisData;
  aromaAnalysis: AromaAnalysisData;
  tasteAnalysis: TasteAnalysisData;
  componentAnalysis: ComponentAnalysisData;
  environmentalFactors: EnvironmentalFactorsData;
  foodPairings: string;
  personalNotes: string;
  referenceUrls: string[];
  purchaseLocation: string;
  price: number | undefined;
  isPublic: boolean;
}

export type NestedFormSection =
  | 'visualAnalysis'
  | 'aromaAnalysis'
  | 'tasteAnalysis'
  | 'componentAnalysis'
  | 'environmentalFactors';

export interface NestedInputChangeHandler {
  (section: NestedFormSection, field: string, value: string | number): void;
}
