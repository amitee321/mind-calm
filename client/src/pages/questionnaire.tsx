import { useState, useCallback } from "react";
import { useLocation } from "wouter";
import { ArrowLeft, ArrowRight, Brain, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { questionnaireQuestions, calculateResults } from "@/lib/questionnaire-data";
import type { QuestionnaireResponse } from "@shared/schema";

export default function Questionnaire() {
  const [, setLocation] = useLocation();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState<QuestionnaireResponse[]>([]);
  const [selectedValue, setSelectedValue] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentQuestion = questionnaireQuestions[currentQuestionIndex];
  const totalQuestions = questionnaireQuestions.length;
  const progress = ((currentQuestionIndex) / totalQuestions) * 100;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

  const existingResponse = responses.find(r => r.questionId === currentQuestion.id);

  const handleOptionSelect = useCallback((value: number) => {
    setSelectedValue(value);
  }, []);

  const handleNext = useCallback(() => {
    if (selectedValue === null) return;

    const newResponses = responses.filter(r => r.questionId !== currentQuestion.id);
    newResponses.push({ questionId: currentQuestion.id, value: selectedValue });
    setResponses(newResponses);

    if (isLastQuestion) {
      setIsSubmitting(true);
      const results = calculateResults(newResponses);
      
      sessionStorage.setItem('assessmentResults', JSON.stringify(results));
      setLocation('/results');
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
      const nextQuestion = questionnaireQuestions[currentQuestionIndex + 1];
      const nextExisting = newResponses.find(r => r.questionId === nextQuestion.id);
      setSelectedValue(nextExisting?.value ?? null);
    }
  }, [selectedValue, responses, currentQuestion.id, isLastQuestion, currentQuestionIndex, setLocation]);

  const handlePrevious = useCallback(() => {
    if (currentQuestionIndex > 0) {
      if (selectedValue !== null) {
        const newResponses = responses.filter(r => r.questionId !== currentQuestion.id);
        newResponses.push({ questionId: currentQuestion.id, value: selectedValue });
        setResponses(newResponses);
      }
      
      setCurrentQuestionIndex(prev => prev - 1);
      const prevQuestion = questionnaireQuestions[currentQuestionIndex - 1];
      const prevExisting = responses.find(r => r.questionId === prevQuestion.id);
      setSelectedValue(prevExisting?.value ?? null);
    }
  }, [currentQuestionIndex, selectedValue, responses, currentQuestion.id]);

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      stress: "General Stress",
      anxiety: "Anxiety",
      physical: "Physical Symptoms",
      social: "Social Situations",
      work: "Work & Career",
    };
    return labels[category] || category;
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      stress: "bg-chart-1/20 text-chart-1",
      anxiety: "bg-chart-2/20 text-chart-2",
      physical: "bg-chart-3/20 text-chart-3",
      social: "bg-chart-4/20 text-chart-4",
      work: "bg-chart-5/20 text-chart-5",
    };
    return colors[category] || "bg-muted text-muted-foreground";
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col">
      <div className="sticky top-16 z-40 bg-background border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4 mb-3">
            <span className="text-sm text-muted-foreground">
              Question {currentQuestionIndex + 1} of {totalQuestions}
            </span>
            <span className="text-sm font-medium">{Math.round(progress)}% complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </div>

      <div className="flex-1 container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-3xl mx-auto">
          <Card className="overflow-hidden">
            <CardContent className="p-6 md:p-8">
              <div className="mb-6">
                <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${getCategoryColor(currentQuestion.category)}`}>
                  <Brain className="h-3 w-3" />
                  {getCategoryLabel(currentQuestion.category)}
                </span>
              </div>

              <h2 className="text-xl md:text-2xl font-medium mb-8 leading-relaxed" data-testid="text-question">
                {currentQuestion.text}
              </h2>

              <div className="space-y-3">
                {currentQuestion.options.map((option) => {
                  const isSelected = selectedValue === option.value || (selectedValue === null && existingResponse?.value === option.value);
                  
                  return (
                    <button
                      key={option.value}
                      onClick={() => handleOptionSelect(option.value)}
                      className={`
                        w-full flex items-center gap-4 p-4 rounded-lg border-2 text-left transition-all
                        ${isSelected
                          ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                          : "border-border hover:border-primary/50 hover:bg-muted/50"
                        }
                      `}
                      data-testid={`button-option-${option.value}`}
                    >
                      <div className={`
                        flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all
                        ${isSelected
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-muted-foreground/30"
                        }
                      `}>
                        {isSelected && <CheckCircle2 className="h-4 w-4" />}
                      </div>
                      <span className="text-base md:text-lg">{option.label}</span>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <div className="flex items-center justify-between gap-4 mt-6">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
              className="gap-2"
              data-testid="button-previous"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </Button>

            <Button
              onClick={handleNext}
              disabled={selectedValue === null || isSubmitting}
              className="gap-2"
              data-testid="button-next"
            >
              {isLastQuestion ? (
                isSubmitting ? "Calculating..." : "See Results"
              ) : (
                <>
                  Next
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </div>

          <div className="flex justify-center gap-2 mt-8 flex-wrap">
            {questionnaireQuestions.map((_, index) => {
              const isCompleted = responses.some(r => r.questionId === questionnaireQuestions[index].id);
              const isCurrent = index === currentQuestionIndex;
              
              return (
                <div
                  key={index}
                  className={`
                    h-2 w-2 rounded-full transition-all
                    ${isCurrent
                      ? "bg-primary w-4"
                      : isCompleted
                      ? "bg-primary/60"
                      : "bg-muted-foreground/20"
                    }
                  `}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
