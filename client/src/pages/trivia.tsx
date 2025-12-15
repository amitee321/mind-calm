import { useState, useCallback } from "react";
import { Brain, CheckCircle2, XCircle, Trophy, RefreshCw, Sparkles, BookOpen, Beaker, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { triviaQuestions } from "@/lib/trivia-data";
import type { TriviaAnswer } from "@shared/schema";

type CategoryFilter = "all" | "myths" | "coping" | "science" | "facts";

export default function Trivia() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<TriviaAnswer[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [isCompleted, setIsCompleted] = useState(false);

  const filteredQuestions = categoryFilter === "all" 
    ? triviaQuestions 
    : triviaQuestions.filter(q => q.category === categoryFilter);

  const currentQuestion = filteredQuestions[currentQuestionIndex];
  const totalQuestions = filteredQuestions.length;
  const correctAnswers = answers.filter(a => a.isCorrect).length;
  const progress = ((currentQuestionIndex + (showFeedback ? 1 : 0)) / totalQuestions) * 100;

  const handleAnswerSelect = useCallback((answerIndex: number) => {
    if (showFeedback) return;
    setSelectedAnswer(answerIndex);
  }, [showFeedback]);

  const handleSubmit = useCallback(() => {
    if (selectedAnswer === null) return;

    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    const newAnswer: TriviaAnswer = {
      questionId: currentQuestion.id,
      selectedAnswer,
      isCorrect,
    };

    setAnswers(prev => [...prev, newAnswer]);
    setShowFeedback(true);
  }, [selectedAnswer, currentQuestion]);

  const handleNext = useCallback(() => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      setIsCompleted(true);
    }
  }, [currentQuestionIndex, totalQuestions]);

  const handleRestart = useCallback(() => {
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setIsCompleted(false);
  }, []);

  const handleCategoryChange = useCallback((category: CategoryFilter) => {
    setCategoryFilter(category);
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setIsCompleted(false);
  }, []);

  const getCategoryInfo = (category: string) => {
    const info: Record<string, { icon: typeof Brain; label: string; color: string }> = {
      myths: { icon: Sparkles, label: "Myths vs Facts", color: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300" },
      coping: { icon: Lightbulb, label: "Coping Strategies", color: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300" },
      science: { icon: Beaker, label: "Science", color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300" },
      facts: { icon: BookOpen, label: "Facts", color: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300" },
    };
    return info[category] || { icon: Brain, label: category, color: "bg-muted text-muted-foreground" };
  };

  const getScoreMessage = () => {
    const percentage = (correctAnswers / totalQuestions) * 100;
    if (percentage >= 80) return { emoji: "star", message: "Excellent! You're a mental wellness expert!" };
    if (percentage >= 60) return { emoji: "thumbsup", message: "Great job! You have solid knowledge about stress and anxiety." };
    if (percentage >= 40) return { emoji: "bulb", message: "Good effort! Keep learning to expand your understanding." };
    return { emoji: "book", message: "There's always more to learn. Try again to improve your score!" };
  };

  if (isCompleted) {
    const scoreInfo = getScoreMessage();
    const percentage = Math.round((correctAnswers / totalQuestions) * 100);

    return (
      <div className="min-h-[calc(100vh-4rem)] py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card className="text-center">
              <CardContent className="p-8 md:p-12">
                <div className="mb-6">
                  <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 mb-4">
                    <Trophy className="h-10 w-10 text-primary" />
                  </div>
                  <h2 className="text-3xl font-semibold mb-2">Trivia Complete!</h2>
                  <p className="text-muted-foreground">{scoreInfo.message}</p>
                </div>

                <div className="bg-muted/50 rounded-xl p-6 mb-8">
                  <div className="text-5xl font-bold text-primary mb-2">
                    {correctAnswers}/{totalQuestions}
                  </div>
                  <p className="text-muted-foreground">Correct Answers ({percentage}%)</p>
                  <Progress value={percentage} className="h-3 mt-4" />
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button onClick={handleRestart} className="gap-2" data-testid="button-play-again">
                    <RefreshCw className="h-4 w-4" />
                    Play Again
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => handleCategoryChange("all")}
                    data-testid="button-change-category"
                  >
                    Try Different Category
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="text-center space-y-4">
          <Brain className="h-16 w-16 text-muted-foreground mx-auto" />
          <p className="text-muted-foreground">No questions found for this category.</p>
          <Button onClick={() => handleCategoryChange("all")}>Show All Questions</Button>
        </div>
      </div>
    );
  }

  const categoryInfo = getCategoryInfo(currentQuestion.category);
  const CategoryIcon = categoryInfo.icon;

  return (
    <div className="min-h-[calc(100vh-4rem)] py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto space-y-6">
          <Card>
            <CardHeader className="pb-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5 text-primary" />
                  Stress & Anxiety Trivia
                </CardTitle>
                <div className="flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">
                    {correctAnswers}/{answers.length} correct
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-wrap gap-2 mb-4">
                {(["all", "myths", "coping", "science", "facts"] as CategoryFilter[]).map((cat) => {
                  const isActive = categoryFilter === cat;
                  const info = cat === "all" 
                    ? { label: "All Topics", color: isActive ? "bg-primary text-primary-foreground" : "" }
                    : getCategoryInfo(cat);
                  
                  return (
                    <Button
                      key={cat}
                      variant={isActive ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleCategoryChange(cat)}
                      className="text-xs"
                      data-testid={`button-filter-${cat}`}
                    >
                      {cat === "all" ? "All Topics" : info.label}
                    </Button>
                  );
                })}
              </div>
              
              <div className="flex items-center justify-between gap-4 mb-2">
                <span className="text-sm text-muted-foreground">
                  Question {currentQuestionIndex + 1} of {totalQuestions}
                </span>
                <span className="text-sm font-medium">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6 md:p-8">
              <div className="mb-6">
                <Badge variant="secondary" className={`${categoryInfo.color} gap-1.5`}>
                  <CategoryIcon className="h-3 w-3" />
                  {categoryInfo.label}
                </Badge>
              </div>

              <h2 className="text-xl md:text-2xl font-medium mb-8 leading-relaxed" data-testid="text-trivia-question">
                {currentQuestion.question}
              </h2>

              <div className="space-y-3">
                {currentQuestion.options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrect = index === currentQuestion.correctAnswer;
                  const showResult = showFeedback;

                  let buttonClass = "border-border hover:border-primary/50 hover:bg-muted/50";
                  if (showResult) {
                    if (isCorrect) {
                      buttonClass = "border-green-500 bg-green-50 dark:bg-green-900/20";
                    } else if (isSelected && !isCorrect) {
                      buttonClass = "border-red-500 bg-red-50 dark:bg-red-900/20";
                    }
                  } else if (isSelected) {
                    buttonClass = "border-primary bg-primary/5 ring-2 ring-primary/20";
                  }

                  return (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(index)}
                      disabled={showFeedback}
                      className={`
                        w-full flex items-center gap-4 p-4 rounded-lg border-2 text-left transition-all
                        ${buttonClass}
                        ${showFeedback ? "cursor-default" : "cursor-pointer"}
                      `}
                      data-testid={`button-trivia-option-${index}`}
                    >
                      <div className={`
                        flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-medium transition-all
                        ${showResult && isCorrect
                          ? "border-green-500 bg-green-500 text-white"
                          : showResult && isSelected && !isCorrect
                          ? "border-red-500 bg-red-500 text-white"
                          : isSelected
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-muted-foreground/30"
                        }
                      `}>
                        {showResult && isCorrect ? (
                          <CheckCircle2 className="h-5 w-5" />
                        ) : showResult && isSelected && !isCorrect ? (
                          <XCircle className="h-5 w-5" />
                        ) : (
                          String.fromCharCode(65 + index)
                        )}
                      </div>
                      <span className="text-base">{option}</span>
                    </button>
                  );
                })}
              </div>

              {showFeedback && (
                <div className={`
                  mt-6 p-4 rounded-lg
                  ${selectedAnswer === currentQuestion.correctAnswer
                    ? "bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800"
                    : "bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800"
                  }
                `}>
                  <div className="flex items-start gap-3">
                    {selectedAnswer === currentQuestion.correctAnswer ? (
                      <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400 shrink-0 mt-0.5" />
                    ) : (
                      <Lightbulb className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className={`font-medium mb-1 ${
                        selectedAnswer === currentQuestion.correctAnswer
                          ? "text-green-700 dark:text-green-300"
                          : "text-blue-700 dark:text-blue-300"
                      }`}>
                        {selectedAnswer === currentQuestion.correctAnswer ? "Correct!" : "Not quite right"}
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {currentQuestion.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="flex justify-end">
            {!showFeedback ? (
              <Button 
                onClick={handleSubmit} 
                disabled={selectedAnswer === null}
                className="px-8"
                data-testid="button-submit-answer"
              >
                Submit Answer
              </Button>
            ) : (
              <Button 
                onClick={handleNext}
                className="px-8"
                data-testid="button-next-question"
              >
                {currentQuestionIndex < totalQuestions - 1 ? "Next Question" : "See Results"}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
