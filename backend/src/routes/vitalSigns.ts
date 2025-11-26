import express from 'express';

const router = express.Router();

// Stockage des données ECG en mémoire (en production, utiliser une base de données)
let ecgData: any[] = [];
let vitalSigns = [
  {
    id: "1",
    patientId: "1",
    heartRate: 72,
    temperature: 37.1,
    ecgData: JSON.stringify(Array.from({length: 100}, (_, i) => Math.sin(i * 0.1) * 100 + 2000)),
    timestamp: new Date().toISOString()
  }
];

// GET /api/vital-signs - Récupérer les signes vitaux
router.get('/', (req, res) => {
  const { patientId, limit = 100 } = req.query;
  
  let filteredData = vitalSigns;
  if (patientId) {
    filteredData = vitalSigns.filter(vs => vs.patientId === patientId);
  }
  
  filteredData = filteredData.slice(0, parseInt(limit as string));
  res.json(filteredData);
});

// GET /api/vital-signs/ecg - Récupérer les données ECG brutes
router.get('/ecg', (req, res) => {
  const { limit = 100 } = req.query;
  const data = ecgData.slice(-parseInt(limit as string));
  res.json(data);
});

// POST /api/vital-signs - Créer de nouveaux signes vitaux
router.post('/', (req, res) => {
  const { patientId, heartRate, temperature, ecgData: newEcgData } = req.body;
  
  const newVitalSign = {
    id: (vitalSigns.length + 1).toString(),
    patientId,
    heartRate,
    temperature,
    ecgData: JSON.stringify(newEcgData || []),
    timestamp: new Date().toISOString()
  };
  
  vitalSigns.push(newVitalSign);
  
  // Stocker aussi les données ECG brutes
  if (newEcgData && Array.isArray(newEcgData)) {
    ecgData.push({
      patientId,
      data: newEcgData,
      timestamp: new Date().toISOString()
    });
    
    // Garder seulement les 1000 derniers points
    if (ecgData.length > 1000) {
      ecgData = ecgData.slice(-1000);
    }
  }
  
  res.status(201).json(newVitalSign);
});

export default router;