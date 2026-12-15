export type DishType = 'pho' | 'banh_mi' | 'tra_sua' | 'goi_cuon' | 'ca_phe';

export type StationType = 'pho' | 'banh_mi' | 'tra_sua' | 'goi_cuon' | 'ca_phe';

export interface IngredientOption {
  id: string;
  name: string;
  vietnameseName: string;
  icon: string;
  color: string;
  category: 'base' | 'protein' | 'broth' | 'herb' | 'sauce' | 'topping' | 'liquid';
}

export interface DishRecipe {
  id: DishType;
  name: string;
  subtitle: string;
  basePrice: number;
  icon: string;
  prepTimeSeconds: number;
  description: string;
  requiredSteps: string[];
  defaultIngredients: string[];
}

export interface ActiveDishItem {
  id: string;
  dishType: DishType;
  addedIngredients: string[];
  currentStep: number;
  isReady: boolean;
  quality: number; // 0 to 100
  specialNote?: string;
}

export interface CustomerOrder {
  id: string;
  dishType: DishType;
  requiredIngredients: string[];
  specialRequest?: string;
  price: number;
}

export interface Customer {
  id: string;
  name: string;
  avatarType: 'student' | 'office' | 'elderly' | 'tourist' | 'reviewer';
  orders: CustomerOrder[];
  patience: number; // 0 to 100
  maxPatience: number;
  patienceDecayRate: number; // units per second
  greeting: string;
  satisfiedLine: string;
  impatientLine: string;
  tipMultiplier: number;
}

export interface UpgradeItem {
  id: string;
  name: string;
  description: string;
  cost: number;
  icon: string;
  level: number;
  maxLevel: number;
  category: 'speed' | 'patience' | 'value' | 'decor';
}

export type GameState = 'TITLE' | 'PLAYING' | 'PAUSED' | 'DAY_SUMMARY' | 'SHOP' | 'RECIPE_BOOK' | 'GAME_OVER';

export interface DayConfig {
  dayNumber: number;
  title: string;
  subtitle: string;
  targetRevenue: number;
  customerCount: number;
  durationSeconds: number;
  unlockedDishes: DishType[];
  rushMultiplier: number;
}

export interface DayStats {
  revenue: number;
  tips: number;
  customersServed: number;
  customersLost: number;
  perfectDishes: number;
  maxCombo: number;
}
