import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Settings as SettingsIcon, Wifi, Battery, Bell } from "lucide-react";

const Settings = () => {
  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Paramètres Système</h1>
        <p className="text-muted-foreground mt-1">Configuration du boîtier et alertes</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="shadow-medical">
          <CardHeader>
            <div className="flex items-center gap-2">
              <SettingsIcon className="h-5 w-5 text-primary" />
              <CardTitle>Configuration ECG</CardTitle>
            </div>
            <CardDescription>Paramètres du capteur AD8232</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="sampling-rate">Fréquence d'Échantillonnage</Label>
              <div className="flex items-center gap-4">
                <Slider
                  id="sampling-rate"
                  defaultValue={[500]}
                  max={1000}
                  min={100}
                  step={50}
                  className="flex-1"
                />
                <Badge variant="secondary">500 Hz</Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                Fréquence de capture des données ECG (100-1000 Hz)
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="filter">Filtre Anti-Bruit</Label>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Activer filtre 50 Hz</span>
                <Switch id="filter" defaultChecked />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="gain">Gain Amplificateur</Label>
              <Input id="gain" type="number" defaultValue="1000" />
              <p className="text-xs text-muted-foreground">
                Amplification du signal (recommandé: 1000)
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-medical">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-warning" />
              <CardTitle>Alertes et Seuils</CardTitle>
            </div>
            <CardDescription>Configuration des notifications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="temp-threshold">Seuil Température (°C)</Label>
              <Input id="temp-threshold" type="number" step="0.1" defaultValue="38.5" />
              <p className="text-xs text-muted-foreground">
                Température déclenchant une alerte
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="hr-min">Fréquence Cardiaque Min (BPM)</Label>
              <Input id="hr-min" type="number" defaultValue="50" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="hr-max">Fréquence Cardiaque Max (BPM)</Label>
              <Input id="hr-max" type="number" defaultValue="100" />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Alertes sonores</span>
                <Switch defaultChecked />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Notifications email</span>
                <Switch />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-medical">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Wifi className="h-5 w-5 text-primary" />
              <CardTitle>Connexion IoT</CardTitle>
            </div>
            <CardDescription>Paramètres réseau du boîtier</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="interval">Intervalle d'Envoi (secondes)</Label>
              <Input id="interval" type="number" defaultValue="5" />
              <p className="text-xs text-muted-foreground">
                Fréquence de transmission des données
              </p>
            </div>

            <div className="space-y-2">
              <Label>État Bluetooth</Label>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <span className="text-sm">Boîtier MED-001</span>
                <Badge variant="secondary">Connecté</Badge>
              </div>
            </div>

            <div className="space-y-2">
              <Label>État Wi-Fi</Label>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <span className="text-sm">MediWatch_Network</span>
                <Badge variant="secondary">Signal Fort</Badge>
              </div>
            </div>

            <Button className="w-full" variant="outline">
              Réappairer Dispositif
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-medical">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Battery className="h-5 w-5 text-success" />
              <CardTitle>Gestion Énergie</CardTitle>
            </div>
            <CardDescription>Optimisation batterie</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Mode économie d'énergie</span>
                <Switch />
              </div>
              <p className="text-xs text-muted-foreground">
                Réduit la fréquence d'envoi en cas de batterie faible
              </p>
            </div>

            <div className="space-y-2">
              <Label>Niveau Batterie Actuel</Label>
              <div className="flex items-center gap-4">
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-success" style={{ width: "85%" }} />
                </div>
                <Badge variant="secondary">85%</Badge>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="low-battery">Seuil Batterie Faible (%)</Label>
              <Input id="low-battery" type="number" defaultValue="20" />
            </div>

            <Button className="w-full" variant="secondary">
              Vérifier Mises à Jour (OTA)
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-medical">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">Informations Système</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Version firmware: v2.1.3 | Dernière mise à jour: 15/03/2024
              </p>
            </div>
            <Button>Sauvegarder Paramètres</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;
