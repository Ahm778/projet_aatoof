import { useState, useEffect, useRef } from 'react';
import { apiService } from '@/services/api';
import { useWebSocket } from '@/hooks/useWebSocket';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import ECGChart from '@/components/dashboard/ECGChart';
import TemperatureChart from '@/components/dashboard/TemperatureChart';
import PatientStatus from '@/components/dashboard/PatientStatus';
import DeviceStatus from '@/components/dashboard/DeviceStatus';
import AlertSystem from '@/components/dashboard/AlertSystem';
import { Activity, Thermometer, Heart, Cpu, Wifi, WifiOff, RefreshCw } from 'lucide-react';

const Dashboard = () => {
  const [vitalSigns, setVitalSigns] = useState<any>(null);
  const [alerts, setAlerts] = useState<any[]>([]);
  const [patients, setPatients] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isConnected, setIsConnected] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [debugLog, setDebugLog] = useState<string[]>([]);
  
  const ecgDataRef = useRef<number[]>([]);

  const addDebugLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setDebugLog(prev => [...prev.slice(-10), `${timestamp} - ${message}`]);
  };

  // Écouter les données WebSocket en temps réel
  useWebSocket({
    onVitalSignsUpdate: (data) => {
      console.log('📊 Données temps réel reçues:', data);
      addDebugLog(`Données reçues: ${data.heartRate} BPM, ${data.temperature}°C`);
      
      setVitalSigns(data);
      setIsConnected(true);
      setLastUpdate(new Date());
      
      if (data.ecgData && Array.isArray(data.ecgData)) {
        ecgDataRef.current = [...ecgDataRef.current, ...data.ecgData];
        if (ecgDataRef.current.length > 200) {
          ecgDataRef.current = ecgDataRef.current.slice(-200);
        }
      }
      
      checkForAlerts(data);
    },
    onAlertTriggered: (alert) => {
      console.log('🚨 Alerte reçue:', alert);
      addDebugLog(`Alerte: ${alert.message}`);
      setAlerts(prev => [alert, ...prev]);
    },
    onConnected: () => {
      console.log('✅ WebSocket connecté');
      addDebugLog('Connexion WebSocket établie');
      setIsConnected(true);
    },
    onDisconnected: () => {
      console.log('❌ WebSocket déconnecté');
      addDebugLog('Connexion WebSocket perdue');
      setIsConnected(false);
    }
  });

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      setIsLoading(true);
      addDebugLog('Chargement des données initiales...');
      
      const [patientsData] = await Promise.all([
        apiService.getPatients()
      ]);

      setPatients(patientsData);
      addDebugLog('Données patients chargées');

    } catch (error) {
      console.error('❌ Erreur chargement données:', error);
      addDebugLog('Erreur chargement données initiales');
    } finally {
      setIsLoading(false);
    }
  };

  const checkForAlerts = (data: any) => {
    const newAlerts = [];
    
    if (data.heartRate > 100) {
      newAlerts.push({
        id: Date.now(),
        type: 'heart_rate_high',
        severity: 'warning',
        message: `Fréquence cardiaque élevée: ${data.heartRate} BPM`,
        timestamp: new Date().toLocaleTimeString()
      });
    }
    
    if (data.heartRate < 50) {
      newAlerts.push({
        id: Date.now() + 1,
        type: 'heart_rate_low',
        severity: 'error',
        message: `Fréquence cardiaque basse: ${data.heartRate} BPM`,
        timestamp: new Date().toLocaleTimeString()
      });
    }
    
    if (data.temperature > 38.5) {
      newAlerts.push({
        id: Date.now() + 2,
        type: 'temperature_high',
        severity: 'warning',
        message: `Température élevée: ${data.temperature}°C`,
        timestamp: new Date().toLocaleTimeString()
      });
    }
    
    if (newAlerts.length > 0) {
      setAlerts(prev => [...newAlerts, ...prev]);
    }
  };

  const handleClearAlert = (id: string | number) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  const handleRefresh = () => {
    addDebugLog('Rafraîchissement manuel');
    loadInitialData();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen p-6 bg-gradient-subtle flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Chargement des données...</p>
        </div>
      </div>
    );
  }

  const currentPatient = patients[0];

  return (
    <div className="min-h-screen p-6 bg-gradient-subtle">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header avec statut */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
              Tableau de Bord Médical
            </h1>
            <p className="text-muted-foreground">
              Surveillance en temps réel • Patient: {currentPatient?.name || 'N/A'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" onClick={handleRefresh}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Actualiser
            </Button>
            <Badge variant={isConnected ? "outline" : "destructive"} className="text-sm">
              {isConnected ? (
                <>
                  <Wifi className="h-3 w-3 mr-1" />
                  EN LIGNE
                </>
              ) : (
                <>
                  <WifiOff className="h-3 w-3 mr-1" />
                  HORS LIGNE
                </>
              )}
            </Badge>
            <Badge variant="outline" className="text-sm">
              {lastUpdate ? `MAJ: ${lastUpdate.toLocaleTimeString()}` : 'En attente...'}
            </Badge>
          </div>
        </div>

        <AlertSystem alerts={alerts} onClearAlert={handleClearAlert} />

        {/* Quick Stats */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card className="shadow-medical border-l-4 border-l-primary">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Fréquence Cardiaque</CardTitle>
              <div className="p-2 rounded-lg bg-gradient-primary">
                <Heart className="h-5 w-5 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-primary mb-1">
                {vitalSigns?.heartRate || '--'}
              </div>
              <p className="text-xs text-muted-foreground">Battements par minute</p>
              {!vitalSigns && (
                <p className="text-xs text-warning mt-1">En attente de données...</p>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-medical border-l-4 border-l-secondary">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Température</CardTitle>
              <div className="p-2 rounded-lg bg-gradient-health">
                <Thermometer className="h-5 w-5 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-secondary mb-1">
                {vitalSigns?.temperature ? `${vitalSigns.temperature.toFixed(1)}°C` : '--'}
              </div>
              <p className="text-xs text-muted-foreground">Corporelle</p>
            </CardContent>
          </Card>

          <PatientStatus 
            heartRate={vitalSigns?.heartRate || 0} 
            temperature={vitalSigns?.temperature || 0} 
          />
          
          <DeviceStatus />
        </div>

        {/* Section Debug (visible seulement en développement) */}
        <Card className="bg-muted/50">
          <CardHeader>
            <CardTitle className="text-sm flex items-center gap-2">
              <Cpu className="h-4 w-4" />
              Journal de Debug
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1 max-h-32 overflow-y-auto">
              {debugLog.length === 0 ? (
                <p className="text-sm text-muted-foreground">En attente d'événements...</p>
              ) : (
                debugLog.map((log, index) => (
                  <div key={index} className="text-xs font-mono p-1 rounded bg-background">
                    {log}
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Charts */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="shadow-medical">
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gradient-primary">
                    <Activity className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">ECG Temps Réel</CardTitle>
                    <p className="text-xs text-muted-foreground mt-1">
                      {isConnected ? 'Données en direct' : 'En attente de connexion'}
                    </p>
                  </div>
                </div>
                <Badge className={isConnected ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}>
                  {isConnected ? 'LIVE' : 'OFFLINE'}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <ECGChart 
                data={ecgDataRef.current} 
                heartRate={vitalSigns?.heartRate || 0} 
              />
            </CardContent>
          </Card>

          <Card className="shadow-medical">
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gradient-health">
                    <Thermometer className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">Température</CardTitle>
                    <p className="text-xs text-muted-foreground mt-1">Évolution</p>
                  </div>
                </div>
                <Badge className="bg-secondary/10 text-secondary">5min</Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <TemperatureChart 
                data={vitalSigns ? [{
                  time: new Date().toLocaleTimeString(),
                  temp: vitalSigns.temperature
                }] : []} 
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;