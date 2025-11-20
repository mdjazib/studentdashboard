import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { questionnaireQuestions, getAuthState } from "@/lib/mockData";
import { ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";

export default function Questionnaire() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const authState = getAuthState();
  const [currentStep, setCurrentStep] = useState(0);
  const [demographics, setDemographics] = useState({ age: "", gender: "" });
  const [responses, setResponses] = useState<Record<string, number>>({});

  const totalSteps = questionnaireQuestions.length + 1;
  const progress = ((currentStep + 1) / totalSteps) * 100;

  const handleDemographicNext = () => {
    if (!demographics.age || !demographics.gender) {
      toast({
        title: "Required information",
        description: "Please fill in all demographic information.",
        variant: "destructive",
      });
      return;
    }
    setCurrentStep(1);
  };

  const handleQuestionResponse = (value: string) => {
    const questionId = questionnaireQuestions[currentStep - 1].id;
    setResponses({ ...responses, [questionId]: parseInt(value) });
  };

  const handleNext = () => {
    const questionId = questionnaireQuestions[currentStep - 1].id;
    if (!responses[questionId]) {
      toast({
        title: "Response required",
        description: "Please select a response before continuing.",
        variant: "destructive",
      });
      return;
    }
    
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    const totalScore = Object.values(responses).reduce((sum, val) => sum + val, 0);
    
    localStorage.setItem('questionnaireCompleted', JSON.stringify({
      userId: authState.user?.id,
      demographics,
      responses,
      score: totalScore,
      completedAt: new Date().toISOString(),
    }));

    toast({
      title: "Assessment complete!",
      description: "Thank you for completing the mental wellness survey.",
    });

    setLocation("/dashboard");
  };

  const scaleOptions = [
    { value: "1", label: "Never" },
    { value: "2", label: "Sometimes" },
    { value: "3", label: "Often" },
    { value: "4", label: "Almost Always" },
  ];

  if (!authState.isAuthenticated) {
    setLocation("/login");
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-[#004e92] flex items-center justify-center p-4">
      <div className="w-full max-w-3xl">
        <div className="bg-background/95 backdrop-blur-sm rounded-lg shadow-2xl p-6 mb-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-primary" data-testid="text-questionnaire-title">
                Mental Wellness Survey
              </h2>
              <p className="text-muted-foreground text-sm mt-1">
                Step {currentStep + 1} of {totalSteps}
              </p>
            </div>
            <div className="w-16 h-16 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-2xl shadow-md">
              S
            </div>
          </div>
          <Progress value={progress} className="h-2" />
          <p className="text-xs text-muted-foreground mt-2 text-right">
            {Math.round(progress)}% Complete
          </p>
        </div>

        <Card className="shadow-2xl">
          <CardContent className="p-8">
            {currentStep === 0 ? (
              <div className="space-y-6" data-testid="section-demographics">
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-2">About You</h3>
                  <p className="text-muted-foreground text-sm">
                    Please provide some basic information to help us personalize your learning experience.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="age" className="font-medium">Age</Label>
                    <Input
                      id="age"
                      data-testid="input-age"
                      type="number"
                      min="13"
                      max="100"
                      placeholder="Enter your age"
                      value={demographics.age}
                      onChange={(e) => setDemographics({ ...demographics, age: e.target.value })}
                    />
                  </div>

                  <div className="space-y-3">
                    <Label className="font-medium">Gender</Label>
                    <RadioGroup value={demographics.gender} onValueChange={(value) => setDemographics({ ...demographics, gender: value })}>
                      <div className="flex items-center space-x-2 p-3 rounded-md hover-elevate transition-all">
                        <RadioGroupItem value="male" id="male" data-testid="radio-male" />
                        <Label htmlFor="male" className="cursor-pointer flex-1">Male</Label>
                      </div>
                      <div className="flex items-center space-x-2 p-3 rounded-md hover-elevate transition-all">
                        <RadioGroupItem value="female" id="female" data-testid="radio-female" />
                        <Label htmlFor="female" className="cursor-pointer flex-1">Female</Label>
                      </div>
                      <div className="flex items-center space-x-2 p-3 rounded-md hover-elevate transition-all">
                        <RadioGroupItem value="other" id="other" data-testid="radio-other" />
                        <Label htmlFor="other" className="cursor-pointer flex-1">Other</Label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <Button onClick={handleDemographicNext} data-testid="button-next-demographics" size="lg" className="gap-2">
                    Continue
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-6" data-testid={`section-question-${currentStep}`}>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                      Question {currentStep}
                    </span>
                  </div>
                  <h3 className="text-xl font-medium text-foreground leading-relaxed" data-testid="text-question">
                    {questionnaireQuestions[currentStep - 1].text}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-3">
                    How often have you experienced this in the past week?
                  </p>
                </div>

                <RadioGroup 
                  value={responses[questionnaireQuestions[currentStep - 1].id]?.toString()} 
                  onValueChange={handleQuestionResponse}
                >
                  {scaleOptions.map((option) => (
                    <div 
                      key={option.value}
                      className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover-elevate ${
                        responses[questionnaireQuestions[currentStep - 1].id]?.toString() === option.value
                          ? 'border-primary bg-primary/5'
                          : 'border-border'
                      }`}
                    >
                      <RadioGroupItem value={option.value} id={`option-${option.value}`} data-testid={`radio-${option.value}`} />
                      <Label htmlFor={`option-${option.value}`} className="cursor-pointer flex-1 text-base font-medium">
                        {option.label}
                      </Label>
                      {responses[questionnaireQuestions[currentStep - 1].id]?.toString() === option.value && (
                        <CheckCircle2 className="w-5 h-5 text-primary" />
                      )}
                    </div>
                  ))}
                </RadioGroup>

                <div className="flex justify-between pt-4 gap-3">
                  <Button onClick={handleBack} variant="outline" data-testid="button-back" size="lg" className="gap-2">
                    <ChevronLeft className="w-4 h-4" />
                    Back
                  </Button>
                  <Button onClick={handleNext} data-testid="button-next" size="lg" className="gap-2">
                    {currentStep === totalSteps - 1 ? 'Submit' : 'Continue'}
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="text-center mt-6 text-primary-foreground/80 text-sm">
          <p>Your responses are confidential and used solely to personalize your learning experience.</p>
        </div>
      </div>
    </div>
  );
}
