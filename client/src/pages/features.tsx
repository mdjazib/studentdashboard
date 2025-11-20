import { MarketingHeader } from "@/components/marketing-header";
import { MarketingFooter } from "@/components/marketing-footer";
import { BarChart3, Video, Gamepad2, BookOpen, Brain, TrendingUp, CheckCircle } from "lucide-react";

export default function Features() {
  return (
    <div className="min-h-screen">
      <MarketingHeader />

      <section className="pt-32 pb-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-primary mb-4 relative inline-block after:absolute after:bottom-[-12px] after:left-1/2 after:-translate-x-1/2 after:w-20 after:h-1 after:bg-[#f59e0b] after:rounded" data-testid="text-features-page-title">
              Platform Features
            </h1>
            <p className="text-xl text-muted-foreground mt-8 max-w-3xl mx-auto">
              Advanced educational technology meets emotional intelligence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            <div className="bg-card rounded-lg p-6 border border-card-border hover-elevate transition-all" data-testid="feature-card-analytics">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-semibold text-card-foreground mb-3">Progress Analytics</h2>
              <p className="text-muted-foreground mb-4">
                Detailed analytics dashboard showing learning progress and achievement metrics
              </p>
              <ul className="space-y-2">
                {['Visual progress tracking', 'Performance trend analysis', 'Topic mastery indicators', 'Achievement badges'].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card rounded-lg p-6 border border-card-border hover-elevate transition-all" data-testid="feature-card-recommendations">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                <Brain className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-semibold text-card-foreground mb-3">Explainable Recommendations</h2>
              <p className="text-muted-foreground mb-4">
                Transparent AI recommendations with clear explanations
              </p>
              <ul className="space-y-2">
                {['Clear reasoning display', 'Learning path explanations', 'Difficulty adjustment reasons', 'Progress factor breakdowns'].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card rounded-lg p-6 border border-card-border hover-elevate transition-all" data-testid="feature-card-quizzes">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-semibold text-card-foreground mb-3">Adaptive Quizzes</h2>
              <p className="text-muted-foreground mb-4">
                Real-time adaptation based on detected emotional states
              </p>
              <ul className="space-y-2">
                {['Stress level detection', 'Motivation state monitoring', 'Content difficulty adjustment', 'Encouraging messages'].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card rounded-lg p-6 border border-card-border hover-elevate transition-all" data-testid="feature-card-lessons">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                <Video className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-semibold text-card-foreground mb-3">Interactive Video Lessons</h2>
              <p className="text-muted-foreground mb-4">
                Video content linked to PTB curriculum with interactive elements
              </p>
              <ul className="space-y-2">
                {['PTB-aligned content', 'Interactive timestamps', 'Progress checkpoints', 'Note-taking integration'].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card rounded-lg p-6 border border-card-border hover-elevate transition-all" data-testid="feature-card-gamified">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                <Gamepad2 className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-semibold text-card-foreground mb-3">Gamified Practice</h2>
              <p className="text-muted-foreground mb-4">
                Engaging practice exercises with game elements
              </p>
              <ul className="space-y-2">
                {['Achievement systems', 'Practice streaks', 'Leaderboards', 'Reward mechanisms'].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card rounded-lg p-6 border border-card-border hover-elevate transition-all" data-testid="feature-card-curriculum">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                <BookOpen className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-semibold text-card-foreground mb-3">PTB Curriculum Integration</h2>
              <p className="text-muted-foreground mb-4">
                Complete alignment with HSSC Mathematics curriculum
              </p>
              <ul className="space-y-2">
                {['Full curriculum coverage', 'Chapter-wise organization', 'Learning objectives mapping', 'Assessment alignments'].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent mb-16" />

          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary mb-4 relative inline-block after:absolute after:bottom-[-12px] after:left-1/2 after:-translate-x-1/2 after:w-20 after:h-1 after:bg-[#f59e0b] after:rounded" data-testid="text-ai-title">
              AI & Machine Learning
            </h2>
            <p className="text-lg text-muted-foreground mt-8">
              Cutting-edge technology powering emotion-aware learning
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-card rounded-lg p-6 border border-card-border hover-elevate transition-all">
              <h3 className="text-lg font-semibold text-primary mb-3">Emotion Recognition</h3>
              <p className="text-muted-foreground mb-4 text-sm">
                Advanced algorithms for detecting emotional states
              </p>
              <ul className="space-y-2">
                {['Real-time processing', 'Multi-modal input', 'Accuracy optimization', 'Privacy protection'].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card rounded-lg p-6 border border-card-border hover-elevate transition-all">
              <h3 className="text-lg font-semibold text-primary mb-3">Adaptive Learning</h3>
              <p className="text-muted-foreground mb-4 text-sm">
                Personalizes content based on learning patterns
              </p>
              <ul className="space-y-2">
                {['Continuous learning', 'Pattern recognition', 'Performance prediction'].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card rounded-lg p-6 border border-card-border hover-elevate transition-all">
              <h3 className="text-lg font-semibold text-primary mb-3">Progress Prediction</h3>
              <p className="text-muted-foreground mb-4 text-sm">
                Forecasts progress and identifies obstacles
              </p>
              <ul className="space-y-2">
                {['Predictive analytics', 'Risk assessment', 'Intervention triggers'].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
