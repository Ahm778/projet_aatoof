import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, Activity, AlertCircle } from "lucide-react";

const Onboarding = () => {
  const [step, setStep] = useState(0);
  const navigate = useNavigate();

  const steps = [
    {
      icon: Heart,
      title: "Surveillance ECG en Temps Réel",
      description: "Visualisez l'activité cardiaque de vos patients avec des graphiques haute résolution mis à jour en continu. Détection automatique des anomalies.",
    },
    {
      icon: Activity,
      title: "Température Corporelle Continue",
      description: "Suivi précis de la température corporelle avec alertes automatiques intelligentes en cas d'anomalie détectée.",
    },
    {
      icon: AlertCircle,
      title: "Système d'Alertes Intelligent",
      description: "Notifications instantanées pour toute irrégularité détectée, assurant une intervention rapide et efficace auprès de vos patients.",
    },
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      localStorage.setItem("onboarding_completed", "true");
      navigate("/dashboard");
    }
  };

  const handleSkip = () => {
    localStorage.setItem("onboarding_completed", "true");
    navigate("/dashboard");
  };

  const StepIcon = steps[step].icon;

  return (
    <div className="min-h-screen bg-gradient-subtle flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-primary opacity-20 rounded-full blur-3xl -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-health opacity-20 rounded-full blur-3xl -ml-48 -mb-48"></div>

      <Card className="w-full max-w-3xl p-10 shadow-glow border-2 border-border/50 relative z-10 animate-fade-in backdrop-blur-sm bg-card/95">
        <div className="text-center space-y-8">
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow animate-pulse-slow">
                <StepIcon className="w-16 h-16 text-white" />
              </div>
              <div className="absolute inset-0 w-32 h-32 rounded-full bg-gradient-primary opacity-30 animate-ping"></div>
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-foreground animate-fade-in">{steps[step].title}</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-in">
              {steps[step].description}
            </p>
          </div>

          <div className="flex justify-center gap-3 py-6">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`h-3 rounded-full transition-all duration-500 ${
                  index === step ? "w-12 bg-gradient-primary shadow-glow" : "w-3 bg-muted hover:bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>

          <div className="flex gap-4 justify-center pt-6">
            <Button 
              variant="outline" 
              onClick={handleSkip}
              className="min-w-32 hover:bg-muted hover:border-primary/50 transition-all"
            >
              Passer
            </Button>
            <Button 
              onClick={handleNext} 
              className="min-w-32 bg-gradient-primary hover:opacity-90 shadow-glow transition-all hover:scale-105"
            >
              {step === steps.length - 1 ? "Commencer" : "Suivant"}
            </Button>
          </div>

          <div className="pt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse-slow"></div>
            <span>Système MediWatch • Interface Professionnelle</span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Onboarding;
