export interface CompositionLayer {
  name: string;
  percentage: number; // Approximate percentage for visualization
  color: string;      // Tailwind class or hex color (e.g., bg-amber-800)
  materialType: 'liquid' | 'powder' | 'grain' | 'dense' | 'oil' | 'gas';
  description: string;
}

export interface Ingredient {
  id: string;
  name: string;
  purpose: string;
  plainExplanation: string;
  scientificExplanation: string;
  origin: 'natural' | 'synthetic' | 'derived';
  commonUses: string[];
  healthConsiderations: string;
  potentialAllergies: string[];
  environmentalImpact: string;
  interestingFact: string;
  materialRepresentation: {
    type: 'liquid' | 'powder' | 'grain' | 'solid-piece' | 'gel' | 'oil';
    color: string; // Tailwind class or custom hex (e.g., #8B4513)
    visualName: string; // e.g., "Cocoa beans", "Sugar crystals"
    count: number; // For rendering particle/objects count
  };
}

export interface MedicineDetails {
  activeIngredients: {
    name: string;
    dosage: string;
    purpose: string;
  }[];
  inactiveIngredients: string[];
  purpose: string;
  dosageInstructions: string;
  warnings: string[];
  sideEffects: string[];
  drugInteractions: string[];
  storageRecommendations: string;
}

export interface Product {
  id: string;
  brand: string;
  name: string;
  manufacturer: string;
  category: 'Food' | 'Drinks' | 'Medicine' | 'Supplements' | 'Skincare' | 'Cosmetics' | 'Haircare' | 'Cleaning products' | 'Household products' | 'Baby products' | 'Pet products' | 'Electronics';
  packageType: string;
  imageUrl?: string; // fallback visual representation
  overallTone: 'minimal' | 'warm' | 'technical' | 'playful';
  
  // Immersive visualization details
  ingredients: Ingredient[];
  compositionLayers: CompositionLayer[];
  medicineDetails?: MedicineDetails;
  
  // Nutrition facts if food/drink
  nutrition?: {
    calories?: number;
    fat?: string;
    saturatedFat?: string;
    sodium?: string;
    carbohydrates?: string;
    sugars?: string;
    protein?: string;
  };
}

export interface SavedCollection {
  id: string;
  name: string;
  description: string;
  productIds: string[];
}
