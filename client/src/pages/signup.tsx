import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { mockUser, setAuthState } from "@/lib/mockData";

export default function Signup() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    await new Promise(resolve => setTimeout(resolve, 500));

    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Passwords don't match",
        description: "Please make sure both passwords are identical.",
        variant: "destructive",
      });
      setIsLoading(false);
      return;
    }

    if (formData.fullName && formData.username && formData.email && formData.password) {
      const newUser = {
        ...mockUser,
        fullName: formData.fullName,
        username: formData.username,
        email: formData.email,
      };
      setAuthState(newUser);
      toast({
        title: "Account created!",
        description: "Welcome to Sentellect. Let's personalize your experience.",
      });
      setLocation("/questionnaire");
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-[#004e92] flex items-center justify-center p-4">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute w-40 h-40 bg-primary-foreground/20 rounded-full top-[10%] left-[10%] animate-pulse" />
        <div className="absolute w-24 h-24 bg-primary-foreground/20 rounded-full bottom-[15%] right-[10%] animate-pulse delay-75" />
      </div>

      <Card className="w-full max-w-md relative z-10 shadow-xl">
        <CardHeader className="text-center pb-6">
          <div className="flex justify-center mb-4">
            <div className="w-14 h-14 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-2xl shadow-md">
              S
            </div>
          </div>
          <CardTitle className="text-3xl font-bold text-primary" data-testid="text-signup-title">Create Account</CardTitle>
          <CardDescription className="text-base">
            Join Sentellect and start your personalized learning journey
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fullName" className="font-medium">Full Name</Label>
              <Input
                id="fullName"
                data-testid="input-fullname"
                type="text"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="username" className="font-medium">Username</Label>
              <Input
                id="username"
                data-testid="input-username"
                type="text"
                placeholder="Choose a username"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="font-medium">Email</Label>
              <Input
                id="email"
                data-testid="input-email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="font-medium">Password</Label>
              <Input
                id="password"
                data-testid="input-password"
                type="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="font-medium">Confirm Password</Label>
              <Input
                id="confirmPassword"
                data-testid="input-confirm-password"
                type="password"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                required
              />
            </div>

            <Button
              type="submit"
              data-testid="button-signup"
              className="w-full"
              size="lg"
              disabled={isLoading}
            >
              {isLoading ? "Creating account..." : "Create Account"}
            </Button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-background text-muted-foreground">Already have an account?</span>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              data-testid="button-login-link"
              className="w-full"
              size="lg"
              onClick={() => setLocation("/login")}
            >
              Sign In
            </Button>

            <div className="text-center pt-4">
              <a 
                href="/"
                onClick={(e) => { e.preventDefault(); setLocation("/"); }}
                className="text-sm text-primary hover:underline font-medium cursor-pointer" 
                data-testid="link-back-home"
              >
                ← Back to Home
              </a>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
