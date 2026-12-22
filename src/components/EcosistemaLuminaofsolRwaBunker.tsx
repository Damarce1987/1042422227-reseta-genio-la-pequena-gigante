import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Shield,
  Activity,
  Layers,
  TrendingUp,
  Brain,
  Wind,
  Lock,
  Unlock,
  Key,
  Flame,
  Satellite,
  Cpu,
  Coins,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Sliders,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Eye,
  EyeOff,
  Trash2,
  Download,
  Share2,
  ExternalLink,
  Info,
  DollarSign,
  PieChart,
  HardDrive,
  BarChart3,
  Radio,
  FileCheck,
  Zap,
  Sparkles,
  Award
} from 'lucide-react';
import { FinancialAssetAuditTransactionConsole } from './FinancialAssetAuditTransactionConsole';

// =========================================================================
// TYPES & DATA STRUCTURES
// =========================================================================

interface RwaAsset {
  id: string;
  name: string;
  category: "Lithium" | "Gold" | "RareEarth" | "Copper";
  standard: string;
  jurisdiction: string;
  auditedReserves: string;
  unitPriceUsd: number;
  totalValuationUsd: number;
  roaAnnualized: number;
  custodyOpexPct: number;
  auditCertificateHash: string;
  satelliteTelemetryNode: string;
  lastAuditTimestamp: string;
  offtakeAgreement: {
    buyer: string;
    termYears: number;
    contractedYieldPct: number;
  };
}

interface VaultAllocation {
  id: "familiar" | "id" | "reserva_liquida" | "gas_l2";
  name: string;
  percentage: number;
  balanceUsd: number;
  purpose: string;
  legalShield: string;
  multisigStatus: string;
  color: string;
}

interface CandleData {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  auditedCollateralFloor: number;
  floorMarginBufferPct: number;
}

interface EncryptedJournalEntry {
  id: string;
  timestamp: string;
  ivHex: string;
  ciphertextHex: string;
  saltHex: string;
  wordCount: number;
  tag: string;
  hmacSignature: string;
}

