import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, AlertTriangle, AlertCircle } from "lucide-react";

interface PatientStatusProps {
  heartRate?: number; // Rendre optionnel
  temperature?: number; // Rendre optionnel
}

const PatientStatus = ({ heartRate = 0, temperature = 0 }: PatientStatusProps) => {
  const getStatus = () => {
    if (temperature > 38.5 || heartRate > 100 || heartRate < 50) {
      return {
        status: "Alerte",
        color: "text-destructive",
        bg: "bg-destructive/10",
        icon: AlertCircle,
        message: "Anomalie détectée",
      };
    } else if (temperature > 37.8 || heartRate > 90 || heartRate < 60) {
      return {
        status: "Surveiller",
        color: "text-warning",
        bg: "bg-warning/10",
        icon: AlertTriangle,
        message: "Surveillance requise",
      };
    }
    return {
      status: "Stable",
      color: "text-success",
      bg: "bg-success/10",
      icon: CheckCircle,
      message: "État normal",
    };
  };

  const statusInfo = getStatus();
  const StatusIcon = statusInfo.icon;

  return (
    <Card className={`shadow-medical hover:shadow-glow transition-all duration-300 border-l-4 ${
      statusInfo.status === "Alerte" ? "border-l-destructive" : 
      statusInfo.status === "Surveiller" ? "border-l-warning" : "border-l-success"
    } group hover:scale-105`}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">Statut Patient</CardTitle>
        <div className={`p-2 rounded-lg ${statusInfo.bg}`}>
          <StatusIcon className={`h-5 w-5 ${statusInfo.color} ${statusInfo.status === "Stable" ? "animate-pulse-slow" : ""}`} />
        </div>
      </CardHeader>
      <CardContent>
        <div className={`text-4xl font-bold ${statusInfo.color} mb-1`}>{statusInfo.status}</div>
        <p className="text-xs text-muted-foreground">{statusInfo.message}</p>
      </CardContent>
    </Card>
  );
};

export default PatientStatus;