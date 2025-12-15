import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertAssessmentSchema, submitTriviaAnswerSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Get all trivia questions
  app.get("/api/trivia", async (_req, res) => {
    try {
      const questions = await storage.getTriviaQuestions();
      // Return questions without the correct answers for security
      const safeQuestions = questions.map(({ correctAnswer, explanation, ...rest }) => rest);
      res.json(safeQuestions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch trivia questions" });
    }
  });

  // Check trivia answer
  app.post("/api/trivia/check", async (req, res) => {
    try {
      const parsed = submitTriviaAnswerSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid request body" });
      }

      const { questionId, selectedAnswer } = parsed.data;
      const result = await storage.checkTriviaAnswer(questionId, selectedAnswer);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: "Failed to check answer" });
    }
  });

  // Submit assessment and calculate results
  app.post("/api/assessment", async (req, res) => {
    try {
      const parsed = insertAssessmentSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid request body" });
      }

      const { responses } = parsed.data;
      
      // Calculate scores
      const categoryTotals: Record<string, { sum: number; count: number }> = {
        stress: { sum: 0, count: 0 },
        anxiety: { sum: 0, count: 0 },
        physical: { sum: 0, count: 0 },
        social: { sum: 0, count: 0 },
        work: { sum: 0, count: 0 },
      };

      // Map question IDs to categories
      const questionCategories: Record<number, string> = {
        1: "stress",
        2: "anxiety",
        3: "physical",
        4: "social",
        5: "work",
        6: "physical",
        7: "anxiety",
        8: "work",
        9: "social",
        10: "stress",
        11: "anxiety",
        12: "physical",
        13: "work",
        14: "social",
        15: "stress",
      };

      responses.forEach((response) => {
        const category = questionCategories[response.questionId];
        if (category) {
          categoryTotals[category].sum += response.value;
          categoryTotals[category].count += 1;
        }
      });

      const categoryScores = {
        stress: Math.round((categoryTotals.stress.sum / (categoryTotals.stress.count * 4)) * 100) || 0,
        anxiety: Math.round((categoryTotals.anxiety.sum / (categoryTotals.anxiety.count * 4)) * 100) || 0,
        physical: Math.round((categoryTotals.physical.sum / (categoryTotals.physical.count * 4)) * 100) || 0,
        social: Math.round((categoryTotals.social.sum / (categoryTotals.social.count * 4)) * 100) || 0,
        work: Math.round((categoryTotals.work.sum / (categoryTotals.work.count * 4)) * 100) || 0,
      };

      const overallScore = Math.round(
        (categoryScores.stress + categoryScores.anxiety + categoryScores.physical + categoryScores.social + categoryScores.work) / 5
      );

      let stressLevel: "low" | "moderate" | "high" | "severe";
      if (overallScore <= 25) {
        stressLevel = "low";
      } else if (overallScore <= 50) {
        stressLevel = "moderate";
      } else if (overallScore <= 75) {
        stressLevel = "high";
      } else {
        stressLevel = "severe";
      }

      const recommendations: string[] = [];

      if (categoryScores.stress > 50) {
        recommendations.push("Consider practicing daily relaxation techniques like deep breathing or progressive muscle relaxation.");
      }
      if (categoryScores.anxiety > 50) {
        recommendations.push("Try grounding exercises when you feel anxious - focus on 5 things you can see, 4 you can touch, 3 you can hear.");
      }
      if (categoryScores.physical > 50) {
        recommendations.push("Regular physical exercise can help reduce physical symptoms of stress. Aim for at least 30 minutes of moderate activity daily.");
      }
      if (categoryScores.social > 50) {
        recommendations.push("Start with small social interactions and gradually increase. Remember, most people are focused on themselves, not judging you.");
      }
      if (categoryScores.work > 50) {
        recommendations.push("Set clear boundaries between work and personal time. Consider time-blocking techniques to manage workload.");
      }

      if (recommendations.length === 0) {
        recommendations.push("Great job managing your stress! Continue your healthy habits and self-care routines.");
      }

      if (overallScore > 60) {
        recommendations.push("Consider speaking with a mental health professional for additional support and personalized strategies.");
      }

      const result = await storage.saveAssessmentResult({
        overallScore,
        stressLevel,
        categoryScores,
        recommendations,
      });

      res.json(result);
    } catch (error) {
      res.status(500).json({ error: "Failed to submit assessment" });
    }
  });

  // Get assessment result by ID
  app.get("/api/assessment/:id", async (req, res) => {
    try {
      const result = await storage.getAssessmentResult(req.params.id);
      if (!result) {
        return res.status(404).json({ error: "Assessment not found" });
      }
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch assessment" });
    }
  });

  return httpServer;
}
