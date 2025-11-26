import express from 'express';

const router = express.Router();

// Données simulées pour les devices
const devices = [
  {
    id: "1",
    deviceId: "MED-001",
    name: "Boîtier Principal",
    batteryLevel: 85,
    signalStrength: 4,
    isOnline: true,
    lastSeen: new Date().toISOString(),
    settings: JSON.stringify({
      samplingRate: 500,
      noiseFilter: true,
      amplifierGain: 1000
    })
  }
];

// GET /api/devices - Récupérer tous les devices
router.get('/', (req, res) => {
  res.json(devices);
});

// GET /api/devices/:id - Récupérer un device par ID
router.get('/:id', (req, res) => {
  const device = devices.find(d => d.id === req.params.id);
  if (!device) {
    return res.status(404).json({ error: 'Device not found' });
  }
  res.json(device);
});

export default router;