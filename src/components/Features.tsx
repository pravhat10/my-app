import { Phone, Wifi, Bell, Lock, Smartphone, Globe } from "lucide-react";
import { Card } from "@/components/ui/card";

const Features = () => {
  const features = [
    {
      icon: Phone,
      title: "Your Phone Number",
      description: "No usernames or passwords. Just use your existing mobile number to connect instantly."
    },
    {
      icon: Wifi,
      title: "Internet Messaging",
      description: "Send messages over Wi-Fi or mobile data. No SMS charges, ever."
    },
    {
      icon: Bell,
      title: "Real-time Notifications",
      description: "Get instant push notifications for new messages, even when the app is closed."
    },
    {
      icon: Lock,
      title: "Secure & Private",
      description: "Your messages are protected with end-to-end encryption for complete privacy."
    },
    {
      icon: Smartphone,
      title: "Contact Sync",
      description: "Automatically discover which of your contacts are using PRAVAT."
    },
    {
      icon: Globe,
      title: "Cross-Platform",
      description: "Available on all your devices with seamless synchronization."
    }
  ];

  return (
    <section className="py-24 px-6 bg-chat-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Everything you need in a messaging app
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Built for simplicity, security, and speed. No bloat, no complexity - just pure messaging.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <Card key={feature.title} className="p-6 hover:shadow-card transition-all duration-300 border-border/50">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;