export enum AppSection {
  DASHBOARD = 'dashboard',
  FINANCE = 'finance',
  COMMUNICATION = 'communication',
  LEGAL = 'legal',
  MENTOR = 'mentor'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface BudgetData {
  monthlyIncome: number;
  savings: number;
  weddingBudget: number;
  expectedMonthlyExpenses: number;
}

export interface ScriptScenario {
  title: string;
  description: string;
  category: 'family' | 'finance' | 'intimacy' | 'career';
}

export interface AssessmentScore {
  category: string;
  score: number; // 0-100
  fullMark: number;
}