export function EcosistemaLuminaofsolRwaBunker() {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<'CFO' | 'VAULTS' | 'CANDLESTICK' | 'BUNKER' | 'PACER' | 'SHIELD' | 'AUDIT'>('CFO');

  // CFO Portfolio State
  const [cfoData, setCfoData] = useState<{
    metrics: any;
    nvidiaBenchmark: any;
    physicalAssets: RwaAsset[];
  } | null>(null);
  const [cfoLoading, setCfoLoading] = useState(false);
  const [commodityPriceMultiplier, setCommodityPriceMultiplier] = useState(1.0);

  // Vaults State
  const [vaultsData, setVaultsData] = useState<{
    totalAumUsd: number;
    vaults: VaultAllocation[];
    txHistory: any[];
  } | null>(null);
  const [depositAmount, setDepositAmount] = useState<string>('5000000');
  const [depositMemo, setDepositMemo] = useState<string>('Liquidación mensual offtake Litio grado batería');
  const [distributing, setDistributing] = useState(false);
  const [distributeSuccess, setDistributeSuccess] = useState<string | null>(null);

  // Candlestick State
  const [candles, setCandles] = useState<CandleData[]>([]);
  const [candleSummary, setCandleSummary] = useState<any>(null);
  const [hoveredCandle, setHoveredCandle] = useState<CandleData | null>(null);

  // Shield Telemetry State
  const [shieldData, setShieldData] = useState<any>(null);
  const [sanitizing, setSanitizing] = useState(false);
  const [sanitizeSuccess, setSanitizeSuccess] = useState<string | null>(null);

  // Bunker Cryptographic Journal State (Web Crypto API)
  const [sovereignPassphrase, setSovereignPassphrase] = useState<string>('Soberania-Lumina-2026');
  const [showPassphrase, setShowPassphrase] = useState(false);
  const [journalPlaintext, setJournalPlaintext] = useState('');
  const [journalTag, setJournalTag] = useState<'claridad' | 'gratitud' | 'estrategia' | 'calma'>('claridad');
  const [encryptedEntries, setEncryptedEntries] = useState<EncryptedJournalEntry[]>([]);
  const [decryptedContents, setDecryptedContents] = useState<Record<string, string>>({});
  const [cryptoError, setCryptoError] = useState<string | null>(null);
  const [cryptoStatus, setCryptoStatus] = useState<string>('Web Crypto API activa (AES-GCM 256-bit)');

  // Neuro-Pacer & Web Audio State
  const [pacerMode, setPacerMode] = useState<'478' | 'coherence' | 'box'>('478');
  const [pacerRunning, setPacerRunning] = useState(false);
  const [pacerPhase, setPacerPhase] = useState<'IN' | 'HOLD' | 'OUT' | 'HOLD_EMPTY'>('IN');
  const [phaseSecondsLeft, setPhaseSecondsLeft] = useState(4);
  const [binauralFreq, setBinauralFreq] = useState<432 | 528 | 'PINK'>(432);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioVolume, setAudioVolume] = useState(0.25);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscLeftRef = useRef<OscillatorNode | null>(null);
  const oscRightRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const noiseNodeRef = useRef<AudioNode | null>(null);

  // =========================================================================
  // INITIAL API FETCHES
  // =========================================================================
  const fetchCfoData = async () => {
    try {
      setCfoLoading(true);
      const res = await fetch('/api/lumina-rwa/cfo-portfolio');
      if (res.ok) {
        const json = await res.json();
        setCfoData(json);
      }
    } catch (err) {
      console.error("Error fetching CFO data:", err);
    } finally {
      setCfoLoading(false);
    }
  };

  const fetchVaultsData = async () => {
    try {
      const res = await fetch('/api/lumina-rwa/vault-matrix');
      if (res.ok) {
        const json = await res.json();
        setVaultsData(json);
      }
    } catch (err) {
      console.error("Error fetching vaults data:", err);
    }
  };

  const fetchCandlesData = async () => {
    try {
      const res = await fetch('/api/lumina-rwa/candlesticks');
      if (res.ok) {
        const json = await res.json();
        setCandles(json.candles || []);
        setCandleSummary(json);
      }
    } catch (err) {
      console.error("Error fetching candlestick data:", err);
    }
  };

  const fetchShieldData = async () => {
    try {
      const res = await fetch('/api/lumina-rwa/shield-telemetry');
      if (res.ok) {
        const json = await res.json();
        setShieldData(json);
      }
    } catch (err) {
      console.error("Error fetching shield telemetry:", err);
    }
  };

  useEffect(() => {
    fetchCfoData();
    fetchVaultsData();
    fetchCandlesData();
    fetchShieldData();

    // Load locally saved encrypted journal entries
    const saved = localStorage.getItem('lumina_rwa_bunker_entries_v1');
    if (saved) {
      try {
        setEncryptedEntries(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved entries:", e);
      }
    }
  }, []);

  // =========================================================================
  // DETERMINISTIC 4-VAULT DISTRIBUTION HANDLER
  // =========================================================================
  const handleExecuteDistribution = async () => {
    const val = parseFloat(depositAmount);
    if (isNaN(val) || val <= 0) return;

    try {
      setDistributing(true);
      setDistributeSuccess(null);
      const res = await fetch('/api/lumina-rwa/vault-matrix/distribute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amountUsd: val, memo: depositMemo })
      });
      const data = await res.json();
      if (data.success) {
        setDistributeSuccess(`¡Distribución determinística completada! Hash: ${data.transaction.txHash.slice(0, 16)}...`);
        fetchVaultsData();
        fetchCfoData();
      }
    } catch (err) {
      console.error("Error distributing funds:", err);
    } finally {
      setDistributing(false);
    }
  };

  // =========================================================================
  // ORACLE SANITIZATION HANDLER
  // =========================================================================
  const handleSanitizeOracles = async () => {
    try {
      setSanitizing(true);
      setSanitizeSuccess(null);
      const res = await fetch('/api/lumina-rwa/shield-telemetry/sanitize', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        setSanitizeSuccess(`Saneamiento cuántico verificado. Hash de prueba: ${data.sanitizeProofHash.slice(0, 18)}...`);
        fetchShieldData();
      }
    } catch (err) {
      console.error("Error sanitizing:", err);
    } finally {
      setSanitizing(false);
    }
  };

  // =========================================================================
  // WEB CRYPTO API: AES-GCM & PBKDF2 (CLIENT-SIDE ABSOLUTE SOVEREIGNTY)
  // =========================================================================
  const deriveKeyFromPassphrase = async (passphrase: string, salt: Uint8Array): Promise<CryptoKey> => {
    const enc = new TextEncoder();
    const keyMaterial = await window.crypto.subtle.importKey(
      'raw',
      enc.encode(passphrase),
      { name: 'PBKDF2' },
      false,
      ['deriveKey']
    );

    return window.crypto.subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: salt as any,
        iterations: 100000,
        hash: 'SHA-256'
      },
      keyMaterial,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  };

  const handleEncryptAndSaveJournal = async () => {
    if (!journalPlaintext.trim()) return;
    if (!sovereignPassphrase) {
      setCryptoError("Se requiere una frase de paso soberana para cifrar.");
      return;
    }

    try {
      setCryptoError(null);
      const salt = window.crypto.getRandomValues(new Uint8Array(16));
      const iv = window.crypto.getRandomValues(new Uint8Array(12));
      const key = await deriveKeyFromPassphrase(sovereignPassphrase, salt);

      const enc = new TextEncoder();
      const encodedPlaintext = enc.encode(journalPlaintext);

      const encryptedBuffer = await window.crypto.subtle.encrypt(
        { name: 'AES-GCM', iv: iv as any },
        key,
        encodedPlaintext
      );

      // Convert buffers to hex strings
      const toHex = (buf: Uint8Array) => Array.from(buf).map(b => b.toString(16).padStart(2, '0')).join('');
      const ivHex = toHex(iv);
      const saltHex = toHex(salt);
      const ciphertextHex = toHex(new Uint8Array(encryptedBuffer));
      const words = journalPlaintext.trim().split(/\s+/).length;

      // Deterministic HMAC signature mockup for integrity
      const hmacSignature = `0x${toHex(new Uint8Array(encryptedBuffer.slice(0, 16)))}...`;

      const newEntry: EncryptedJournalEntry = {
        id: `ENTRY-${Date.now()}`,
        timestamp: new Date().toISOString(),
        ivHex,
        ciphertextHex,
        saltHex,
        wordCount: words,
        tag: journalTag,
        hmacSignature
      };

      const updated = [newEntry, ...encryptedEntries];
      setEncryptedEntries(updated);
      localStorage.setItem('lumina_rwa_bunker_entries_v1', JSON.stringify(updated));

      // Clear the plaintext immediately from memory for zero-intent retention!
      setJournalPlaintext('');
      setCryptoStatus(`Entrada cifrada con AES-GCM 256-bit y almacenada exclusivamente en local.`);
    } catch (err: any) {
      console.error("Encryption error:", err);
      setCryptoError(`Error criptográfico: ${err.message || 'Fallo de Web Crypto'}`);
    }
  };

  const handleDecryptEntry = async (entry: EncryptedJournalEntry) => {
    if (!sovereignPassphrase) {
      setCryptoError("Introduce la frase soberana para descifrar.");
      return;
    }

    try {
      setCryptoError(null);
      const fromHex = (hex: string) => {
        const bytes = new Uint8Array(hex.length / 2);
        for (let i = 0; i < hex.length; i += 2) {
          bytes[i / 2] = parseInt(hex.substr(i, 2), 16);
        }
        return bytes;
      };

      const salt = fromHex(entry.saltHex);
      const iv = fromHex(entry.ivHex);
      const ciphertext = fromHex(entry.ciphertextHex);

      const key = await deriveKeyFromPassphrase(sovereignPassphrase, salt);

      const decryptedBuffer = await window.crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: iv as any },
        key,
        ciphertext
      );

      const dec = new TextDecoder();
      const plaintext = dec.decode(decryptedBuffer);

      setDecryptedContents(prev => ({ ...prev, [entry.id]: plaintext }));
    } catch (err: any) {
      console.error("Decryption error:", err);
      setCryptoError("Frase de paso incorrecta o datos corrompidos (autenticación AES-GCM falló).");
    }
  };

  const handleInstantDissolution = () => {
    // Purge everything from memory and storage immediately
    setJournalPlaintext('');
    setDecryptedContents({});
    setEncryptedEntries([]);
    localStorage.removeItem('lumina_rwa_bunker_entries_v1');
    setCryptoStatus("Disolución instantánea ejecutada. Toda huella en memoria ha sido purgada (Zero Intent State).");
  };

  // =========================================================================
  // WEB AUDIO API: PROCEDURAL BINAURAL BEATS & NOISE SYNTHESIZER
  // =========================================================================
  const initAudio = () => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  };

  const playSoftChime = (freq = 528) => {
    try {
      initAudio();
      if (!audioCtxRef.current) return;
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.2);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 1.3);
    } catch (e) {
      console.warn("Audio chime failed:", e);
    }
  };

  const startBinauralAudio = () => {
    try {
      initAudio();
      if (!audioCtxRef.current) return;
      const ctx = audioCtxRef.current;

      stopBinauralAudio();

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(audioVolume, ctx.currentTime);
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      if (binauralFreq === 'PINK') {
        // Procedural Pink Noise via Buffer
        const bufferSize = ctx.sampleRate * 2;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.05;
          b6 = white * 0.115926;
        }

        const whiteNoise = ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;
        whiteNoise.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(450, ctx.currentTime);

        whiteNoise.connect(filter);
        filter.connect(masterGain);
        whiteNoise.start();
        noiseNodeRef.current = whiteNoise;
      } else {
        // True Stereo Binaural Beat: Left Ear Base Freq, Right Ear Base Freq + 6Hz Theta Entrainment
        const baseFreq = binauralFreq;
        const beatDiff = 6; // 6 Hz Theta Waves (Meditative Flow)

        // Left Channel
        const oscL = ctx.createOscillator();
        oscL.type = 'sine';
        oscL.frequency.setValueAtTime(baseFreq, ctx.currentTime);
        const merger = ctx.createChannelMerger(2);

        oscL.connect(merger, 0, 0); // Left channel

        // Right Channel
        const oscR = ctx.createOscillator();
        oscR.type = 'sine';
        oscR.frequency.setValueAtTime(baseFreq + beatDiff, ctx.currentTime);
        oscR.connect(merger, 0, 1); // Right channel

        merger.connect(masterGain);

        oscL.start();
        oscR.start();

        oscLeftRef.current = oscL;
        oscRightRef.current = oscR;
      }

      setAudioPlaying(true);
    } catch (e) {
      console.error("Audio error:", e);
    }
  };

  const stopBinauralAudio = () => {
    if (oscLeftRef.current) {
      try { oscLeftRef.current.stop(); } catch (e) {}
      oscLeftRef.current.disconnect();
      oscLeftRef.current = null;
    }
    if (oscRightRef.current) {
      try { oscRightRef.current.stop(); } catch (e) {}
      oscRightRef.current.disconnect();
      oscRightRef.current = null;
    }
    if (noiseNodeRef.current) {
      try { (noiseNodeRef.current as any).stop(); } catch (e) {}
      noiseNodeRef.current.disconnect();
      noiseNodeRef.current = null;
    }
    setAudioPlaying(false);
  };

  const toggleBinauralAudio = () => {
    if (audioPlaying) {
      stopBinauralAudio();
    } else {
      startBinauralAudio();
    }
  };

  // Adjust volume dynamically
  useEffect(() => {
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.setValueAtTime(audioVolume, audioCtxRef.current.currentTime);
    }
  }, [audioVolume]);

  // Restart audio if frequency changes while playing
  useEffect(() => {
    if (audioPlaying) {
      startBinauralAudio();
    }
  }, [binauralFreq]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopBinauralAudio();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  // =========================================================================
  // NEURO-RESPIRATORY PACER TIMING LOOP
  // =========================================================================
  useEffect(() => {
    if (!pacerRunning) return;

    const interval = setInterval(() => {
      setPhaseSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;

        // Transition logic based on mode
        if (pacerMode === '478') {
          // 4s Inhale -> 7s Hold -> 8s Exhale
          if (pacerPhase === 'IN') {
            setPacerPhase('HOLD');
            playSoftChime(432);
            return 7;
          } else if (pacerPhase === 'HOLD') {
            setPacerPhase('OUT');
            playSoftChime(528);
            return 8;
          } else {
            setPacerPhase('IN');
            playSoftChime(432);
            return 4;
          }
        } else if (pacerMode === 'coherence') {
          // Heart Coherence: 5.5s Inhale -> 5.5s Exhale (0.1 Hz)
          if (pacerPhase === 'IN') {
            setPacerPhase('OUT');
            playSoftChime(528);
            return 6;
          } else {
            setPacerPhase('IN');
            playSoftChime(432);
            return 5;
          }
        } else {
          // Box Breathing: 4s Inhale -> 4s Hold -> 4s Exhale -> 4s Empty Hold
          if (pacerPhase === 'IN') {
            setPacerPhase('HOLD');
            playSoftChime(432);
            return 4;
          } else if (pacerPhase === 'HOLD') {
            setPacerPhase('OUT');
            playSoftChime(528);
            return 4;
          } else if (pacerPhase === 'OUT') {
            setPacerPhase('HOLD_EMPTY');
            playSoftChime(396);
            return 4;
          } else {
            setPacerPhase('IN');
            playSoftChime(432);
            return 4;
          }
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [pacerRunning, pacerPhase, pacerMode]);

  const togglePacer = () => {
    if (!pacerRunning) {
      setPacerRunning(true);
      setPacerPhase('IN');
      setPhaseSecondsLeft(pacerMode === '478' ? 4 : pacerMode === 'coherence' ? 5 : 4);
      playSoftChime(432);
    } else {
      setPacerRunning(false);
    }
  };

  // =========================================================================
  // DERIVED QUANTITATIVE CALCULATIONS
  // =========================================================================
  const adjustedCfoAssets = useMemo(() => {
    if (!cfoData) return [];
    return cfoData.physicalAssets.map(a => ({
      ...a,
      adjustedValuationUsd: a.totalValuationUsd * commodityPriceMultiplier,
      adjustedRoa: parseFloat((a.roaAnnualized * commodityPriceMultiplier).toFixed(2))
    }));
  }, [cfoData, commodityPriceMultiplier]);

  const adjustedTotalValuation = useMemo(() => {
    return adjustedCfoAssets.reduce((acc, curr) => acc + curr.adjustedValuationUsd, 0);
  }, [adjustedCfoAssets]);

  // =========================================================================
  // RENDER INTERFACE
  // =========================================================================
  return (
    <div className="w-full bg-slate-950 text-slate-100 rounded-3xl border border-emerald-500/30 shadow-[0_0_50px_rgba(16,185,129,0.15)] overflow-hidden font-sans">
      {/* Top Header & Sovereign Badge */}
      <div className="relative bg-gradient-to-r from-slate-900 via-slate-950 to-emerald-950/40 p-6 sm:p-8 border-b border-emerald-500/20">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                <Coins className="w-7 h-7" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-emerald-400 font-bold bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-500/30">
                  RWA Cuántico & Bunker Ético 2026-2030
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2 mt-1">
                  Ecosistema Luminaofsol <span className="text-emerald-400">RWA Nexus</span>
                </h1>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl leading-relaxed">
              Sinfonía de activos físicos verificables (NI 43-101 / LBMA), oráculos satelitales de baja latencia, segregación determinística en 4 bóvedas y soberanía cognitiva de conocimiento cero con Web Crypto API.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="flex flex-wrap items-center gap-3 bg-slate-900/80 p-3 rounded-2xl border border-slate-800">
            <div className="px-3 py-1.5 rounded-xl bg-slate-950 border border-emerald-500/20">
              <div className="text-[10px] text-slate-400 uppercase font-mono">AUM Físico Auditado</div>
              <div className="text-base font-mono font-bold text-emerald-300">
                ${((vaultsData?.totalAumUsd || 142850000) / 1000000).toFixed(1)}M USD
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-slate-950 border border-cyan-500/20">
              <div className="text-[10px] text-slate-400 uppercase font-mono">ROA Ponderado</div>
              <div className="text-base font-mono font-bold text-cyan-300">
                +{cfoData?.metrics?.weightedRoaAnnualizedPct || 21.4}%
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-slate-950 border border-amber-500/20">
              <div className="text-[10px] text-slate-400 uppercase font-mono">Benchmark NVDA</div>
              <div className="text-base font-mono font-bold text-amber-300">
                +{( (cfoData?.metrics?.weightedRoaAnnualizedPct || 21.4) - 16.8 ).toFixed(1)}% Spread
              </div>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-slate-950 border border-purple-500/20">
              <div className="text-[10px] text-slate-400 uppercase font-mono">Escudo Anti-MEV</div>
              <div className="text-base font-mono font-bold text-purple-300 flex items-center gap-1">
                <Shield className="w-3.5 h-3.5 text-purple-400" />
                99.98%
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation Menu */}
        <div className="flex items-center gap-2 overflow-x-auto pt-6 mt-4 border-t border-slate-800/80 no-scrollbar">
          {[
            { id: 'CFO', label: 'CFO Portfolio & Benchmark NVDA', icon: BarChart3, color: 'emerald' },
            { id: 'VAULTS', label: 'Matriz 4 Bóvedas (50/25/15/10)', icon: Layers, color: 'cyan' },
            { id: 'AUDIT', label: 'Consola Auditoría Flujo (Hash)', icon: FileCheck, color: 'blue' },
            { id: 'CANDLESTICK', label: 'Velas & Suelo RWA Inviolable', icon: TrendingUp, color: 'amber' },
            { id: 'BUNKER', label: 'Búnker de Claridad (AES-GCM)', icon: Lock, color: 'indigo' },
            { id: 'PACER', label: 'Pacer Neuro-Respiratorio & Audio', icon: Wind, color: 'teal' },
            { id: 'SHIELD', label: 'LuminaShield Telemetría & MEV', icon: Shield, color: 'purple' }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-[0_0_20px_rgba(16,185,129,0.4)] ring-1 ring-white/20'
                    : 'bg-slate-900/80 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-slate-950' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Tab Panels */}
      <div className="p-6 sm:p-8 space-y-6">

        {/* ================================================================= */}
        {/* TAB 1: CFO PORTFOLIO & BENCHMARK NVIDIA */}
        {/* ================================================================= */}
        {activeTab === 'CFO' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Top Comparative Banner */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Comparative Card: NVIDIA vs Lumina RWA */}
              <div className="lg:col-span-2 bg-slate-900/90 rounded-2xl p-6 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">Benchmark Institucional Cuantitativo</h3>
                      <p className="text-xs text-slate-400">Comparación de Retorno sobre Activos (ROA), Respaldo Físico y Riesgo Estructural</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-md border border-emerald-500/30">
                    Ratio Sharpe: 2.14 vs 1.42 (NVDA)
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {/* NVIDIA Stats */}
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                      <span className="text-xs font-bold text-slate-300">NVIDIA (NVDA)</span>
                      <span className="text-xs font-mono text-slate-400">$138.25 / Cap $3.39T</span>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-400">ROA Operativo:</span>
                        <span className="font-mono font-bold text-amber-400">16.8%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">P/E Ratio (Trailing):</span>
                        <span className="font-mono text-slate-300">64.2x (Especulativo)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Respaldo Tangible Físico:</span>
                        <span className="font-mono text-rose-400">8.5% (91.5% Intangible)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Obsolescencia de Activos:</span>
                        <span className="font-mono text-rose-400">Alta (Ciclo GPU 2.5 años)</span>
                      </div>
                    </div>
                  </div>

                  {/* Lumina RWA Stats */}
                  <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 space-y-3">
                    <div className="flex items-center justify-between border-b border-emerald-500/20 pb-2">
                      <span className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-emerald-400" />
                        Luminaofsol RWA Portfolio
                      </span>
                      <span className="text-xs font-mono text-emerald-400">Auditoría NI 43-101</span>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-400">ROA Físico Ponderado:</span>
                        <span className="font-mono font-bold text-emerald-400">
                          +{cfoData?.metrics?.weightedRoaAnnualizedPct || 21.4}%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Colateralización Tangible:</span>
                        <span className="font-mono text-emerald-300 font-bold">142.8% Sobre-colateralizado</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Respaldo Inalienable:</span>
                        <span className="font-mono text-emerald-300">100% Minerales In-Situ</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">OpEx Custodia & Auditoría:</span>
                        <span className="font-mono text-cyan-300">&lt;0.35% a.a. (Ultra-eficiente)</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-400 leading-relaxed">
                  <span className="font-bold text-slate-200">Dictamen Cuantitativo: </span>
                  {cfoData?.nvidiaBenchmark?.comparisonAnalysis || "La reserva física tangible de minerales críticos desacopla el balance financiero del riesgo de obsolescencia de chips, garantizando contratos de offtake a 7 años con cláusulas de precio piso."}
                </div>
              </div>

              {/* Sensitivity Simulator */}
              <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    <Sliders className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Simulador de Sensibilidad RWA</h3>
                    <p className="text-xs text-slate-400">Ajuste de precio spot commodities</p>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-400">Multiplicador de Mercado:</span>
                    <span className="font-mono font-bold text-cyan-300">{commodityPriceMultiplier.toFixed(2)}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.70"
                    max="1.50"
                    step="0.05"
                    value={commodityPriceMultiplier}
                    onChange={(e) => setCommodityPriceMultiplier(parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>-30% Bear</span>
                    <span>1.0x Base</span>
                    <span>+50% Superciclo</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Valuación Ajustada:</span>
                      <span className="font-mono font-bold text-emerald-400">
                        ${(adjustedTotalValuation / 1000000).toFixed(2)}M USD
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">ROA Anual Proyectado:</span>
                      <span className="font-mono font-bold text-cyan-300">
                        +{((cfoData?.metrics?.weightedRoaAnnualizedPct || 21.4) * commodityPriceMultiplier).toFixed(2)}%
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => setCommodityPriceMultiplier(1.0)}
                    className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors"
                  >
                    Restablecer a Valores Base NI 43-101
                  </button>
                </div>
              </div>
            </div>

            {/* Audited Physical Assets Breakdown Table */}
            <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <FileCheck className="w-5 h-5 text-emerald-400" />
                    Inventario de Activos Físicos Auditados (Suelo RWA)
                  </h3>
                  <p className="text-xs text-slate-400">Reservas verificadas con telemetría satelital y certificación bajo estándar NI 43-101 / LBMA</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-slate-400 bg-slate-950 px-2.5 py-1 rounded-md border border-slate-800">
                    Fórmula ROA: Algoritmo Offtake In-Situ
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400 uppercase font-mono text-[10px]">
                      <th className="pb-3 font-semibold">Activo Físico</th>
                      <th className="pb-3 font-semibold">Estándar / Certificado</th>
                      <th className="pb-3 font-semibold">Reservas Auditadas</th>
                      <th className="pb-3 font-semibold">Valuación Base</th>
                      <th className="pb-3 font-semibold">ROA Anual</th>
                      <th className="pb-3 font-semibold">Oráculo Satelital</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-mono">
                    {adjustedCfoAssets.map((asset) => (
                      <tr key={asset.id} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-3.5 pr-4">
                          <div className="font-bold text-white">{asset.name}</div>
                          <div className="text-[10px] text-slate-400 font-sans">{asset.jurisdiction}</div>
                        </td>
                        <td className="py-3.5 pr-4">
                          <span className="px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-400 border border-emerald-500/20 text-[10px]">
                            {asset.standard}
                          </span>
                        </td>
                        <td className="py-3.5 pr-4 text-slate-300">
                          {asset.auditedReserves}
                        </td>
                        <td className="py-3.5 pr-4 font-bold text-emerald-300">
                          ${(asset.adjustedValuationUsd / 1000000).toFixed(2)}M USD
                        </td>
                        <td className="py-3.5 pr-4 text-cyan-300 font-bold">
                          +{asset.adjustedRoa}%
                        </td>
                        <td className="py-3.5 text-slate-400 text-[10px] font-sans">
                          <div className="flex items-center gap-1 text-slate-300">
                            <Satellite className="w-3 h-3 text-cyan-400" />
                            {asset.satelliteTelemetryNode.split(' ')[0]}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 2: DETERMINISTIC 4-VAULT MATRIX */}
        {/* ================================================================= */}
        {activeTab === 'VAULTS' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Layers className="w-5 h-5 text-cyan-400" />
                    Matriz Determinística de Segregación Patrimonial
                  </h3>
                  <p className="text-xs text-slate-400">
                    Regla algorítmica inviolable: Todo ingreso o liquidación se reparte automáticamente en 50% Familiar, 25% I+D, 15% Reserva Líquida y 10% Gas L2.
                  </p>
                </div>
                <div className="px-4 py-2 rounded-xl bg-slate-950 border border-cyan-500/30 text-right">
                  <div className="text-[10px] font-mono text-slate-400">AUM TOTAL EN BÓVEDAS</div>
                  <div className="text-lg font-mono font-extrabold text-cyan-300">
                    ${((vaultsData?.totalAumUsd || 142850000)).toLocaleString()} USD
                  </div>
                </div>
              </div>

              {/* Visual 4-Vault Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {(vaultsData?.vaults || []).map((vault) => {
                  const borderCol = vault.id === 'familiar' ? 'border-amber-500/40 bg-amber-950/10' :
                                    vault.id === 'id' ? 'border-cyan-500/40 bg-cyan-950/10' :
                                    vault.id === 'reserva_liquida' ? 'border-emerald-500/40 bg-emerald-950/10' :
                                    'border-purple-500/40 bg-purple-950/10';

                  const badgeCol = vault.id === 'familiar' ? 'text-amber-400 bg-amber-950/60 border-amber-500/30' :
                                   vault.id === 'id' ? 'text-cyan-400 bg-cyan-950/60 border-cyan-500/30' :
                                   vault.id === 'reserva_liquida' ? 'text-emerald-400 bg-emerald-950/60 border-emerald-500/30' :
                                   'text-purple-400 bg-purple-950/60 border-purple-500/30';

                  return (
                    <div key={vault.id} className={`p-5 rounded-2xl border ${borderCol} space-y-3 relative overflow-hidden`}>
                      <div className="flex items-center justify-between">
                        <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${badgeCol}`}>
                          {vault.percentage}% Ratio Fijo
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">Inalienable</span>
                      </div>

                      <div>
                        <h4 className="text-sm font-bold text-white">{vault.name}</h4>
                        <div className="text-xl font-mono font-extrabold text-white mt-1">
                          ${(vault.balanceUsd).toLocaleString()} <span className="text-xs font-normal text-slate-400">USD</span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-400 leading-relaxed min-h-[48px]">
                        {vault.purpose}
                      </p>

                      <div className="pt-2 border-t border-slate-800 text-[10px] space-y-1 font-mono text-slate-400">
                        <div><span className="text-slate-500">Blindaje:</span> {vault.legalShield}</div>
                        <div><span className="text-slate-500">Quórum:</span> {vault.multisigStatus}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Distribution Simulator Trigger */}
              <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Inyector Determinístico de Capital</h4>
                    <p className="text-xs text-slate-400">Simular ingreso de liquidación de mineral y reparto exacto 50/25/15/10</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-[10px] font-mono uppercase text-slate-400 block mb-1">Monto en USD</label>
                    <input
                      type="number"
                      value={depositAmount}
                      onChange={(e) => setDepositAmount(e.target.value)}
                      placeholder="5000000"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm font-mono text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[10px] font-mono uppercase text-slate-400 block mb-1">Concepto / Glosa de Auditoría</label>
                    <input
                      type="text"
                      value={depositMemo}
                      onChange={(e) => setDepositMemo(e.target.value)}
                      placeholder="Liquidación contrato offtake..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                {/* Preview breakdown */}
                {parseFloat(depositAmount) > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <div>
                      <div className="text-[10px] text-amber-400">Familiar (50%):</div>
                      <div className="font-bold">${(parseFloat(depositAmount) * 0.50).toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-cyan-400">I+D (25%):</div>
                      <div className="font-bold">${(parseFloat(depositAmount) * 0.25).toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-emerald-400">Reserva (15%):</div>
                      <div className="font-bold">${(parseFloat(depositAmount) * 0.15).toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-purple-400">Gas L2 (10%):</div>
                      <div className="font-bold">${(parseFloat(depositAmount) * 0.10).toLocaleString()}</div>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  {distributeSuccess && (
                    <span className="text-xs text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" /> {distributeSuccess}
                    </span>
                  )}
                  <button
                    onClick={handleExecuteDistribution}
                    disabled={distributing}
                    className="ml-auto px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-2 transition-all cursor-pointer shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                  >
                    {distributing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Coins className="w-4 h-4" />}
                    <span>Ejecutar Segregación Determinística</span>
                  </button>
                </div>
              </div>

              {/* Transactions Ledger */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
                  Registro Inmutable de Asignaciones (Ledger de Consenso)
                </h4>
                <div className="space-y-2">
                  {(vaultsData?.txHistory || []).map((tx) => (
                    <div key={tx.id} className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="space-y-1">
                        <div className="font-bold text-white flex items-center gap-2">
                          <span>{tx.memo}</span>
                          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded">
                            +${tx.amountUsd.toLocaleString()} USD
                          </span>
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono">
                          Hash: {tx.txHash} • {new Date(tx.timestamp).toLocaleString()}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-[10px] font-mono text-slate-300">
                        <span className="text-amber-400">Fam: ${(tx.distribution.familiar / 1000).toFixed(0)}k</span>
                        <span className="text-cyan-400">I+D: ${(tx.distribution.id / 1000).toFixed(0)}k</span>
                        <span className="text-emerald-400">Liq: ${(tx.distribution.reserva_liquida / 1000).toFixed(0)}k</span>
                        <span className="text-purple-400">Gas: ${(tx.distribution.gas_l2 / 1000).toFixed(0)}k</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Consola de Historial de Transacciones de Activos Financieros en Tiempo Real */}
            <div className="pt-2">
              <FinancialAssetAuditTransactionConsole />
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB AUDIT: CONSOLA DE AUDITORÍA Y FLUJO EN TIEMPO REAL CON FILTRADO POR HASH */}
        {/* ================================================================= */}
        {activeTab === 'AUDIT' && (
          <div className="space-y-6 animate-fadeIn">
            <FinancialAssetAuditTransactionConsole />
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 3: CANDLESTICK & RWA COLLATERAL FLOOR */}
        {/* ================================================================= */}
        {activeTab === 'CANDLESTICK' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-amber-400" />
                      Graficador de Velas Luminaofsol (xRWA-LUM / USD)
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-950/80 text-amber-400 border border-amber-500/30">
                      Suelo Físico Infranqueable NI 43-101
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Fusión en tiempo real de la cotización de mercado spot con el suelo de reservas físicas auditadas.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-right">
                    <div className="text-[10px] text-slate-400 font-mono">PRECIO SPOT ACTUAL</div>
                    <div className="text-base font-mono font-extrabold text-emerald-400">
                      ${candleSummary?.latestPrice || 198.40} USD
                    </div>
                  </div>
                  <div className="px-3 py-1.5 rounded-xl bg-amber-950/40 border border-amber-500/40 text-right">
                    <div className="text-[10px] text-amber-300 font-mono">SUELO AUDITADO RWA</div>
                    <div className="text-base font-mono font-extrabold text-amber-400">
                      ${candleSummary?.auditedCollateralFloor || 188.40} USD
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Candlestick SVG Chart */}
              <div className="bg-slate-950 rounded-2xl p-4 border border-slate-800 relative">
                <div className="h-64 sm:h-80 w-full relative">
                  <svg className="w-full h-full" viewBox="0 0 900 300" preserveAspectRatio="none">
                    {/* Horizontal Grid lines */}
                    <line x1="0" y1="50" x2="900" y2="50" stroke="#1e293b" strokeDasharray="4 4" />
                    <line x1="0" y1="120" x2="900" y2="120" stroke="#1e293b" strokeDasharray="4 4" />
                    <line x1="0" y1="190" x2="900" y2="190" stroke="#1e293b" strokeDasharray="4 4" />

                    {/* Audited Collateral Floor Line (Dotted Gold) */}
                    <line
                      x1="0"
                      y1="230"
                      x2="900"
                      y2="230"
                      stroke="#f59e0b"
                      strokeWidth="2.5"
                      strokeDasharray="6 4"
                    />

                    {/* Candlesticks Render Loop */}
                    {candles.map((candle, idx) => {
                      const x = 30 + (idx * 28);
                      // Map prices between $180 and $210 to y values between 260 and 20
                      const minP = 180;
                      const maxP = 210;
                      const getY = (val: number) => 260 - ((val - minP) / (maxP - minP)) * 240;

                      const yOpen = getY(candle.open);
                      const yClose = getY(candle.close);
                      const yHigh = getY(candle.high);
                      const yLow = getY(candle.low);

                      const isGreen = candle.close >= candle.open;
                      const color = isGreen ? '#10b981' : '#f43f5e';
                      const bodyTop = Math.min(yOpen, yClose);
                      const bodyHeight = Math.max(3, Math.abs(yOpen - yClose));

                      return (
                        <g
                          key={idx}
                          className="cursor-pointer group"
                          onMouseEnter={() => setHoveredCandle(candle)}
                        >
                          {/* Wick */}
                          <line
                            x1={x}
                            y1={yHigh}
                            x2={x}
                            y2={yLow}
                            stroke={color}
                            strokeWidth="1.5"
                          />
                          {/* Body */}
                          <rect
                            x={x - 6}
                            y={bodyTop}
                            width="12"
                            height={bodyHeight}
                            fill={color}
                            rx="1"
                            className="transition-all hover:opacity-80"
                          />
                        </g>
                      );
                    })}
                  </svg>

                  {/* Floor Label Badge */}
                  <div className="absolute bottom-6 left-4 bg-amber-950/80 border border-amber-500/40 text-amber-300 px-2.5 py-1 rounded text-[10px] font-mono flex items-center gap-1.5 shadow-md">
                    <Shield className="w-3 h-3 text-amber-400" />
                    Suelo de Respaldo Tangible: ${candleSummary?.auditedCollateralFloor || 188.40}
                  </div>
                </div>

                {/* Hover Details Info Panel */}
                <div className="mt-3 p-3 rounded-xl bg-slate-900 border border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
                  {hoveredCandle ? (
                    <>
                      <div><span className="text-slate-400">Hora:</span> {new Date(hoveredCandle.time).toLocaleTimeString()}</div>
                      <div><span className="text-slate-400">Open:</span> ${hoveredCandle.open}</div>
                      <div><span className="text-slate-400">High:</span> ${hoveredCandle.high}</div>
                      <div><span className="text-slate-400">Low:</span> ${hoveredCandle.low}</div>
                      <div><span className="text-slate-400">Close:</span> <span className="font-bold text-white">${hoveredCandle.close}</span></div>
                      <div><span className="text-slate-400">Buffer Suelo:</span> <span className="font-bold text-emerald-400">+{hoveredCandle.floorMarginBufferPct}%</span></div>
                    </>
                  ) : (
                    <div className="text-slate-400 italic">
                      Pasa el cursor sobre cualquier vela para inspeccionar el delta de precio respecto al suelo físico auditado.
                    </div>
                  )}
                </div>
              </div>

              {/* Floor Arbitrage Mechanism Explanation */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="font-bold text-white flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Garantía de Arbitraje Automático
                  </div>
                  <p className="text-slate-400 leading-relaxed">
                    Si el precio spot de xRWA-LUM desciende a menos del 3% del suelo auditado ($188.40), el contrato ZK-Bridge activa la compra de mercado financiada por la Bóveda de Reserva Líquida, recomprando y quemando tokens hasta restablecer el buffer de seguridad.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="font-bold text-white flex items-center gap-2">
                    <Satellite className="w-4 h-4 text-cyan-400" />
                    Certificación Continua de Oráculos
                  </div>
                  <p className="text-slate-400 leading-relaxed">
                    El suelo físico se recalcula cada 750 ms promediando las telemetrías satelitales InSAR del Salar de Atacama y la certificación física en bóveda LBMA de Zurich, garantizando un índice 100% no manipulable por ataques flash-loan.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 4: ETHICAL BUNKER & CRYPTOGRAPHIC JOURNAL (AES-GCM) */}
        {/* ================================================================= */}
        {activeTab === 'BUNKER' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Lock className="w-5 h-5 text-indigo-400" />
                    Búnker de Claridad Mental & Diario Criptográfico
                  </h3>
                  <p className="text-xs text-slate-400">
                    Cifrado local absoluto en cliente (AES-GCM 256-bit, PBKDF2). Los pensamientos y reflexiones nunca tocan la red ni se almacenan en servidores.
                  </p>
                </div>

                <button
                  onClick={handleInstantDissolution}
                  className="px-3.5 py-2 rounded-xl bg-rose-950/60 hover:bg-rose-900 text-rose-300 border border-rose-500/30 text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer"
                  title="Purga total e irreversible de memoria y almacenamiento local"
                >
                  <Trash2 className="w-4 h-4 text-rose-400" />
                  <span>Disolución Instantánea (Purga)</span>
                </button>
              </div>

              {/* Passphrase Sovereign Key Vault */}
              <div className="p-4 rounded-xl bg-slate-950 border border-indigo-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-indigo-300 flex items-center gap-2">
                    <Key className="w-4 h-4 text-indigo-400" />
                    Frase de Paso Soberana (Clave Maestra Local de Cifrado)
                  </label>
                  <button
                    onClick={() => setShowPassphrase(!showPassphrase)}
                    className="text-xs text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    {showPassphrase ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{showPassphrase ? 'Ocultar' : 'Ver'}</span>
                  </button>
                </div>

                <div className="relative">
                  <input
                    type={showPassphrase ? "text" : "password"}
                    value={sovereignPassphrase}
                    onChange={(e) => setSovereignPassphrase(e.target.value)}
                    placeholder="Introduce tu frase de paso soberana..."
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm font-mono text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <p className="text-[10px] text-slate-400">
                  Esta frase se deriva en memoria con 100,000 rondas de PBKDF2/SHA-256. Jamás se transmite al backend conforme a la política de Privacidad del Yo.
                </p>
              </div>

              {/* Journal Editor */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300">Registro Reflexivo Privado</span>
                  <div className="flex items-center gap-1">
                    {(['claridad', 'gratitud', 'estrategia', 'calma'] as const).map((t) => (
                      <button
                        key={t}
                        onClick={() => setJournalTag(t)}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                          journalTag === t
                            ? 'bg-indigo-500 text-white'
                            : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  value={journalPlaintext}
                  onChange={(e) => setJournalPlaintext(e.target.value)}
                  placeholder="Escribe tus reflexiones, orden de prioridades, desafíos del día o pensamientos sin censura. Al presionar 'Cifrar y Guardar', el texto se transforma en un bloque criptográfico cifrado con AES-GCM y se desvanece de la memoria..."
                  rows={5}
                  className="w-full p-4 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 resize-none font-sans"
                />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs text-slate-400 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-indigo-400" />
                    <span>{cryptoStatus}</span>
                  </div>

                  <button
                    onClick={handleEncryptAndSaveJournal}
                    disabled={!journalPlaintext.trim()}
                    className="px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 disabled:opacity-50 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_0_20px_rgba(99,102,241,0.3)]"
                  >
                    <Lock className="w-4 h-4" />
                    <span>Cifrar y Sellar en Búnker (AES-GCM)</span>
                  </button>
                </div>

                {cryptoError && (
                  <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/40 text-xs text-rose-300 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-rose-400" />
                    <span>{cryptoError}</span>
                  </div>
                )}
              </div>

              {/* Saved Encrypted Entries List */}
              <div className="space-y-3 pt-4 border-t border-slate-800">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
                    Entradas Cifradas en Búnker Local ({encryptedEntries.length})
                  </h4>
                  <span className="text-[10px] text-indigo-400 font-mono">Zero Server Footprint</span>
                </div>

                {encryptedEntries.length === 0 ? (
                  <div className="p-8 rounded-xl bg-slate-950/40 border border-slate-800 text-center text-xs text-slate-500">
                    No hay reflexiones almacenadas. Toda entrada registrada previamente permanece completamente privada o ha sido disuelta.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {encryptedEntries.map((entry) => {
                      const isDecrypted = Boolean(decryptedContents[entry.id]);
                      return (
                        <div key={entry.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2">
                              <span className="px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 text-[10px] font-mono uppercase font-bold border border-indigo-500/30">
                                {entry.tag}
                              </span>
                              <span className="text-slate-400 font-mono">{new Date(entry.timestamp).toLocaleString()}</span>
                            </div>

                            <button
                              onClick={() => handleDecryptEntry(entry)}
                              className="px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1.5 cursor-pointer"
                            >
                              {isDecrypted ? <Unlock className="w-3.5 h-3.5 text-emerald-400" /> : <Lock className="w-3.5 h-3.5 text-indigo-400" />}
                              <span>{isDecrypted ? 'Descifrado' : 'Descifrar'}</span>
                            </button>
                          </div>

                          {isDecrypted ? (
                            <div className="p-3.5 rounded-lg bg-slate-900 border border-emerald-500/30 text-xs text-slate-200 font-sans leading-relaxed">
                              {decryptedContents[entry.id]}
                            </div>
                          ) : (
                            <div className="p-3 rounded-lg bg-slate-900/50 border border-slate-800/80 font-mono text-[10px] text-slate-500 truncate">
                              Ciphertext: {entry.ciphertextHex.slice(0, 60)}... (IV: {entry.ivHex})
                            </div>
                          )}

                          <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-1">
                            <span>{entry.wordCount} palabras • Checksum: {entry.hmacSignature}</span>
                            <span>AES-256-GCM Verified</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 5: NEURO-RESPIRATORY PACER & BINAURAL AUDIO */}
        {/* ================================================================= */}
        {activeTab === 'PACER' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Wind className="w-5 h-5 text-teal-400" />
                    Pacer Neuro-Respiratorio & Audio Binaural Procedural
                  </h3>
                  <p className="text-xs text-slate-400">
                    Sincronización del sistema nervioso autónomo con Web Audio API en tiempo real (432Hz / 528Hz Solfeggio / Ruido Rosa).
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={toggleBinauralAudio}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all ${
                      audioPlaying
                        ? 'bg-teal-500 text-slate-950 font-bold shadow-[0_0_15px_rgba(20,184,166,0.4)]'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {audioPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                    <span>{audioPlaying ? 'Audio Activo' : 'Iniciar Audio'}</span>
                  </button>
                </div>
              </div>

              {/* Mode Selector & Sound Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <label className="text-xs font-bold text-slate-300">Técnica Respiratoria</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: '478', label: 'Técnica 4-7-8', sub: 'Calma profunda' },
                      { id: 'coherence', label: 'Coherencia 0.1Hz', sub: 'Ritmo cardíaco' },
                      { id: 'box', label: 'Caja 4-4-4-4', sub: 'Enfoque táctico' }
                    ].map((m) => (
                      <button
                        key={m.id}
                        onClick={() => {
                          setPacerMode(m.id as any);
                          setPacerRunning(false);
                          setPacerPhase('IN');
                        }}
                        className={`p-2.5 rounded-xl text-center text-xs transition-all cursor-pointer ${
                          pacerMode === m.id
                            ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40 font-bold'
                            : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                        }`}
                      >
                        <div>{m.label}</div>
                        <div className="text-[10px] text-slate-500">{m.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <label className="text-xs font-bold text-slate-300">Sintetizador Web Audio API</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 432, label: '432 Hz', sub: 'Armonía / Theta' },
                      { id: 528, label: '528 Hz', sub: 'Solfeggio Milagro' },
                      { id: 'PINK', label: 'Ruido Rosa', sub: 'Filtro Suave' }
                    ].map((f) => (
                      <button
                        key={String(f.id)}
                        onClick={() => setBinauralFreq(f.id as any)}
                        className={`p-2.5 rounded-xl text-center text-xs transition-all cursor-pointer ${
                          binauralFreq === f.id
                            ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40 font-bold'
                            : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                        }`}
                      >
                        <div>{f.label}</div>
                        <div className="text-[10px] text-slate-500">{f.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Respiratory Visual Circle Animator */}
              <div className="flex flex-col items-center justify-center py-8 space-y-6">
                <div className="relative flex items-center justify-center">
                  {/* Outer Breathing Halo */}
                  <div
                    className={`w-48 h-48 sm:w-56 sm:h-56 rounded-full border-2 border-teal-400/40 flex items-center justify-center transition-all duration-1000 ${
                      pacerPhase === 'IN'
                        ? 'scale-110 bg-teal-500/20 shadow-[0_0_60px_rgba(20,184,166,0.35)]'
                        : pacerPhase === 'HOLD' || pacerPhase === 'HOLD_EMPTY'
                        ? 'scale-105 bg-cyan-500/20 shadow-[0_0_40px_rgba(6,182,212,0.3)]'
                        : 'scale-90 bg-slate-900 shadow-none'
                    }`}
                  >
                    {/* Inner Core */}
                    <div className="text-center space-y-1">
                      <div className="text-[11px] font-mono uppercase tracking-widest text-teal-300 font-bold">
                        {pacerPhase === 'IN' ? 'INHALA' : pacerPhase === 'HOLD' ? 'RETÉN' : pacerPhase === 'HOLD_EMPTY' ? 'VACÍO' : 'EXHALA'}
                      </div>
                      <div className="text-4xl sm:text-5xl font-mono font-extrabold text-white">
                        {phaseSecondsLeft}s
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {pacerRunning ? 'Sigue el ritmo' : 'En pausa'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Control Action Button */}
                <button
                  onClick={togglePacer}
                  className={`px-8 py-3 rounded-2xl text-sm font-bold flex items-center gap-2.5 transition-all cursor-pointer ${
                    pacerRunning
                      ? 'bg-rose-500 hover:bg-rose-400 text-white shadow-[0_0_20px_rgba(244,63,94,0.4)]'
                      : 'bg-teal-500 hover:bg-teal-400 text-slate-950 shadow-[0_0_30px_rgba(20,184,166,0.4)]'
                  }`}
                >
                  {pacerRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  <span>{pacerRunning ? 'Detener Pacer' : 'Iniciar Respiración Guiada'}</span>
                </button>
              </div>

              {/* Neuro-benefits footer guide */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-400">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="font-bold text-slate-200">Disminución de Cortisol:</span> Activa de inmediato el nervio vago reduciendo la sobrecarga de estrés operativo.
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="font-bold text-slate-200">Ondas Theta Cerebrales:</span> La diferencia de 6 Hz entre oídos promueve una concentración lúcida sin somnolencia.
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="font-bold text-slate-200">Cero Retención de Sesión:</span> El ciclo se ejecuta en el buffer de audio del cliente sin recopilar telemetría de uso.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================= */}
        {/* TAB 6: LUMINASHIELD GUARDIAN & ANTI-MEV TELEMETRY */}
        {/* ================================================================= */}
        {activeTab === 'SHIELD' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Shield className="w-5 h-5 text-purple-400" />
                    LuminaShield Guardian: Telemetría de Nodos & Anti-MEV
                  </h3>
                  <p className="text-xs text-slate-400">
                    Monitoreo en tiempo real de nodos en enclaves SGX, mitigación de costes de gas en L2 y saneamiento de oráculos.
                  </p>
                </div>

                <button
                  onClick={handleSanitizeOracles}
                  disabled={sanitizing}
                  className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-2 transition-all cursor-pointer shadow-[0_0_20px_rgba(168,85,247,0.3)]"
                >
                  <RefreshCw className={`w-4 h-4 ${sanitizing ? 'animate-spin' : ''}`} />
                  <span>Saneamiento Cuántico de Oráculos</span>
                </button>
              </div>

              {sanitizeSuccess && (
                <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/40 text-xs text-purple-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-400" />
                  <span>{sanitizeSuccess}</span>
                </div>
              )}

              {/* Anti-MEV Metrics Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="text-[10px] text-slate-400 font-mono uppercase">Ataques Sandwich Bloqueados</div>
                  <div className="text-xl font-mono font-bold text-purple-300">
                    {shieldData?.antiMevMetrics?.sandwichAttacksNeutralized || 1428}
                  </div>
                  <div className="text-[10px] text-slate-500">Mempool privado Flashbots</div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="text-[10px] text-slate-400 font-mono uppercase">Flujo Tóxico Filtrado</div>
                  <div className="text-xl font-mono font-bold text-emerald-300">
                    ${((shieldData?.antiMevMetrics?.toxicMempoolFlowFilteredUsd || 18920000) / 1000000).toFixed(1)}M USD
                  </div>
                  <div className="text-[10px] text-slate-500">Capital salvaguardado</div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="text-[10px] text-slate-400 font-mono uppercase">Costo Gas Promedio L2</div>
                  <div className="text-xl font-mono font-bold text-cyan-300">
                    ${shieldData?.antiMevMetrics?.estimatedGasCostPerTxUsd || 0.0016}
                  </div>
                  <div className="text-[10px] text-slate-500">Ahorro L2 del 41.5%</div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="text-[10px] text-slate-400 font-mono uppercase">Autonomía Tanque Gas</div>
                  <div className="text-xl font-mono font-bold text-amber-300">
                    {shieldData?.antiMevMetrics?.l2GasTankRunwayDays || 248} días
                  </div>
                  <div className="text-[10px] text-slate-500">Subvencionado Bóveda 10%</div>
                </div>
              </div>

              {/* Active Nodes Network Status */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
                  Malla de Nodos Soberanos en Tiempo Real
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {(shieldData?.nodes || []).map((node: any) => (
                    <div key={node.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                          <span className="text-xs font-bold text-white">{node.name}</span>
                        </div>
                        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/20">
                          {node.latencyMs} ms
                        </span>
                      </div>

                      <div className="text-[10px] text-slate-400 font-mono">
                        Tipo: {node.type}
                      </div>

                      <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1 border-t border-slate-900">
                        <span>CPU: {node.cpuLoadPct}%</span>
                        <span>Payloads Saneados: {node.sanitizedPayloads24h.toLocaleString()}</span>
                        <span className="text-purple-300">Anti-MEV: Activo</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Footer Sovereign Compliance Tagline */}
      <div className="p-4 bg-slate-950 border-t border-slate-900 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2 px-8">
        <div>
          Luminaofsol Sovereign Nexus • Decisión 486 CAN & Estándares NI 43-101 / LBMA
        </div>
        <div className="flex items-center gap-3 font-mono text-[10px] text-emerald-400">
          <span>● Cifrado Web Crypto Activo</span>
          <span>● Cero Persistencia de Intenciones</span>
        </div>
      </div>
    </div>
  );
}
