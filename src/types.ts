export interface GymClass {
  id: string;
  name: string;
  category: 'Combat' | 'Conditioning' | 'Strength' | 'Specialized';
  description: string;
  intensity: 'High' | 'Very High' | 'All Levels' | 'Extreme';
  iconName: string;
  features: string[];
  scheduleHighlights: string;
  targetGoals: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface RuleItem {
  id: string;
  title: string;
  description: string;
  category: 'Etiquette' | 'Safety' | 'Gear' | 'Community';
}

export interface ScheduleSlot {
  day: string;
  time: string;
  className: string;
  coach: string;
  category: string;
}

export interface BookingData {
  name: string;
  phone: string;
  email?: string;
  selectedClass: string;
  preferredDate: string;
  preferredSlot: string;
  fitnessGoal: string;
  experienceLevel: string;
}
