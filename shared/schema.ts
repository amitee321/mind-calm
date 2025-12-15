import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Questionnaire types
export interface QuestionnaireQuestion {
  id: number;
  text: string;
  category: "stress" | "anxiety" | "physical" | "social" | "work";
  options: {
    value: number;
    label: string;
  }[];
}

export interface QuestionnaireResponse {
  questionId: number;
  value: number;
}

export interface AssessmentResult {
  id: string;
  overallScore: number;
  stressLevel: "low" | "moderate" | "high" | "severe";
  categoryScores: {
    stress: number;
    anxiety: number;
    physical: number;
    social: number;
    work: number;
  };
  recommendations: string[];
}

export const insertAssessmentSchema = z.object({
  responses: z.array(z.object({
    questionId: z.number(),
    value: z.number().min(0).max(4),
  })),
});

export type InsertAssessment = z.infer<typeof insertAssessmentSchema>;

// Trivia types
export interface TriviaQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: "myths" | "coping" | "science" | "facts";
}

export interface TriviaAnswer {
  questionId: number;
  selectedAnswer: number;
  isCorrect: boolean;
}

export const submitTriviaAnswerSchema = z.object({
  questionId: z.number(),
  selectedAnswer: z.number().min(0).max(3),
});

export type SubmitTriviaAnswer = z.infer<typeof submitTriviaAnswerSchema>;
