import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { User, Heart, Thermometer, Activity, Calendar, FileText, Download, Pill, AlertCircle, CheckCircle2, TrendingUp, Shield, Clock } from "lucide-react";

const Patient = () => {
  return (
    <div className="min-h-screen p-6 bg-gradient-subtle">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Premium Header with gradient */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-primary p-8 shadow-glow animate-fade-in">
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20 border-4 border-white/30 shadow-lg">
                <AvatarFallback className="bg-white/20 backdrop-blur-sm text-white text-3xl font-bold">
                  JD
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">Jean Dupont</h1>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm">
                    <User className="h-3 w-3 mr-1" />
                    ID: MED-2024-001
                  </Badge>
                  <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm">
                    45 ans • 75 kg • A+
                  </Badge>
                  <Badge className="bg-success/90 text-white border-success backdrop-blur-sm">
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    Stable
                  </Badge>
                </div>
              </div>
            </div>
            <Button className="bg-white/20 hover:bg-white/30 text-white border-white/30 backdrop-blur-sm shadow-lg">
              <Download className="h-4 w-4 mr-2" />
              Rapport PDF
            </Button>
          </div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-2xl -ml-32 -mb-32"></div>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-4 animate-fade-in">
          <Card className="shadow-medical hover:shadow-glow transition-all duration-300 border-l-4 border-l-primary group hover:scale-105">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-gradient-primary shadow-glow">
                  <Heart className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Fréquence</p>
                  <p className="text-2xl font-bold text-primary">72 BPM</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-medical hover:shadow-glow transition-all duration-300 border-l-4 border-l-secondary group hover:scale-105">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-gradient-health shadow-glow">
                  <Thermometer className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Température</p>
                  <p className="text-2xl font-bold text-secondary">37.1°C</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-medical hover:shadow-glow transition-all duration-300 border-l-4 border-l-warning group hover:scale-105">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-warning/20">
                  <Shield className="h-6 w-6 text-warning" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Alertes</p>
                  <p className="text-2xl font-bold text-warning">2</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-medical hover:shadow-glow transition-all duration-300 border-l-4 border-l-success group hover:scale-105">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-success/20">
                  <Clock className="h-6 w-6 text-success" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Surveillance</p>
                  <p className="text-2xl font-bold text-success">12j</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content - Observations & Diagnostics */}
        <div className="grid lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 shadow-medical hover:shadow-glow transition-all duration-300 animate-fade-in">
            <CardHeader className="border-b border-border/50 bg-gradient-subtle">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gradient-primary shadow-glow">
                    <FileText className="h-5 w-5 text-white" />
                  </div>
                  Observations Récentes
                </CardTitle>
                <Button variant="outline" size="sm" className="hover:bg-primary/10">Voir tout</Button>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {[
                  { 
                    date: "12 Jan 2024", 
                    title: "Consultation Cardiologie",
                    note: "ECG normal, rythme sinusal régulier. Fréquence cardiaque stable entre 65-75 BPM.", 
                    type: "success", 
                    icon: CheckCircle2 
                  },
                  { 
                    date: "10 Jan 2024", 
                    title: "Surveillance Température",
                    note: "Température corporelle stable dans la plage normale (36.5°C - 37.2°C).", 
                    type: "success", 
                    icon: Thermometer 
                  },
                  { 
                    date: "08 Jan 2024", 
                    title: "Alerte Fièvre",
                    note: "Légère fièvre détectée (38.2°C) - Traitement antipyrétique administré", 
                    type: "warning", 
                    icon: AlertCircle 
                  },
                  { 
                    date: "05 Jan 2024", 
                    title: "Contrôle Routine",
                    note: "Patient en bonne voie de rétablissement. Tous paramètres vitaux normaux.", 
                    type: "success", 
                    icon: CheckCircle2 
                  },
                ].map((obs, i) => (
                  <div 
                    key={i} 
                    className="group flex gap-4 items-start p-5 rounded-xl border-2 border-border hover:border-primary/50 hover:bg-primary/5 transition-all duration-200 hover:shadow-medical cursor-pointer"
                  >
                    <div className={`p-3 rounded-xl shadow-sm ${
                      obs.type === 'success' ? 'bg-success/10 group-hover:bg-success/20' : 'bg-warning/10 group-hover:bg-warning/20'
                    }`}>
                      <obs.icon className={`h-6 w-6 ${
                        obs.type === 'success' ? 'text-success' : 'text-warning'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <p className="text-sm font-semibold text-muted-foreground">{obs.date}</p>
                      </div>
                      <h4 className="font-bold text-foreground mb-1 text-lg">{obs.title}</h4>
                      <p className="text-sm text-muted-foreground">{obs.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            {/* Diagnostics */}
            <Card className="shadow-medical hover:shadow-glow transition-all duration-300 animate-fade-in">
              <CardHeader className="border-b border-border/50 bg-gradient-subtle">
                <CardTitle className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-secondary/20">
                    <Activity className="h-5 w-5 text-secondary" />
                  </div>
                  Diagnostics
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                {[
                  { condition: "Hypertension", status: "Sous contrôle", trend: "stable", color: "secondary" },
                  { condition: "Surveillance post-op", status: "Suivi régulier", trend: "improving", color: "primary" },
                ].map((diag, i) => (
                  <div key={i} className="p-4 bg-gradient-subtle rounded-xl border-2 border-border hover:border-secondary/50 transition-all hover:shadow-card">
                    <div className="flex justify-between items-start mb-3">
                      <span className="font-bold text-foreground text-lg">{diag.condition}</span>
                      <TrendingUp className={`h-5 w-5 ${
                        diag.trend === 'improving' ? 'text-success' : 'text-muted-foreground'
                      }`} />
                    </div>
                    <Badge variant="outline" className="text-xs bg-background">{diag.status}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Traitements */}
            <Card className="shadow-medical hover:shadow-glow transition-all duration-300 animate-fade-in">
              <CardHeader className="border-b border-border/50 bg-gradient-subtle">
                <CardTitle className="flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-accent/20">
                    <Pill className="h-5 w-5 text-accent" />
                  </div>
                  Traitements
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-3">
                {[
                  { med: "Bêta-bloquant", dose: "50mg", freq: "1x/jour" },
                  { med: "Aspirine", dose: "100mg", freq: "1x/jour" },
                ].map((med, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-gradient-subtle rounded-xl border border-border hover:border-accent/50 hover:shadow-card transition-all">
                    <div>
                      <p className="font-bold text-foreground">{med.med}</p>
                      <p className="text-sm text-muted-foreground">{med.dose} • {med.freq}</p>
                    </div>
                    <Pill className="h-5 w-5 text-accent" />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Allergies */}
            <Card className="shadow-medical hover:shadow-glow transition-all duration-300 border-l-4 border-l-warning animate-fade-in">
              <CardHeader className="bg-warning/5">
                <CardTitle className="flex items-center gap-2 text-sm">
                  <AlertCircle className="h-4 w-4 text-warning" />
                  Allergies Connues
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="space-y-2">
                  {["Pénicilline", "Pollen"].map((allergy, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <div className="w-2 h-2 rounded-full bg-warning animate-pulse-slow"></div>
                      <span className="font-medium">{allergy}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Graphiques Vitaux */}
        <Card className="shadow-medical hover:shadow-glow transition-all duration-300 animate-fade-in">
          <CardHeader className="border-b border-border/50 bg-gradient-subtle">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <CardTitle className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-gradient-primary shadow-glow">
                    <TrendingUp className="h-5 w-5 text-white" />
                  </div>
                  Évolution Physiologique
                </CardTitle>
                <CardDescription>Données des 7 derniers jours</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="hover:bg-primary/10">7j</Button>
                <Button variant="outline" size="sm" className="hover:bg-primary/10">30j</Button>
                <Button variant="outline" size="sm" className="hover:bg-primary/10">6m</Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
                    <Heart className="h-4 w-4" />
                    Fréquence Cardiaque
                  </span>
                  <Badge className="bg-success/10 text-success border-success/20">Normal</Badge>
                </div>
                <div className="h-32 bg-gradient-health/10 rounded-xl flex items-end justify-around p-3 gap-2 border border-border">
                  {[65, 70, 68, 72, 71, 69, 72].map((val, i) => (
                    <div 
                      key={i} 
                      className="flex-1 bg-gradient-health rounded-t-lg transition-all hover:opacity-80 cursor-pointer shadow-sm hover:shadow-md"
                      style={{ height: `${(val / 100) * 100}%` }}
                      title={`${val} BPM`}
                    ></div>
                  ))}
                </div>
                <div className="flex items-baseline gap-2">
                  <p className="text-3xl font-bold text-success">72</p>
                  <span className="text-sm text-muted-foreground">BPM</span>
                  <span className="text-xs text-muted-foreground ml-auto">↑ +2 BPM</span>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
                    <Thermometer className="h-4 w-4" />
                    Température Corporelle
                  </span>
                  <Badge className="bg-success/10 text-success border-success/20">Normal</Badge>
                </div>
                <div className="h-32 bg-gradient-primary/10 rounded-xl flex items-end justify-around p-3 gap-2 border border-border">
                  {[37.0, 37.1, 37.2, 37.1, 36.9, 37.0, 37.1].map((val, i) => (
                    <div 
                      key={i} 
                      className="flex-1 bg-gradient-primary rounded-t-lg transition-all hover:opacity-80 cursor-pointer shadow-sm hover:shadow-md"
                      style={{ height: `${((val - 36) / 2) * 100}%` }}
                      title={`${val}°C`}
                    ></div>
                  ))}
                </div>
                <div className="flex items-baseline gap-2">
                  <p className="text-3xl font-bold text-primary">37.1</p>
                  <span className="text-sm text-muted-foreground">°C</span>
                  <span className="text-xs text-muted-foreground ml-auto">↓ -0.1°C</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Patient;
