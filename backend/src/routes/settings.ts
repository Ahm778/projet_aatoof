import express from 'express';

const router = express.Router();

// Données simulées pour les paramètres
let systemSettings = {
  id: "1",
  ecgSamplingRate: 500,
  noiseFilter: true,
  amplifierGain: 1000,
  tempThreshold: 38.5,
  hrMinThreshold: 50,
  hrMaxThreshold: 100,
  soundAlerts: true,
  emailAlerts: false,
  dataInterval: 5,
  lowBatteryThreshold: 20
};

// GET /api/settings - Récupérer les paramètres
router.get('/', (req, res) => {
  res.json(systemSettings);
});

// PUT /api/settings - Mettre à jour les paramètres
router.put('/', (req, res) => {
  systemSettings = { ...systemSettings, ...req.body };
  res.json(systemSettings);
});

export default router;