import { useEffect, useRef, useState } from 'react';
import { apiService } from '@/services/api';

interface UseWebSocketProps {
  onVitalSignsUpdate?: (data: any) => void;
  onAlertTriggered?: (alert: any) => void;
  onDeviceStatusUpdate?: (device: any) => void;
  onConnected?: () => void;
  onDisconnected?: () => void;
}

export const useWebSocket = (props: UseWebSocketProps = {}) => {
  const [isConnected, setIsConnected] = useState(false);
  const socketRef = useRef<any>(null);

  useEffect(() => {
    // Initialiser la connexion WebSocket
    const socket = apiService.connectWebSocket();
    socketRef.current = socket;

    if (socket) {
      // Écouter les événements de connexion
      socket.on('connect', () => {
        console.log('✅ WebSocket connected in React hook');
        setIsConnected(true);
        props.onConnected?.();
      });

      socket.on('disconnect', () => {
        console.log('❌ WebSocket disconnected in React hook');
        setIsConnected(false);
        props.onDisconnected?.();
      });

      // Écouter les événements métier
      if (props.onVitalSignsUpdate) {
        socket.on('vital-signs-update', props.onVitalSignsUpdate);
      }

      if (props.onAlertTriggered) {
        socket.on('alert-triggered', props.onAlertTriggered);
      }

      if (props.onDeviceStatusUpdate) {
        socket.on('device-status-update', props.onDeviceStatusUpdate);
      }

      // Écouter l'événement de connexion initial
      socket.on('connected', (data: any) => {
        console.log('🔌 Server connection confirmed:', data);
      });
    }

    // Nettoyage
    return () => {
      if (socket) {
        socket.off('connect');
        socket.off('disconnect');
        socket.off('vital-signs-update');
        socket.off('alert-triggered');
        socket.off('device-status-update');
        socket.off('connected');
        
        // Ne pas déconnecter complètement pour préserver la connexion entre les composants
        // apiService.disconnectWebSocket();
      }
    };
  }, [
    props.onVitalSignsUpdate,
    props.onAlertTriggered, 
    props.onDeviceStatusUpdate,
    props.onConnected,
    props.onDisconnected
  ]);

  return {
    isConnected,
    socket: socketRef.current
  };
};