import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { X, AlertTriangle, AlertCircle, Info } from "lucide-react";

interface AlertItem {
  id: string | number; // Accepter string ET number
  type: string;
  severity: "info" | "warning" | "error";
  message: string;
  timestamp: string;
}

interface AlertSystemProps {
  alerts: AlertItem[];
  onClearAlert: (id: string | number) => void; // Accepter string ET number
}

const AlertSystem = ({ alerts, onClearAlert }: AlertSystemProps) => {
  if (alerts.length === 0) return null;

  const getAlertIcon = (severity: string) => {
    switch (severity) {
      case "error":
        return <AlertCircle className="h-5 w-5" />;
      case "warning":
        return <AlertTriangle className="h-5 w-5" />;
      default:
        return <Info className="h-5 w-5" />;
    }
  };

  const getAlertVariant = (severity: string) => {
    switch (severity) {
      case "error":
        return "destructive";
      case "warning":
        return "default";
      default:
        return "default";
    }
  };

  return (
    <div className="space-y-2">
      {alerts.map((alert) => (
        <Alert
          key={alert.id}
          variant={getAlertVariant(alert.severity)}
          className="shadow-medical animate-in slide-in-from-top-5"
        >
          {getAlertIcon(alert.severity)}
          <AlertDescription className="flex items-center justify-between gap-4">
            <div className="flex-1">
              <div className="font-medium">{alert.message}</div>
              <div className="text-xs opacity-80 mt-1">{alert.timestamp}</div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              onClick={() => onClearAlert(alert.id)}
            >
              <X className="h-4 w-4" />
            </Button>
          </AlertDescription>
        </Alert>
      ))}
    </div>
  );
};

export default AlertSystem;