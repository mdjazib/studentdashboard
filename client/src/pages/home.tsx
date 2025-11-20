import { MarketingHeader } from "@/components/marketing-header";
import { MarketingFooter } from "@/components/marketing-footer";
import { useLocation } from "wouter";
import { BookOpen, Brain, TrendingUp, Award } from "lucide-react";

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen">
      <MarketingHeader />

      <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary to-[#004e92] text-primary-foreground overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute w-40 h-40 bg-primary-foreground/20 rounded-full top-[10%] left-[10%] animate-pulse" />
          <div className="absolute w-24 h-24 bg-primary-foreground/20 rounded-full bottom-[15%] right-[10%] animate-pulse delay-75" />
          <div className="absolute w-32 h-32 bg-primary-foreground/20 rounded-full top-[30%] right-[20%] animate-pulse delay-150" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight" data-testid="text-hero-title">
              Personalizing Learning Through{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-[#f59e0b]">Emotions</span>
                <span className="absolute bottom-2 left-0 w-full h-3 bg-primary-foreground/20 rounded" />
              </span>
            </h1>
            <p className="text-xl mb-10 opacity-90" data-testid="text-hero-subtitle">
              AI-powered educational platform that adapts to your emotional state and learning pace for HSSC Mathematics
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="/signup"
                onClick={(e) => { e.preventDefault(); setLocation("/signup"); }}
                data-testid="button-get-started" 
                className="px-8 py-4 bg-primary-foreground text-primary rounded-full font-semibold hover-elevate active-elevate-2 transition-all shadow-lg cursor-pointer"
              >
                Get Started
              </a>
              <a 
                href="/features"
                onClick={(e) => { e.preventDefault(); setLocation("/features"); }}
                data-testid="button-learn-more" 
                className="px-8 py-4 bg-transparent border-2 border-primary-foreground rounded-full font-semibold hover:bg-primary-foreground/10 active-elevate-2 transition-all cursor-pointer"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4 relative inline-block after:absolute after:bottom-[-12px] after:left-1/2 after:-translate-x-1/2 after:w-20 after:h-1 after:bg-[#f59e0b] after:rounded" data-testid="text-features-title">
              Revolutionary Learning Experience
            </h2>
            <p className="text-muted-foreground text-lg mt-8 max-w-2xl mx-auto">
              Combining emotional intelligence with educational technology to create a personalized and adaptive learning journey.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-card rounded-lg p-6 border border-card-border hover-elevate transition-all" data-testid="card-feature-1">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-card-foreground">Emotion-Aware Learning</h3>
              <p className="text-muted-foreground">AI adapts content difficulty and pacing based on your emotional state and stress levels</p>
            </div>

            <div className="bg-card rounded-lg p-6 border border-card-border hover-elevate transition-all" data-testid="card-feature-2">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-card-foreground">PTB HSSC Mathematics</h3>
              <p className="text-muted-foreground">Complete coverage of Punjab Textbook Board curriculum with interactive lessons</p>
            </div>

            <div className="bg-card rounded-lg p-6 border border-card-border hover-elevate transition-all" data-testid="card-feature-3">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-card-foreground">Personalized Progress</h3>
              <p className="text-muted-foreground">Track your learning journey with detailed analytics and adaptive recommendations</p>
            </div>

            <div className="bg-card rounded-lg p-6 border border-card-border hover-elevate transition-all" data-testid="card-feature-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-card-foreground">Explainable AI</h3>
              <p className="text-muted-foreground">Understand how and why content is recommended to you with transparent AI reasoning</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="hover-elevate transition-all p-4 rounded-lg">
              <div className="text-4xl font-bold mb-2" data-testid="stat-students">500+</div>
              <div className="text-primary-foreground/80">Students</div>
            </div>
            <div className="hover-elevate transition-all p-4 rounded-lg">
              <div className="text-4xl font-bold mb-2" data-testid="stat-chapters">12</div>
              <div className="text-primary-foreground/80">Chapters</div>
            </div>
            <div className="hover-elevate transition-all p-4 rounded-lg">
              <div className="text-4xl font-bold mb-2" data-testid="stat-quizzes">50+</div>
              <div className="text-primary-foreground/80">Quizzes</div>
            </div>
            <div className="hover-elevate transition-all p-4 rounded-lg">
              <div className="text-4xl font-bold mb-2" data-testid="stat-success">85%</div>
              <div className="text-primary-foreground/80">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
