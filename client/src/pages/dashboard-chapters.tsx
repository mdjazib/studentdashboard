import { mockChapters } from "@/lib/mockData";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, Signal, CheckCircle2, Play } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function DashboardChapters() {
  const { toast } = useToast();

  const handleStartChapter = (chapterId: string, title: string) => {
    toast({
      title: "Chapter starting...",
      description: `Loading ${title}`,
    });
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-500/10 text-green-600 border-green-500/20';
      case 'intermediate': return 'bg-[#f59e0b]/10 text-[#f59e0b] border-[#f59e0b]/20';
      case 'advanced': return 'bg-red-500/10 text-red-600 border-red-500/20';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-primary mb-2" data-testid="text-chapters-title">
          Learning Chapters
        </h1>
        <p className="text-muted-foreground text-lg">
          HSSC Mathematics - Punjab Textbook Board Curriculum
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <Card className="hover-elevate transition-all">
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Chapters</CardTitle>
            <BookOpen className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">{mockChapters.length}</div>
          </CardContent>
        </Card>

        <Card className="hover-elevate transition-all">
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle2 className="w-4 h-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">
              {mockChapters.filter(c => c.isCompleted).length}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6">
        {mockChapters.map((chapter) => (
          <Card key={chapter.id} className="overflow-hidden hover-elevate transition-all" data-testid={`card-chapter-${chapter.id}`}>
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between gap-4 mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <CardTitle className="text-xl text-card-foreground" data-testid={`text-chapter-title-${chapter.id}`}>
                      {chapter.title}
                    </CardTitle>
                    {chapter.isCompleted && (
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                    )}
                  </div>
                  <CardDescription className="text-base">{chapter.description}</CardDescription>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className={getDifficultyColor(chapter.difficulty)}>
                  <Signal className="w-3 h-3 mr-1" />
                  {chapter.difficulty}
                </Badge>
                <Badge variant="outline">
                  <Clock className="w-3 h-3 mr-1" />
                  {chapter.duration}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-muted-foreground">Progress</span>
                  <span className="text-sm font-bold text-primary" data-testid={`text-chapter-progress-${chapter.id}`}>
                    {chapter.progress}%
                  </span>
                </div>
                <Progress value={chapter.progress} className="h-2" />
              </div>

              <div className="flex gap-2">
                <Button 
                  onClick={() => handleStartChapter(chapter.id, chapter.title)}
                  data-testid={`button-start-chapter-${chapter.id}`}
                  className="flex-1"
                >
                  <Play className="w-4 h-4 mr-2" />
                  {chapter.progress === 0 ? 'Start Chapter' : 'Continue'}
                </Button>
                {chapter.progress > 0 && (
                  <Button variant="outline" data-testid={`button-chapter-details-${chapter.id}`}>
                    Details
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
