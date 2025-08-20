export interface Question {
  id: number;
  text: string;
  category: string;
  answered?: boolean;
  response?: boolean;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  questions: Question[];
  completed: boolean;
}

export interface AssessmentResult {
  score: number;
  totalQuestions: number;
  percentage: number;
  recommendation: string;
}

export const getRecommendation = (percentage: number): string => {
  if (percentage >= 87) {
    return "Your API meets most design, NFR, REST, security, and engineering standards.";
  } else if (percentage >= 67) {
    return "Your API meets most standards, but some areas need improvement.";
  } else if (percentage >= 49) {
    return "Your API covers basics but has critical gaps that need to be addressed.";
  } else {
    return "Your API lacks key standards. We recommend prioritizing major improvements.";
  }
};
