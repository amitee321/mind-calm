import { type User, type InsertUser, type AssessmentResult, type TriviaQuestion, type TriviaAnswer } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  saveAssessmentResult(result: Omit<AssessmentResult, 'id'>): Promise<AssessmentResult>;
  getAssessmentResult(id: string): Promise<AssessmentResult | undefined>;
  getTriviaQuestions(): Promise<TriviaQuestion[]>;
  checkTriviaAnswer(questionId: number, selectedAnswer: number): Promise<{ isCorrect: boolean; explanation: string }>;
}

const triviaQuestions: TriviaQuestion[] = [
  {
    id: 1,
    question: "What is the 'fight or flight' response?",
    options: [
      "A type of anxiety disorder",
      "The body's natural reaction to perceived threats",
      "A breathing technique",
      "A form of meditation"
    ],
    correctAnswer: 1,
    explanation: "The fight or flight response is an automatic physiological reaction to a perceived threat. It prepares your body to either confront or flee from danger by releasing stress hormones like adrenaline and cortisol.",
    category: "science"
  },
  {
    id: 2,
    question: "Which hormone is primarily responsible for the stress response?",
    options: [
      "Serotonin",
      "Dopamine",
      "Cortisol",
      "Melatonin"
    ],
    correctAnswer: 2,
    explanation: "Cortisol is known as the 'stress hormone' because it's released in response to stress and low blood-glucose concentration. While helpful in short bursts, prolonged high cortisol levels can have negative health effects.",
    category: "science"
  },
  {
    id: 3,
    question: "True or False: Stress is always harmful to your health.",
    options: [
      "True - all stress is bad",
      "False - some stress can be beneficial",
      "True - stress always leads to illness",
      "False - stress has no effect on health"
    ],
    correctAnswer: 1,
    explanation: "Not all stress is harmful! 'Eustress' or positive stress can motivate you, help you focus, and enhance performance. The key is managing stress levels and recovery time.",
    category: "myths"
  },
  {
    id: 4,
    question: "Which of these is an effective coping strategy for anxiety?",
    options: [
      "Avoiding all anxiety-triggering situations",
      "Consuming more caffeine for energy",
      "Practicing deep breathing exercises",
      "Ignoring anxious thoughts completely"
    ],
    correctAnswer: 2,
    explanation: "Deep breathing activates the parasympathetic nervous system, which helps calm the body's stress response. It's a proven technique that can be used anywhere, anytime.",
    category: "coping"
  },
  {
    id: 5,
    question: "What percentage of adults report experiencing significant stress?",
    options: [
      "About 25%",
      "About 50%",
      "About 75%",
      "About 90%"
    ],
    correctAnswer: 2,
    explanation: "Studies show that approximately 75% of adults report experiencing moderate to high levels of stress. This highlights how common stress is in modern life and the importance of learning healthy coping mechanisms.",
    category: "facts"
  },
  {
    id: 6,
    question: "Which physical activity has been shown to reduce anxiety symptoms?",
    options: [
      "Only intense cardio workouts",
      "Only yoga and stretching",
      "Any form of regular exercise",
      "Exercise doesn't affect anxiety"
    ],
    correctAnswer: 2,
    explanation: "Research shows that virtually any form of regular physical activity can help reduce anxiety. Exercise releases endorphins, improves sleep, and provides a healthy distraction from worries.",
    category: "coping"
  },
  {
    id: 7,
    question: "What is 'mindfulness'?",
    options: [
      "Thinking about the future constantly",
      "Focusing on past events",
      "Being present and aware in the current moment",
      "Trying to control your thoughts"
    ],
    correctAnswer: 2,
    explanation: "Mindfulness is the practice of purposely focusing your attention on the present moment and accepting it without judgment. It's been shown to reduce stress, anxiety, and depression.",
    category: "coping"
  },
  {
    id: 8,
    question: "How does chronic stress affect the immune system?",
    options: [
      "It has no effect on immunity",
      "It strengthens the immune system",
      "It can weaken the immune system",
      "It only affects mental health, not physical"
    ],
    correctAnswer: 2,
    explanation: "Chronic stress can suppress the immune system, making you more susceptible to infections and slowing down healing. This is why stress management is crucial for overall health.",
    category: "science"
  },
  {
    id: 9,
    question: "What is 'social anxiety disorder'?",
    options: [
      "Disliking social media",
      "Intense fear of being judged or embarrassed in social situations",
      "Not having many friends",
      "Being naturally introverted"
    ],
    correctAnswer: 1,
    explanation: "Social anxiety disorder involves intense, persistent fear of being watched and judged by others. It goes beyond shyness and can significantly impact daily activities and relationships.",
    category: "facts"
  },
  {
    id: 10,
    question: "Which of these is a physical symptom of anxiety?",
    options: [
      "Improved concentration",
      "Slower heart rate",
      "Muscle tension and headaches",
      "Increased appetite only"
    ],
    correctAnswer: 2,
    explanation: "Anxiety often manifests physically through muscle tension, headaches, rapid heartbeat, sweating, and digestive issues. Recognizing these symptoms can help you address anxiety earlier.",
    category: "facts"
  },
  {
    id: 11,
    question: "True or False: You can 'cure' anxiety completely.",
    options: [
      "True - anxiety can be eliminated entirely",
      "False - but it can be effectively managed",
      "True - with the right medication",
      "False - anxiety will always be severe"
    ],
    correctAnswer: 1,
    explanation: "While anxiety may not be completely 'cured,' it can be effectively managed through therapy, lifestyle changes, and sometimes medication. Many people with anxiety disorders lead fulfilling, successful lives.",
    category: "myths"
  },
  {
    id: 12,
    question: "What is the recommended amount of sleep for optimal stress management?",
    options: [
      "4-5 hours",
      "5-6 hours",
      "7-9 hours",
      "10+ hours"
    ],
    correctAnswer: 2,
    explanation: "Adults need 7-9 hours of quality sleep for optimal health and stress management. Poor sleep can increase stress hormones and make it harder to cope with daily challenges.",
    category: "coping"
  },
  {
    id: 13,
    question: "Which of these foods can help reduce stress?",
    options: [
      "Processed sugary snacks",
      "Foods high in caffeine",
      "Foods rich in omega-3 fatty acids",
      "Alcohol"
    ],
    correctAnswer: 2,
    explanation: "Omega-3 fatty acids found in fish, walnuts, and flaxseeds have been shown to reduce stress hormones and may help ease symptoms of anxiety and depression.",
    category: "coping"
  },
  {
    id: 14,
    question: "What is 'progressive muscle relaxation'?",
    options: [
      "A type of intense workout",
      "Tensing and relaxing muscle groups systematically",
      "A massage technique",
      "A form of physical therapy"
    ],
    correctAnswer: 1,
    explanation: "Progressive muscle relaxation involves systematically tensing and then releasing different muscle groups. This technique helps reduce physical tension and promotes relaxation throughout the body.",
    category: "coping"
  },
  {
    id: 15,
    question: "True or False: Only 'weak' people experience anxiety.",
    options: [
      "True - strong people don't get anxious",
      "False - anxiety affects people of all strengths and backgrounds",
      "True - anxiety shows lack of mental toughness",
      "False - but only certain personality types"
    ],
    correctAnswer: 1,
    explanation: "This is a harmful myth. Anxiety is a normal human emotion that affects people regardless of their strength, success, or background. Even high-achieving individuals experience anxiety.",
    category: "myths"
  }
];

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private assessmentResults: Map<string, AssessmentResult>;

  constructor() {
    this.users = new Map();
    this.assessmentResults = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async saveAssessmentResult(result: Omit<AssessmentResult, 'id'>): Promise<AssessmentResult> {
    const id = randomUUID();
    const fullResult: AssessmentResult = { ...result, id };
    this.assessmentResults.set(id, fullResult);
    return fullResult;
  }

  async getAssessmentResult(id: string): Promise<AssessmentResult | undefined> {
    return this.assessmentResults.get(id);
  }

  async getTriviaQuestions(): Promise<TriviaQuestion[]> {
    return triviaQuestions;
  }

  async checkTriviaAnswer(questionId: number, selectedAnswer: number): Promise<{ isCorrect: boolean; explanation: string }> {
    const question = triviaQuestions.find(q => q.id === questionId);
    if (!question) {
      return { isCorrect: false, explanation: "Question not found" };
    }
    return {
      isCorrect: selectedAnswer === question.correctAnswer,
      explanation: question.explanation
    };
  }
}

export const storage = new MemStorage();
