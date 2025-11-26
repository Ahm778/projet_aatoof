import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import WebSocket, { WebSocketServer } from 'ws';

// Import des routes
import patientRoutes from './routes/patients.js';
import deviceRoutes from './routes/devices.js';
import vitalSignsRoutes from './routes/vitalSigns.js';
import alertsRoutes from './routes/alerts.js';
import settingsRoutes from './routes/settings.js';

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/patients', patientRoutes);
app.use('/api/devices', deviceRoutes);
app.use('/api/vital-signs', vitalSignsRoutes);
app.use('/api/alerts', alertsRoutes);
app.use('/api/settings', settingsRoutes);

// Route de santé
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'MediWatch Backend is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// WebSocket pour les données en temps réel
// WebSocket pour les données en temps réel
const wss = new WebSocketServer({ port: 8081 });

wss.on('connection', (ws: WebSocket) => {
  console.log('🔌 ESP32 connecté');
  
  ws.on('message', (message: Buffer) => {
    try {
      const dataString = message.toString();
      console.log('📥 Message brut reçu:', dataString);
      
      const data = JSON.parse(dataString);
      console.log('📊 Données ESP32 parsées:', {
        patientId: data.patientId,
        heartRate: data.heartRate,
        temperature: data.temperature,
        timestamp: data.timestamp
      });
      
      // Diffuser les données à tous les clients connectés
      io.emit('vital-signs-update', data);
      
      // Traiter les alertes
      processAlerts(data);
      
    } catch (error) {
      console.error('❌ Erreur parsing données ESP32:', error);
      console.log('Message reçu (brut):', message.toString());
    }
  });
  
  ws.on('close', () => {
    console.log('🔌 ESP32 déconnecté');
  });
  
  ws.on('error', (error) => {
    console.error('❌ Erreur WebSocket ESP32:', error);
  });
});

// Socket.io pour le frontend
io.on('connection', (socket: any) => {
  console.log('🌐 Frontend client connecté:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('🌐 Frontend client déconnecté:', socket.id);
  });
  
  // Log quand le frontend reçoit des données
  socket.on('vital-signs-update', (data: any) => {
    console.log('📤 Données envoyées au frontend:', {
      patientId: data.patientId,
      heartRate: data.heartRate,
      temperature: data.temperature
    });
  });
});

// Traitement des alertes
function processAlerts(data: any) {
  const { heartRate, temperature, patientId = "1" } = data;
  
  // Vérifier les seuils et créer des alertes si nécessaire
  if (heartRate > 100 || heartRate < 50) {
    const alertData = {
      patientId,
      type: 'heart_rate',
      severity: heartRate > 100 || heartRate < 40 ? 'high' : 'medium',
      message: `Fréquence cardiaque anormale: ${heartRate} BPM`,
      timestamp: new Date().toISOString()
    };
    
    console.log('🚨 Alert triggered:', alertData);
    io.emit('alert-triggered', alertData);
  }
  
  if (temperature > 38.5) {
    const alertData = {
      patientId,
      type: 'temperature',
      severity: temperature > 39.5 ? 'high' : 'medium',
      message: `Température élevée: ${temperature}°C`,
      timestamp: new Date().toISOString()
    };
    
    console.log('🚨 Alert triggered:', alertData);
    io.emit('alert-triggered', alertData);
  }
}

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 MediWatch backend running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🔌 WebSocket server running on port 8081`);
  console.log(`🌐 Frontend WebSocket: http://localhost:${PORT}`);
  console.log(`📋 Available endpoints:`);
  console.log(`   GET  http://localhost:${PORT}/api/patients`);
  console.log(`   GET  http://localhost:${PORT}/api/devices`);
  console.log(`   GET  http://localhost:${PORT}/api/vital-signs`);
  console.log(`   GET  http://localhost:${PORT}/api/alerts`);
  console.log(`   GET  http://localhost:${PORT}/api/settings`);
});