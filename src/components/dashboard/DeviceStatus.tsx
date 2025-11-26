import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cpu, Battery, Wifi, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const DeviceStatus = () => {
  const batteryLevel = 85;
  const signalStrength = 4;
  const lastUpdate = new Date().toLocaleTimeString();

  return (
    <Card className="shadow-card border-l-4 border-l-accent">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">État du Boîtier</CardTitle>
        <Cpu className="h-4 w-4 text-accent" />
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm">
            <Battery className={`h-4 w-4 ${batteryLevel > 20 ? "text-success" : "text-destructive"}`} />
            <span className="text-muted-foreground">Batterie</span>
          </div>
          <Badge variant={batteryLevel > 20 ? "secondary" : "destructive"}>{batteryLevel}%</Badge>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm">
            <Wifi className="h-4 w-4 text-primary" />
            <span className="text-muted-foreground">Signal</span>
          </div>
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className={`w-1 h-3 rounded-sm ${
                  i < signalStrength ? "bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Dernière sync</span>
          </div>
          <span className="text-xs font-medium">{lastUpdate}</span>
        </div>
      </CardContent>
    </Card>
  );
};

export default DeviceStatus;
