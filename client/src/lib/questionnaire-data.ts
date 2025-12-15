import type { QuestionnaireQuestion } from "@shared/schema";

export const questionnaireQuestions: QuestionnaireQuestion[] = [
  {
    id: 1,
    text: "How often do you feel overwhelmed by your daily responsibilities?",
    category: "stress",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Rarely" },
      { value: 2, label: "Sometimes" },
      { value: 3, label: "Often" },
      { value: 4, label: "Always" },
    ],
  },
  {
    id: 2,
    text: "How often do you experience racing thoughts or have trouble quieting your mind?",
    category: "anxiety",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Rarely" },
      { value: 2, label: "Sometimes" },
      { value: 3, label: "Often" },
      { value: 4, label: "Always" },
    ],
  },
  {
    id: 3,
    text: "How often do you have difficulty falling asleep or staying asleep?",
    category: "physical",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Rarely" },
      { value: 2, label: "Sometimes" },
      { value: 3, label: "Often" },
      { value: 4, label: "Always" },
    ],
  },
  {
    id: 4,
    text: "How often do you feel nervous in social situations?",
    category: "social",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Rarely" },
      { value: 2, label: "Sometimes" },
      { value: 3, label: "Often" },
      { value: 4, label: "Always" },
    ],
  },
  {
    id: 5,
    text: "How often do you feel stressed about work or career-related matters?",
    category: "work",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Rarely" },
      { value: 2, label: "Sometimes" },
      { value: 3, label: "Often" },
      { value: 4, label: "Always" },
    ],
  },
  {
    id: 6,
    text: "How often do you experience physical symptoms like headaches, muscle tension, or stomach issues related to stress?",
    category: "physical",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Rarely" },
      { value: 2, label: "Sometimes" },
      { value: 3, label: "Often" },
      { value: 4, label: "Always" },
    ],
  },
  {
    id: 7,
    text: "How often do you avoid situations that make you anxious?",
    category: "anxiety",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Rarely" },
      { value: 2, label: "Sometimes" },
      { value: 3, label: "Often" },
      { value: 4, label: "Always" },
    ],
  },
  {
    id: 8,
    text: "How often do you feel pressure to meet deadlines or expectations?",
    category: "work",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Rarely" },
      { value: 2, label: "Sometimes" },
      { value: 3, label: "Often" },
      { value: 4, label: "Always" },
    ],
  },
  {
    id: 9,
    text: "How often do you worry about what others think of you?",
    category: "social",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Rarely" },
      { value: 2, label: "Sometimes" },
      { value: 3, label: "Often" },
      { value: 4, label: "Always" },
    ],
  },
  {
    id: 10,
    text: "How often do you feel unable to cope with your current stress levels?",
    category: "stress",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Rarely" },
      { value: 2, label: "Sometimes" },
      { value: 3, label: "Often" },
      { value: 4, label: "Always" },
    ],
  },
  {
    id: 11,
    text: "How often do you experience sudden feelings of panic or fear?",
    category: "anxiety",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Rarely" },
      { value: 2, label: "Sometimes" },
      { value: 3, label: "Often" },
      { value: 4, label: "Always" },
    ],
  },
  {
    id: 12,
    text: "How often do you feel your heart racing or experience shortness of breath when stressed?",
    category: "physical",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Rarely" },
      { value: 2, label: "Sometimes" },
      { value: 3, label: "Often" },
      { value: 4, label: "Always" },
    ],
  },
  {
    id: 13,
    text: "How often do you struggle to balance work and personal life?",
    category: "work",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Rarely" },
      { value: 2, label: "Sometimes" },
      { value: 3, label: "Often" },
      { value: 4, label: "Always" },
    ],
  },
  {
    id: 14,
    text: "How often do you feel uncomfortable speaking up in groups?",
    category: "social",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Rarely" },
      { value: 2, label: "Sometimes" },
      { value: 3, label: "Often" },
      { value: 4, label: "Always" },
    ],
  },
  {
    id: 15,
    text: "How often do you feel emotionally drained at the end of the day?",
    category: "stress",
    options: [
      { value: 0, label: "Never" },
      { value: 1, label: "Rarely" },
      { value: 2, label: "Sometimes" },
      { value: 3, label: "Often" },
      { value: 4, label: "Always" },
    ],
  },
];

export function calculateResults(responses: { questionId: number; value: number }[]): {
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
} {
  const categoryTotals: Record<string, { sum: number; count: number }> = {
    stress: { sum: 0, count: 0 },
    anxiety: { sum: 0, count: 0 },
    physical: { sum: 0, count: 0 },
    social: { sum: 0, count: 0 },
    work: { sum: 0, count: 0 },
  };

  responses.forEach((response) => {
    const question = questionnaireQuestions.find((q) => q.id === response.questionId);
    if (question) {
      categoryTotals[question.category].sum += response.value;
      categoryTotals[question.category].count += 1;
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

  return {
    overallScore,
    stressLevel,
    categoryScores,
    recommendations,
  };
}
