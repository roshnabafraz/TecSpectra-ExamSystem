import { Question } from "./types";
import { webDevelopmentQuestions } from "./web-development";
import { socialMediaMarketingQuestions } from "./social-media-marketing";
import { networkingQuestions } from "./networking";
import { cybersecurityQuestions } from "./cybersecurity";
import { dataScienceQuestions } from "./data-science";

export const questionBank: Record<string, Question[]> = {
  "web-development": webDevelopmentQuestions,
  "social-media-marketing": socialMediaMarketingQuestions,
  "networking": networkingQuestions,
  "cybersecurity": cybersecurityQuestions,
  "data-science": dataScienceQuestions,
};

export function getRandomQuestions(subjectId: string, count: number = 10): Question[] {
  const questions = questionBank[subjectId];
  if (!questions) return [];
  const shuffled = [...questions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}
