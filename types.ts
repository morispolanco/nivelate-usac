
export interface Unit {
  id: string;
  title: string;
  description: string;
  theory: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  units: Unit[];
}

export interface User {
  id: string;
  email: string;
  // In a real app, you would have more fields like name, avatar_url, etc.
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

// Changed from an interface with an index signature to a type alias with Record.
// This is functionally equivalent but helps TypeScript's compiler avoid
// "excessively deep type instantiation" errors with complex libraries like Supabase.
export type UserProgress = Record<string, {
  completed: boolean;
  quizScore: number | null;
}>;
