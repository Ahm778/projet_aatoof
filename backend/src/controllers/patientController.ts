import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getPatients = async (req: Request, res: Response) => {
  try {
    const patients = await prisma.patient.findMany({
      include: {
        vitalSigns: {
          orderBy: { timestamp: 'desc' },
          take: 1
        },
        alerts: {
          where: { isActive: true },
          orderBy: { timestamp: 'desc' }
        }
      }
    });
    res.json(patients);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching patients' });
  }
};

export const getPatientById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const patient = await prisma.patient.findUnique({
      where: { id },
      include: {
        vitalSigns: {
          orderBy: { timestamp: 'desc' },
          take: 100
        },
        alerts: {
          orderBy: { timestamp: 'desc' }
        },
        reports: {
          orderBy: { createdAt: 'desc' }
        }
      }
    });
    
    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }
    
    res.json(patient);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching patient' });
  }
};

export const createPatient = async (req: Request, res: Response) => {
  try {
    const { name, age, weight, bloodType } = req.body;
    const patient = await prisma.patient.create({
      data: {
        patientId: `MED-${Date.now()}`,
        name,
        age,
        weight,
        bloodType
      }
    });
    res.status(201).json(patient);
  } catch (error) {
    res.status(500).json({ error: 'Error creating patient' });
  }
};