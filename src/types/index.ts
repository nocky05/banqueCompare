export type UserType = 'salarie' | 'etudiant' | 'entrepreneur' | 'fonctionnaire' | 'diaspora' | 'independant';
export type FamilyStatus = 'celibataire' | 'couple' | 'famille';

export interface UserProfile {
  type: UserType | null;
  age: number;
  revenus: number;
  situation: FamilyStatus | null;
  usages: string[];
  nbRetraits: number;
  objectifs: string[];
  email: string;
  acceptNewsletter: boolean;
  currentBankIdentifier?: string;
  userBankDetails?: UserBank;
}

export interface UserBank {
  name: string;
  monthlyFee: number;
  withdrawalFee: number;
  transferFee: number;
  otherFees: number;
  hasApp: boolean;
  hasWeb: boolean;
}

// Bank Types
export interface Bank {
  id: string;
  name: string;
  fullName: string;
  logo: string;
  score: number;
  monthlyCost: number;
  yearlyCost: number;
  features: string[];
  advantages: string[];
  disadvantages: string[];
  appRating: number;
  cardTypes: CardType[];
  fees: BankFees;
  services: BankServices;
  reviews: Review[];
  isRecommended?: boolean;
}

export interface CardType {
  name: string;
  monthlyFee: number;
  type: 'visa' | 'mastercard' | 'verve';
  level: 'classic' | 'gold' | 'platinum';
}

export interface BankFees {
  accountMaintenance: number;
  cardFee: number;
  withdrawalSameNetwork: number;
  withdrawalOtherNetwork: number;
  transferNational: number;
  transferInternational: number;
  cardPayment: number;
}

export interface BankServices {
  freeWithdrawalsPerMonth: number;
  customerServiceHours: string;
  hasMobileApp: boolean;
  hasOnlineBanking: boolean;
  hasSavingsAccount: boolean;
  hasLoanProducts: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  memberSince: string;
}

// Recommendation Types
export interface Recommendation {
  bank: Bank;
  score: number;
  monthlyCost: number;
  yearlyCost: number;
  savings: number;
  savingsPercentage: number;
  justification: string[];
  explanation: string;
}

// Comparison Types
export interface ComparisonItem {
  bank: Bank;
  selected: boolean;
}

// Chat Types
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

// FAQ Types
export interface FAQItem {
  question: string;
  answer: string;
}

// Stats Types
export interface PlatformStats {
  banksCount: number;
  usersCount: string;
  savingsTotal: string;
  averageRating: number;
}

// Form Step Types
export interface FormStep {
  id: number;
  title: string;
  description: string;
  isComplete: boolean;
}

// Credit Types 
// Using export type explicitly
export type CreditType = 'conso' | 'immobilier' | 'auto' | 'scolaire';

export interface CreditSimulation {
  type: CreditType;
  amount: number;
  duration: number; // in months
  interestRate: number;
  insuranceRate?: number;
}

export interface CreditResult {
  monthlyPayment: number;
  totalCost: number;
  totalInterest: number;
  totalInsurance: number;
  taeg: number;
  isEligible: boolean;
}

export interface BankCreditOffer {
  bankId: string;
  bankName: string;
  type: CreditType;
  rate: number;
  processingFees: number;
  advantages: string[];
  conditions: string[];
}
