import { mockQuizzes } from "@/lib/mockData";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ClipboardList, Clock, FileQuestion, CheckCircle2, Play, Trophy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function DashboardQuizzes() {
  const { toast } = useToast();

  const handleStartQuiz = (quizId: string, title: string) => {
    toast({
      title: "Quiz starting...",
      description: `Loading ${title}`,
    });
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-500/10 text-green-600 border-green-500/20';
      case 'medium': return 'bg-[#f59e0b]/10 text-[#f59e0b] border-[#f59e0b]/20';
      case 'hard': return 'bg-red-500/10 text-red-600 border-red-500/20';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-[#f59e0b]';
    return 'text-red-600';
  };

  const completedQuizzes = mockQuizzes.filter(q => q.isCompleted);
  const pendingQuizzes = mockQuizzes.filter(q => !q.isCompleted);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-primary mb-2" data-testid="text-quizzes-title">
          Practice Quizzes
        </h1>
        <p className="text-muted-foreground text-lg">
          Test your knowledge and track your progress
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="hover-elevate transition-all">
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Quizzes</CardTitle>
            <ClipboardList className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">{mockQuizzes.length}</div>
          </CardContent>
        </Card>

        <Card className="hover-elevate transition-all">
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle2 className="w-4 h-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">{completedQuizzes.length}</div>
          </CardContent>
        </Card>

        <Card className="hover-elevate transition-all">
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Score</CardTitle>
            <Trophy className="w-4 h-4 text-[#f59e0b]" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">
              {completedQuizzes.length > 0 
                ? Math.round(completedQuizzes.reduce((sum, q) => sum + (q.score || 0), 0) / completedQuizzes.length)
                : 0}%
            </div>
          </CardContent>
        </Card>
      </div>

      {pendingQuizzes.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
            <Play className="w-6 h-6" />
            Available Quizzes
          </h2>
          <div className="grid gap-4">
            {pendingQuizzes.map((quiz) => (
              <Card key={quiz.id} className="hover-elevate transition-all" data-testid={`card-quiz-available-${quiz.id}`}>
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex-1">
                      <CardTitle className="text-xl text-card-foreground" data-testid={`text-quiz-title-${quiz.id}`}>
                        {quiz.title}
                      </CardTitle>
                      <CardDescription className="text-base mt-1">{quiz.description}</CardDescription>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline" className={getDifficultyColor(quiz.difficulty)}>
                      {quiz.difficulty}
                    </Badge>
                    <Badge variant="outline">
                      <FileQuestion className="w-3 h-3 mr-1" />
                      {quiz.questionCount} questions
                    </Badge>
                    <Badge variant="outline">
                      <Clock className="w-3 h-3 mr-1" />
                      {quiz.duration}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent>
                  <Button 
                    onClick={() => handleStartQuiz(quiz.id, quiz.title)}
                    data-testid={`button-start-quiz-${quiz.id}`}
                    className="w-full md:w-auto"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Start Quiz
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {completedQuizzes.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-6 h-6" />
            Completed Quizzes
          </h2>
          <div className="grid gap-4">
            {completedQuizzes.map((quiz) => (
              <Card key={quiz.id} className="bg-muted/30 hover-elevate transition-all" data-testid={`card-quiz-completed-${quiz.id}`}>
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <CardTitle className="text-xl text-card-foreground" data-testid={`text-quiz-completed-title-${quiz.id}`}>
                          {quiz.title}
                        </CardTitle>
                        <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                      </div>
                      <CardDescription className="text-base">{quiz.description}</CardDescription>
                    </div>
                    {quiz.score !== undefined && (
                      <div className="text-right">
                        <div className={`text-3xl font-bold ${getScoreColor(quiz.score)}`} data-testid={`text-quiz-score-${quiz.id}`}>
                          {quiz.score}%
                        </div>
                        <p className="text-sm text-muted-foreground">Score</p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline" className={getDifficultyColor(quiz.difficulty)}>
                      {quiz.difficulty}
                    </Badge>
                    <Badge variant="outline">
                      <FileQuestion className="w-3 h-3 mr-1" />
                      {quiz.questionCount} questions
                    </Badge>
                    <Badge variant="outline">
                      <Clock className="w-3 h-3 mr-1" />
                      {quiz.duration}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="flex gap-2">
                    <Button variant="outline" data-testid={`button-review-quiz-${quiz.id}`}>
                      Review Answers
                    </Button>
                    <Button variant="outline" data-testid={`button-retake-quiz-${quiz.id}`}>
                      Retake Quiz
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
