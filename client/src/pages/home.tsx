import { Link } from "wouter";
import { ArrowRight, Brain, CheckCircle2, LineChart, Lightbulb, Heart, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,hsl(var(--accent)/0.15),transparent_50%)]" />
        
        <div className="container relative mx-auto px-4 py-16 md:py-24 text-center">
          <div className="mx-auto max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Heart className="h-4 w-4" />
              <span>Free and confidential assessment</span>
            </div>
            
            <h1 className="text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl">
              Understand Your{" "}
              <span className="text-primary">Mental Wellness</span>
            </h1>
            
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground md:text-xl leading-relaxed">
              Take our thoughtfully designed assessment to gain insights into your stress and anxiety levels. 
              Receive personalized recommendations and learn through educational trivia.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/questionnaire">
                <Button size="lg" className="gap-2 px-8" data-testid="button-start-assessment">
                  Start Assessment
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/trivia">
                <Button variant="outline" size="lg" className="gap-2 px-8" data-testid="button-explore-trivia">
                  Explore Trivia
                  <Lightbulb className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            <p className="text-sm text-muted-foreground pt-2">
              <Shield className="inline h-3 w-3 mr-1" />
              Your responses are private and never stored
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium md:text-4xl mb-4">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our simple three-step process helps you understand and manage your mental wellness
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="relative overflow-visible">
              <div className="absolute -top-4 left-6 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
                1
              </div>
              <CardContent className="pt-8 pb-6 px-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <ClipboardIcon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-medium mb-2">Take Assessment</h3>
                <p className="text-muted-foreground">
                  Answer 15 thoughtful questions about your daily experiences with stress and anxiety.
                </p>
              </CardContent>
            </Card>

            <Card className="relative overflow-visible">
              <div className="absolute -top-4 left-6 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
                2
              </div>
              <CardContent className="pt-8 pb-6 px-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <LineChart className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-medium mb-2">Get Results</h3>
                <p className="text-muted-foreground">
                  Receive a detailed breakdown of your stress levels across different life areas.
                </p>
              </CardContent>
            </Card>

            <Card className="relative overflow-visible">
              <div className="absolute -top-4 left-6 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
                3
              </div>
              <CardContent className="pt-8 pb-6 px-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Lightbulb className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-medium mb-2">Learn & Improve</h3>
                <p className="text-muted-foreground">
                  Get personalized recommendations and test your knowledge with educational trivia.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div className="space-y-6">
              <h2 className="text-3xl font-medium md:text-4xl">
                Why Understanding Stress Matters
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Chronic stress and anxiety can affect every aspect of your life - from your physical health 
                to your relationships and work performance. Recognizing the signs is the first step toward positive change.
              </p>
              <ul className="space-y-4">
                {[
                  "Identify patterns in your stress responses",
                  "Understand which areas of life need attention",
                  "Learn evidence-based coping strategies",
                  "Track your progress over time",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/questionnaire">
                <Button className="gap-2 mt-4" data-testid="button-start-now">
                  Start Now
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 via-accent/20 to-primary/10 flex items-center justify-center">
                <div className="text-center space-y-4 p-8">
                  <Brain className="h-24 w-24 text-primary mx-auto opacity-80" />
                  <p className="text-2xl font-medium">Mental Wellness</p>
                  <p className="text-muted-foreground">Starts with awareness</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-medium md:text-4xl mb-4">Test Your Knowledge</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Learn interesting facts about stress and anxiety while testing what you know
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <Card className="p-6 md:p-8">
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-accent/50 px-4 py-2 text-sm font-medium">
                  <HelpCircle className="h-4 w-4" />
                  <span>Sample Question</span>
                </div>
                <p className="text-xl md:text-2xl font-medium">
                  What percentage of adults report experiencing significant stress?
                </p>
                <p className="text-muted-foreground">
                  Explore our trivia section to find out the answer and learn more fascinating facts!
                </p>
                <Link href="/trivia">
                  <Button variant="outline" className="gap-2 mt-4" data-testid="button-take-trivia">
                    Take the Trivia
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <footer className="border-t py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                <Brain className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-semibold">MindCheck</span>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              This tool is for educational purposes only and is not a substitute for professional medical advice.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ClipboardIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="M12 11h4" />
      <path d="M12 16h4" />
      <path d="M8 11h.01" />
      <path d="M8 16h.01" />
    </svg>
  );
}

function HelpCircle({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </svg>
  );
}
