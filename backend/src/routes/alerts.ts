import express from 'express';

const router = express.Router();

// Données simulées pour les alertes
let alerts = [
  {
    id: "1",
    patientId: "1",
    type: "temperature",
    severity: "medium",
    message: "Température légèrement élevée détectée",
    isActive: true,
    timestamp: new Date().toISOString()
  }
];

// GET /api/alerts - Récupérer les alertes
router.get('/', (req, res) => {
  const { activeOnly = "true" } = req.query;
  
  let filteredAlerts = alerts;
  if (activeOnly === "true") {
    filteredAlerts = alerts.filter(alert => alert.isActive);
  }
  
  res.json(filteredAlerts);
});

// POST /api/alerts - Créer une nouvelle alerte
router.post('/', (req, res) => {
  const { patientId, type, severity, message } = req.body;
  
  const newAlert = {
    id: (alerts.length + 1).toString(),
    patientId,
    type,
    severity,
    message,
    isActive: true,
    timestamp: new Date().toISOString()
  };
  
  alerts.push(newAlert);
  res.status(201).json(newAlert);
});

// PUT /api/alerts/:id/resolve - Résoudre une alerte
router.put('/:id/resolve', (req, res) => {
  const alert = alerts.find(a => a.id === req.params.id);
  if (!alert) {
    return res.status(404).json({ error: 'Alert not found' });
  }
  
  alert.isActive = false;
  res.json(alert);
});

export default router;