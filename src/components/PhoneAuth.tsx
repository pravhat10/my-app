import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { MessageCircle, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const PhoneAuth = () => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate phone verification
    setTimeout(() => {
      toast({
        title: "Verification sent!",
        description: "Check your phone for the verification code.",
      });
      setIsLoading(false);
    }, 1500);
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 bg-background">
      <div className="max-w-md w-full">
        <Card className="p-8 shadow-elevated">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <MessageCircle className="h-8 w-8 text-primary" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Welcome to PRAVAT
            </h1>
            <p className="text-muted-foreground">
              Enter your phone number to get started with secure messaging
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="phone" className="text-sm font-medium text-foreground">
                Phone Number
              </label>
              <Input
                id="phone"
                type="tel"
                placeholder="+1 (555) 123-4567"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="text-lg py-6"
                required
              />
              <p className="text-xs text-muted-foreground">
                We'll send a verification code to this number
              </p>
            </div>

            <Button 
              type="submit" 
              className="w-full text-lg py-6" 
              disabled={!phoneNumber || isLoading}
            >
              {isLoading ? (
                "Sending..."
              ) : (
                <>
                  Continue
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-xs text-muted-foreground">
              By continuing, you agree to our Terms of Service and Privacy Policy
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default PhoneAuth;