import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { mockUser, setAuthState } from "@/lib/mockData";

export default function Login() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    await new Promise(resolve => setTimeout(resolve, 500));

    if (username && password) {
      setAuthState(mockUser);
      toast({
        title: "Welcome back!",
        description: "You have successfully logged in.",
      });
      setLocation("/questionnaire");
    } else {
      toast({
        title: "Login failed",
        description: "Please enter both username and password.",
        variant: "destructive",
      });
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
          <CardTitle className="text-3xl font-bold text-primary" data-testid="text-login-title">Welcome Back</CardTitle>
          <CardDescription className="text-base">
            Sign in to continue your learning journey
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="username" className="font-medium">Username or Email</Label>
              <Input
                id="username"
                data-testid="input-username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="font-medium">Password</Label>
              <Input
                id="password"
                data-testid="input-password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-border" />
                <span className="text-muted-foreground">Remember me</span>
              </label>
              <a href="#" className="text-primary hover:underline font-medium">
                Forgot password?
              </a>
            </div>

            <Button
              type="submit"
              data-testid="button-login"
              className="w-full"
              size="lg"
              disabled={isLoading}
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-background text-muted-foreground">New to Sentellect?</span>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              data-testid="button-signup-link"
              className="w-full"
              size="lg"
              onClick={() => setLocation("/signup")}
            >
              Create Account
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
