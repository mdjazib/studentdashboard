import { getAuthState, mockChapters, mockQuizzes } from "@/lib/mockData";
import { useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BookOpen, ClipboardList, TrendingUp, Award, Brain, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const authState = getAuthState();

  if (!authState.isAuthenticated) {
    setLocation("/login");
    return null;
  }

  const completedChapters = mockChapters.filter(c => c.isCompleted).length;
  const completedQuizzes = mockQuizzes.filter(q => q.isCompleted).length;
  const averageQuizScore = mockQuizzes
    .filter(q => q.score !== undefined)
    .reduce((sum, q) => sum + (q.score || 0), 0) / mockQuizzes.filter(q => q.score !== undefined).length || 0;
  const overallProgress = mockChapters.reduce((sum, c) => sum + c.progress, 0) / mockChapters.length;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-primary mb-2" data-testid="text-dashboard-welcome">
          Welcome back, {authState.user?.fullName?.split(' ')[0]}!
        </h1>
        <p className="text-muted-foreground text-lg">
          Continue your learning journey in HSSC Mathematics
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover-elevate transition-all" data-testid="card-stat-progress">
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-card-foreground">Overall Progress</CardTitle>
            <TrendingUp className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">{Math.round(overallProgress)}%</div>
            <Progress value={overallProgress} className="mt-3 h-2" />
          </CardContent>
        </Card>

        <Card className="hover-elevate transition-all" data-testid="card-stat-chapters">
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-card-foreground">Chapters Completed</CardTitle>
            <BookOpen className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">
              {completedChapters}/{mockChapters.length}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {mockChapters.length - completedChapters} remaining
            </p>
          </CardContent>
        </Card>

        <Card className="hover-elevate transition-all" data-testid="card-stat-quizzes">
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-card-foreground">Quizzes Completed</CardTitle>
            <ClipboardList className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">
              {completedQuizzes}/{mockQuizzes.length}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {mockQuizzes.length - completedQuizzes} pending
            </p>
          </CardContent>
        </Card>

        <Card className="hover-elevate transition-all" data-testid="card-stat-average">
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-card-foreground">Average Score</CardTitle>
            <Award className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">{Math.round(averageQuizScore)}%</div>
            <p className="text-xs text-muted-foreground mt-2">
              On completed quizzes
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card data-testid="card-continue-learning">
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                Continue Learning
              </CardTitle>
              <CardDescription>Pick up where you left off</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockChapters.filter(c => !c.isCompleted && c.progress > 0).slice(0, 2).map((chapter) => (
                  <div key={chapter.id} className="p-4 border border-border rounded-lg hover-elevate transition-all" data-testid={`chapter-continue-${chapter.id}`}>
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-1">{chapter.title}</h3>
                        <p className="text-sm text-muted-foreground">{chapter.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Progress value={chapter.progress} className="flex-1 h-2" />
                      <span className="text-sm font-medium text-primary">{chapter.progress}%</span>
                    </div>
                    <Button size="sm" className="mt-3" data-testid={`button-continue-${chapter.id}`}>
                      Continue
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-upcoming-quizzes">
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-primary" />
                Upcoming Quizzes
              </CardTitle>
              <CardDescription>Practice and test your knowledge</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockQuizzes.filter(q => !q.isCompleted).slice(0, 3).map((quiz) => (
                  <div key={quiz.id} className="flex items-center justify-between p-3 border border-border rounded-lg hover-elevate transition-all" data-testid={`quiz-upcoming-${quiz.id}`}>
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground">{quiz.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        {quiz.questionCount} questions • {quiz.duration}
                      </p>
                    </div>
                    <Button size="sm" variant="outline" data-testid={`button-start-quiz-${quiz.id}`}>
                      Start
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-primary/5 border-primary/20" data-testid="card-ai-insights">
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <Brain className="w-5 h-5 text-primary" />
                AI Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-background rounded-lg border border-border">
                <div className="flex items-start gap-2 mb-2">
                  <Lightbulb className="w-4 h-4 text-[#f59e0b] mt-0.5 flex-shrink-0" />
                  <p className="text-sm font-medium text-foreground">Focus Recommendation</p>
                </div>
                <p className="text-sm text-muted-foreground">
                  Based on your progress, spend more time on Derivatives this week. Your quiz performance shows room for improvement.
                </p>
              </div>

              <div className="p-3 bg-background rounded-lg border border-border">
                <div className="flex items-start gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm font-medium text-foreground">Learning Pace</p>
                </div>
                <p className="text-sm text-muted-foreground">
                  You're learning at a great pace! Completing 2-3 chapters per week aligns with your goals.
                </p>
              </div>

              <div className="p-3 bg-background rounded-lg border border-border">
                <div className="flex items-start gap-2 mb-2">
                  <Award className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <p className="text-sm font-medium text-foreground">Strength Area</p>
                </div>
                <p className="text-sm text-muted-foreground">
                  Integration is your strongest topic with 90% average score. Consider helping peers!
                </p>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-recent-achievements">
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" />
                Recent Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-2 rounded-lg hover-elevate transition-all">
                  <div className="w-10 h-10 rounded-full bg-[#f59e0b]/10 flex items-center justify-center text-[#f59e0b]">
                    🏆
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Chapter Master</p>
                    <p className="text-xs text-muted-foreground">Completed Integration</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2 rounded-lg hover-elevate transition-all">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    ⭐
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">High Scorer</p>
                    <p className="text-xs text-muted-foreground">90% on Limits quiz</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2 rounded-lg hover-elevate transition-all">
                  <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                    🔥
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">5-Day Streak</p>
                    <p className="text-xs text-muted-foreground">Keep it up!</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
