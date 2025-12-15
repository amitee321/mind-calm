import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowRight, Brain, Heart, Lightbulb, RefreshCw, AlertCircle, Briefcase, Users, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { AssessmentResult } from "@shared/schema";

export default function Results() {
  const [, setLocation] = useLocation();
  const [results, setResults] = useState<AssessmentResult | null>(null);

  useEffect(() => {
    const storedResults = sessionStorage.getItem('assessmentResults');
    if (storedResults) {
      setResults(JSON.parse(storedResults));
    } else {
      setLocation('/questionnaire');
    }
  }, [setLocation]);

  if (!results) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-pulse">
            <Brain className="h-16 w-16 text-primary mx-auto" />
          </div>
          <p className="text-muted-foreground">Loading your results...</p>
        </div>
      </div>
    );
  }

  const getLevelInfo = (level: string) => {
    const info: Record<string, { color: string; bgColor: string; message: string }> = {
      low: {
        color: "text-green-600 dark:text-green-400",
        bgColor: "bg-green-100 dark:bg-green-900/30",
        message: "Your stress and anxiety levels appear to be well-managed. Keep up the great work with your self-care routines!",
      },
      moderate: {
        color: "text-yellow-600 dark:text-yellow-400",
        bgColor: "bg-yellow-100 dark:bg-yellow-900/30",
        message: "You're experiencing some stress and anxiety, which is normal. Consider implementing additional coping strategies.",
      },
      high: {
        color: "text-orange-600 dark:text-orange-400",
        bgColor: "bg-orange-100 dark:bg-orange-900/30",
        message: "Your stress levels are elevated. It may be helpful to explore stress management techniques and consider speaking with someone you trust.",
      },
      severe: {
        color: "text-red-600 dark:text-red-400",
        bgColor: "bg-red-100 dark:bg-red-900/30",
        message: "Your responses indicate significant stress and anxiety. We strongly encourage you to reach out to a mental health professional for support.",
      },
    };
    return info[level] || info.moderate;
  };

  const getCategoryIcon = (category: string) => {
    const icons: Record<string, typeof Brain> = {
      stress: Brain,
      anxiety: AlertCircle,
      physical: Activity,
      social: Users,
      work: Briefcase,
    };
    return icons[category] || Brain;
  };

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

  const getScoreColor = (score: number) => {
    if (score <= 25) return "bg-green-500";
    if (score <= 50) return "bg-yellow-500";
    if (score <= 75) return "bg-orange-500";
    return "bg-red-500";
  };

  const levelInfo = getLevelInfo(results.stressLevel);

  return (
    <div className="min-h-[calc(100vh-4rem)] py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          <Card className={`${levelInfo.bgColor} border-0`}>
            <CardContent className="p-6 md:p-8">
              <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
                <div className="relative">
                  <svg className="h-40 w-40 transform -rotate-90">
                    <circle
                      cx="80"
                      cy="80"
                      r="70"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="12"
                      className="text-muted-foreground/20"
                    />
                    <circle
                      cx="80"
                      cy="80"
                      r="70"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="12"
                      strokeDasharray={`${(results.overallScore / 100) * 440} 440`}
                      strokeLinecap="round"
                      className={levelInfo.color}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className={`text-4xl font-bold ${levelInfo.color}`}>
                      {results.overallScore}
                    </span>
                    <span className="text-sm text-muted-foreground">out of 100</span>
                  </div>
                </div>

                <div className="flex-1 text-center md:text-left space-y-3">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                      Your Overall Level
                    </p>
                    <h1 className={`text-3xl md:text-4xl font-semibold capitalize ${levelInfo.color}`}>
                      {results.stressLevel} Stress
                    </h1>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {levelInfo.message}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div>
            <h2 className="text-2xl font-medium mb-6">Category Breakdown</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Object.entries(results.categoryScores).map(([category, score]) => {
                const Icon = getCategoryIcon(category);
                return (
                  <Card key={category}>
                    <CardContent className="p-5">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{getCategoryLabel(category)}</p>
                          <p className="text-sm text-muted-foreground">{score}%</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Progress 
                          value={score} 
                          className="h-2"
                        />
                        <p className="text-xs text-muted-foreground">
                          {score <= 25 ? "Well managed" : score <= 50 ? "Moderate" : score <= 75 ? "Elevated" : "Significant"}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-primary" />
                Personalized Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {results.recommendations.map((recommendation, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-sm font-medium">
                      {index + 1}
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{recommendation}</p>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-6 md:p-8">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Lightbulb className="h-8 w-8 text-primary" />
                </div>
                <div className="text-center sm:text-left">
                  <h3 className="text-xl font-medium mb-2">Expand Your Knowledge</h3>
                  <p className="text-muted-foreground mb-4">
                    Learn more about stress and anxiety through our interactive trivia section.
                  </p>
                  <Link href="/trivia">
                    <Button className="gap-2" data-testid="button-explore-trivia">
                      Explore Trivia
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/questionnaire">
              <Button variant="outline" className="gap-2" data-testid="button-retake">
                <RefreshCw className="h-4 w-4" />
                Retake Assessment
              </Button>
            </Link>
            <Link href="/">
              <Button variant="ghost" className="gap-2" data-testid="button-home">
                Back to Home
              </Button>
            </Link>
          </div>

          <div className="text-center pt-4">
            <p className="text-sm text-muted-foreground">
              Remember: This assessment is for educational purposes only and is not a substitute for professional medical advice.
              If you're struggling, please reach out to a mental health professional.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
