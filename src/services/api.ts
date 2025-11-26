import io from 'socket.io-client';

const API_BASE_URL = 'http://localhost:3000/api';

class ApiService {
  private socket: any = null;
  private isConnected = false;

  // Initialiser la connexion WebSocket
  connectWebSocket() {
    try {
      this.socket = io('http://localhost:3000', {
        transports: ['websocket', 'polling']
      });
      
      this.socket.on('connect', () => {
        console.log('✅ Connected to WebSocket server');
        this.isConnected = true;
      });
      
      this.socket.on('disconnect', () => {
        console.log('❌ Disconnected from WebSocket server');
        this.isConnected = false;
      });
      
      this.socket.on('connect_error', (error: any) => {
        console.error('❌ WebSocket connection error:', error);
        this.isConnected = false;
      });

      return this.socket;
    } catch (error) {
      console.error('❌ Error initializing WebSocket:', error);
      return null;
    }
  }

  // Écouter les événements WebSocket
  onWebSocketEvent(event: string, callback: (data: any) => void) {
    if (this.socket) {
      this.socket.on(event, callback);
    }
  }

  // Arrêter d'écouter un événement
  offWebSocketEvent(event: string, callback?: (data: any) => void) {
    if (this.socket) {
      this.socket.off(event, callback);
    }
  }

  // Déconnecter WebSocket
  disconnectWebSocket() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.isConnected = false;
    }
  }

  // Vérifier si connecté
  isWebSocketConnected(): boolean {
    return this.isConnected && this.socket?.connected === true;
  }

  // Patients
  async getPatients() {
    try {
      const response = await fetch(`${API_BASE_URL}/patients`);
      if (!response.ok) throw new Error('Failed to fetch patients');
      return await response.json();
    } catch (error) {
      console.error('Error fetching patients:', error);
      throw error;
    }
  }

  async getPatient(id: string) {
    try {
      const response = await fetch(`${API_BASE_URL}/patients/${id}`);
      if (!response.ok) throw new Error('Failed to fetch patient');
      return await response.json();
    } catch (error) {
      console.error('Error fetching patient:', error);
      throw error;
    }
  }

  async createPatient(patientData: any) {
    try {
      const response = await fetch(`${API_BASE_URL}/patients`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patientData)
      });
      if (!response.ok) throw new Error('Failed to create patient');
      return await response.json();
    } catch (error) {
      console.error('Error creating patient:', error);
      throw error;
    }
  }

  // Signes vitaux
  async getVitalSigns(patientId?: string, limit: number = 100) {
    try {
      const params = new URLSearchParams();
      if (patientId) params.append('patientId', patientId);
      params.append('limit', limit.toString());
      
      const response = await fetch(`${API_BASE_URL}/vital-signs?${params}`);
      if (!response.ok) throw new Error('Failed to fetch vital signs');
      return await response.json();
    } catch (error) {
      console.error('Error fetching vital signs:', error);
      throw error;
    }
  }

  async createVitalSign(vitalSignData: any) {
    try {
      const response = await fetch(`${API_BASE_URL}/vital-signs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(vitalSignData)
      });
      if (!response.ok) throw new Error('Failed to create vital sign');
      return await response.json();
    } catch (error) {
      console.error('Error creating vital sign:', error);
      throw error;
    }
  }

  // Alertes
  async getAlerts(activeOnly: boolean = true) {
    try {
      const response = await fetch(`${API_BASE_URL}/alerts?activeOnly=${activeOnly}`);
      if (!response.ok) throw new Error('Failed to fetch alerts');
      return await response.json();
    } catch (error) {
      console.error('Error fetching alerts:', error);
      throw error;
    }
  }

  async createAlert(alertData: any) {
    try {
      const response = await fetch(`${API_BASE_URL}/alerts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(alertData)
      });
      if (!response.ok) throw new Error('Failed to create alert');
      return await response.json();
    } catch (error) {
      console.error('Error creating alert:', error);
      throw error;
    }
  }

  async resolveAlert(alertId: string) {
    try {
      const response = await fetch(`${API_BASE_URL}/alerts/${alertId}/resolve`, {
        method: 'PUT'
      });
      if (!response.ok) throw new Error('Failed to resolve alert');
      return await response.json();
    } catch (error) {
      console.error('Error resolving alert:', error);
      throw error;
    }
  }

  // Devices
  async getDevices() {
    try {
      const response = await fetch(`${API_BASE_URL}/devices`);
      if (!response.ok) throw new Error('Failed to fetch devices');
      return await response.json();
    } catch (error) {
      console.error('Error fetching devices:', error);
      throw error;
    }
  }

  // Paramètres
  async getSettings() {
    try {
      const response = await fetch(`${API_BASE_URL}/settings`);
      if (!response.ok) throw new Error('Failed to fetch settings');
      return await response.json();
    } catch (error) {
      console.error('Error fetching settings:', error);
      throw error;
    }
  }

  async updateSettings(settings: any) {
    try {
      const response = await fetch(`${API_BASE_URL}/settings`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      });
      if (!response.ok) throw new Error('Failed to update settings');
      return await response.json();
    } catch (error) {
      console.error('Error updating settings:', error);
      throw error;
    }
  }

  // Test de connexion
  async healthCheck() {
    try {
      const response = await fetch(`${API_BASE_URL}/health`);
      if (!response.ok) throw new Error('Backend health check failed');
      return await response.json();
    } catch (error) {
      console.error('Backend health check failed:', error);
      throw error;
    }
  }
}

export const apiService = new ApiService();