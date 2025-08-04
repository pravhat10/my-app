import { Button } from "@/components/ui/button";
import { MessageCircle, Shield, Zap, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";

const LandingHero = () => {
  const navigate = useNavigate();

  return (
    <section className="min-h-screen flex flex-col bg-gradient-to-br from-background via-secondary to-accent">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 md:p-8">
        <div className="flex items-center space-x-2">
          <MessageCircle className="h-8 w-8 text-primary" />
          <span className="text-2xl font-bold text-foreground">PRAVAT</span>
        </div>
        <Button variant="outline" size="sm" onClick={() => navigate('/auth')}>
          Sign In
        </Button>
      </nav>

      {/* Hero Content */}
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
                Simple. Secure.
                <span className="text-primary"> Free.</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Send messages over Wi-Fi or data without SMS charges. 
                Connect with your existing contacts instantly - no usernames or passwords required.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="text-lg px-8 py-6 bg-primary hover:bg-primary-hover"
                onClick={() => navigate('/auth')}
              >
                Get Started Free
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                Learn More
              </Button>
            </div>

            {/* Features */}
            <div className="grid sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3">
                <Shield className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">End-to-end encrypted</span>
              </div>
              <div className="flex items-center space-x-3">
                <Zap className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">Real-time delivery</span>
              </div>
              <div className="flex items-center space-x-3">
                <Users className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">Contact sync</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex justify-center lg:justify-end">
            <img 
              src={heroImage} 
              alt="PRAVAT messaging interface" 
              className="max-w-full h-auto rounded-2xl shadow-elevated"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LandingHero;