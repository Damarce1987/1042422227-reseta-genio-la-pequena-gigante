/**
 * Proyecto Lumina-Quantum Nexus & BioLLM'Hybrid Enterprise
 * Servicio de Telemetría de Frecuencias Geofísicas y Alertas en Tiempo Real
 */

export type GeophysicalSeverity = 'CRITICAL' | 'HIGH' | 'WARNING' | 'NOMINAL' | 'RESOLVED';

export interface GeophysicalFrequencyReading {
  timestamp: string;
  // Schumann Resonances (Hz)
  schumannFundamental: number; // Nominal: 7.83 Hz
  schumannHarmonic2: number;   // Nominal: 14.3 Hz
  schumannHarmonic3: number;   // Nominal: 20.8 Hz
  schumannAmplitudePt: number; // Nominal: ~1.2 - 2.5 pT
  
  // Geomagnetic & Magnetospheric Frequencies
  geomagneticTotal_nT: number; // Nominal: ~48,500 nT
  geomagneticVariation_nT: number; // Deviation from baseline
  kpIndex: number;             // 0 to 9 planetary index
  dstIndex_nT: number;         // Disturbance storm time (-200 to +50 nT)
  pc1Pulsation_Hz: number;     // 0.2 to 5.0 Hz micro-pulsations

  // Telluric & Lithospheric ULF (Ultra Low Frequency)
  telluricCurrent_mVkm: number;// Nominal: ~10 - 25 mV/km
  corticalShearFreq_Hz: number;// Nominal: ~0.5 - 1.2 Hz
  orstedBioCoherence: number;  // 0.0 to 1.0 (Ørsted adapted formula)

  // Status
  stabilityStatus: 'STABLE' | 'DRIFTING' | 'CRITICAL_ANOMALY' | 'GEOMAGNETIC_STORM';
  activeAlertCount: number;
}

export interface GeophysicalAlert {
  id: string;
  timestamp: string;
  severity: GeophysicalSeverity;
  metric: string;
  detectedValue: string;
  nominalValue: string;
  deviationPercent: string;
  sensorStation: string;
  title: string;
  description: string;
  impactAssessment: string;
  mitigationProtocol: string;
  acknowledged: boolean;
  acknowledgedAt?: string;
  resolvedAt?: string;
}

export interface WebSocketMessage {
  type: 'INITIAL_STATE' | 'TELEMETRY_TICK' | 'CRITICAL_ALERT' | 'ALERT_RESOLVED' | 'ALERT_ACKNOWLEDGED' | 'PONG';
  payload: any;
  timestamp: string;
}
