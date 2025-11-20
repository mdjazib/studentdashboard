import { MarketingHeader } from "@/components/marketing-header";
import { MarketingFooter } from "@/components/marketing-footer";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen">
      <MarketingHeader />

      <section className="pt-32 pb-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-primary mb-4 relative inline-block after:absolute after:bottom-[-12px] after:left-1/2 after:-translate-x-1/2 after:w-20 after:h-1 after:bg-[#f59e0b] after:rounded" data-testid="text-about-title">
              About Sentellect
            </h1>
            <p className="text-xl text-muted-foreground mt-8 max-w-3xl mx-auto font-medium">
              Revolutionizing Mathematics Education Through Emotional Intelligence
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-card rounded-lg p-8 shadow-sm border border-card-border mb-12">
            <h2 className="text-2xl font-semibold text-primary mb-4 relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-12 after:h-1 after:bg-[#f59e0b]" data-testid="text-overview-title">
              Project Overview
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Sentellect is an innovative Final Year Project that addresses a critical challenge in mathematics education: the emotional barriers that prevent students from achieving their full potential. Traditional e-learning platforms follow a one-size-fits-all approach, ignoring the crucial role that emotions play in learning effectiveness.
              </p>
              <p>
                Our platform combines artificial intelligence with emotional awareness to create a truly personalized learning experience for HSSC students following the Punjab Textbook Board mathematics curriculum. By monitoring and responding to students' emotional states, Sentellect adapts content difficulty, pacing, and delivery methods to optimize learning outcomes.
              </p>
              <p>
                The system goes beyond simple content delivery by providing explainable AI recommendations, helping students understand not just what to learn, but why certain topics are suggested and how the platform adapts to their needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary mb-4 relative inline-block after:absolute after:bottom-[-12px] after:left-1/2 after:-translate-x-1/2 after:w-20 after:h-1 after:bg-[#f59e0b] after:rounded" data-testid="text-difference-title">
              What Makes Sentellect Different
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-muted/30 rounded-lg p-6 border border-border hover-elevate transition-all">
              <h3 className="text-xl font-semibold text-primary mb-4 flex items-center gap-2">
                <span className="text-2xl">📚</span>
                Existing Platforms
              </h3>
              <ul className="space-y-3">
                {['Static content delivery', 'One-size-fits-all approach', 'Limited personalization', 'No emotional consideration', 'Basic progress tracking', 'Generic recommendation'].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-muted-foreground">
                    <CheckCircle2 className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-primary/5 rounded-lg p-6 border border-primary/20 hover-elevate transition-all">
              <h3 className="text-xl font-semibold text-primary mb-4 flex items-center gap-2">
                <span className="text-2xl">💡</span>
                Sentellect Innovation
              </h3>
              <ul className="space-y-3">
                {['Emotion-aware content adaptation', 'Real-time difficulty adjustment', 'Personalized learning paths', 'Stress-responsive interface', 'Explainable AI decisions', 'PTB curriculum alignment'].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-foreground font-medium">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary mb-4 relative inline-block after:absolute after:bottom-[-12px] after:left-1/2 after:-translate-x-1/2 after:w-20 after:h-1 after:bg-[#f59e0b] after:rounded" data-testid="text-benefits-title">
              Who Benefits from Sentellect
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-card rounded-lg p-6 border border-card-border hover-elevate transition-all">
              <h3 className="text-xl font-semibold text-primary mb-4">Students</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-[#f59e0b] mt-1">•</span>
                  <span>Reduced math anxiety through emotion-aware content delivery</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#f59e0b] mt-1">•</span>
                  <span>Improved understanding through personalised explanations</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#f59e0b] mt-1">•</span>
                  <span>Better exam preparation with adaptive practice tests</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#f59e0b] mt-1">•</span>
                  <span>Enhanced motivation through progress tracking</span>
                </li>
              </ul>
            </div>

            <div className="bg-card rounded-lg p-6 border border-card-border hover-elevate transition-all">
              <h3 className="text-xl font-semibold text-primary mb-4">Teachers</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-[#f59e0b] mt-1">•</span>
                  <span>Detailed analytics on student emotional states and performance</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#f59e0b] mt-1">•</span>
                  <span>Ability to identify struggling students early</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#f59e0b] mt-1">•</span>
                  <span>Support for differentiated instruction</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#f59e0b] mt-1">•</span>
                  <span>Reduced workload through automated content adaptation</span>
                </li>
              </ul>
            </div>

            <div className="bg-card rounded-lg p-6 border border-card-border hover-elevate transition-all">
              <h3 className="text-xl font-semibold text-primary mb-4">Institutions</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-[#f59e0b] mt-1">•</span>
                  <span>Improved student retention and success rates</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#f59e0b] mt-1">•</span>
                  <span>Data-driven insights for curriculum improvement</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#f59e0b] mt-1">•</span>
                  <span>Enhanced reputation through innovative teaching methods</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#f59e0b] mt-1">•</span>
                  <span>Scalable solution for large student populations</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
