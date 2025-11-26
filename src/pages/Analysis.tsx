import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Activity, Download, Play, Pause } from "lucide-react";
import { useState } from "react";

const Analysis = () => {
  const [isRecording, setIsRecording] = useState(false);

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Analyse des Signaux</h1>
          <p className="text-muted-foreground mt-1">Visualisation et traitement avancés</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Exporter
          </Button>
          <Button
            size="sm"
            variant={isRecording ? "destructive" : "default"}
            onClick={() => setIsRecording(!isRecording)}
          >
            {isRecording ? (
              <>
                <Pause className="h-4 w-4 mr-2" />
                Arrêter
              </>
            ) : (
              <>
                <Play className="h-4 w-4 mr-2" />
                Démarrer
              </>
            )}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="ecg" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="ecg">Analyse ECG</TabsTrigger>
          <TabsTrigger value="temperature">Température</TabsTrigger>
        </TabsList>

        <TabsContent value="ecg" className="space-y-6">
          <Card className="shadow-medical">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-primary" />
                  <CardTitle>Analyseur ECG Avancé</CardTitle>
                </div>
                <Badge variant="secondary">AD8232 - Haute Précision</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="h-64 bg-muted/30 rounded-lg border-2 border-primary/20 flex items-center justify-center">
                <p className="text-muted-foreground">Graphique ECG avec filtres en temps réel</p>
              </div>

              <div className="grid gap-4 md:grid-cols-4">
                <Card className="border-l-4 border-l-primary">
                  <CardContent className="pt-6">
                    <p className="text-sm text-muted-foreground">Fréquence</p>
                    <p className="text-2xl font-bold text-primary">72 BPM</p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-secondary">
                  <CardContent className="pt-6">
                    <p className="text-sm text-muted-foreground">HRV</p>
                    <p className="text-2xl font-bold text-secondary">45 ms</p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-success">
                  <CardContent className="pt-6">
                    <p className="text-sm text-muted-foreground">Amplitude</p>
                    <p className="text-2xl font-bold text-success">1.2 mV</p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-accent">
                  <CardContent className="pt-6">
                    <p className="text-sm text-muted-foreground">Qualité</p>
                    <p className="text-2xl font-bold text-accent">98%</p>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-medium">Détection Automatique</h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                  <Badge variant="outline">Onde P: 0.08s</Badge>
                  <Badge variant="outline">QRS: 0.10s</Badge>
                  <Badge variant="outline">Onde T: 0.16s</Badge>
                  <Badge variant="outline">PR: 0.16s</Badge>
                  <Badge variant="outline">QT: 0.40s</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="temperature" className="space-y-6">
          <Card className="shadow-medical">
            <CardHeader>
              <CardTitle>Historique Température</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="h-64 bg-muted/30 rounded-lg border-2 border-secondary/20 flex items-center justify-center">
                <p className="text-muted-foreground">Graphique température avec seuils</p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <Card className="border-l-4 border-l-success">
                  <CardContent className="pt-6">
                    <p className="text-sm text-muted-foreground">Minimale</p>
                    <p className="text-2xl font-bold text-foreground">36.2°C</p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-primary">
                  <CardContent className="pt-6">
                    <p className="text-sm text-muted-foreground">Moyenne</p>
                    <p className="text-2xl font-bold text-foreground">36.8°C</p>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-warning">
                  <CardContent className="pt-6">
                    <p className="text-sm text-muted-foreground">Maximale</p>
                    <p className="text-2xl font-bold text-foreground">37.4°C</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Analysis;
