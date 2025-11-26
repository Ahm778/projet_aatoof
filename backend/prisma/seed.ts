import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Créer un patient de test
  const patient = await prisma.patient.upsert({
    where: { patientId: 'MED-2024-001' },
    update: {},
    create: {
      patientId: 'MED-2024-001',
      name: 'Jean Dupont',
      age: 45,
      weight: 75,
      bloodType: 'A+',
    },
  });

  // Créer des signes vitaux de test
  await prisma.vitalSign.create({
    data: {
      patientId: patient.id,
      heartRate: 72,
      temperature: 37.1,
      ecgData: JSON.stringify([0.1, 0.2, 0.15, -0.1, 0.3]),
    },
  });

  // Créer des paramètres système par défaut
  await prisma.systemSettings.upsert({
    where: { id: 'default-settings' },
    update: {},
    create: {
      id: 'default-settings',
      ecgSamplingRate: 500,
      noiseFilter: true,
      amplifierGain: 1000,
      tempThreshold: 38.5,
      hrMinThreshold: 50,
      hrMaxThreshold: 100,
      soundAlerts: true,
      emailAlerts: false,
      dataInterval: 5,
      lowBatteryThreshold: 20,
    },
  });

  // Créer un device de test
  await prisma.device.upsert({
    where: { deviceId: 'MED-001' },
    update: {},
    create: {
      deviceId: 'MED-001',
      name: 'Boîtier Principal',
      batteryLevel: 85,
      signalStrength: 4,
      isOnline: true,
      settings: JSON.stringify({
        samplingRate: 500,
        noiseFilter: true,
        amplifierGain: 1000
      }),
    },
  });

  console.log('✅ Database seeded successfully');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });