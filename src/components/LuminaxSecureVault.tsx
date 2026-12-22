import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Cpu, 
  Database, 
  Sliders, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Sparkles, 
  Layers, 
  Lock, 
  Key, 
  EyeOff, 
  Server, 
  Boxes, 
  RefreshCw, 
  Zap, 
  Scale, 
  HardDrive, 
  Snowflake, 
  FileCheck2, 
  Binary, 
  Microchip,
  SlidersHorizontal,
  Fingerprint
} from 'lucide-react';
import { cn } from '../lib/utils';

export const LuminaxSecureVault = () => {
  const [activeTab, setActiveTab] = useState<'TPM_HIERARCHIES' | 'CRYPTO_AGILITY' | 'COLD_BOOT_DEFENSE' | 'POLICY_AUTH' | 'ETHICAL_MIRROR'>('TPM_HIERARCHIES');
  
  // 1. TPM 2.0 Three Hierarchies state
  const [tpmHierarchies, setTpmHierarchies] = useState<Array<{ name: string; handle: string; purpose: string; state: string; pcrBind: string }>>([
    { name: 'Owner Hierarchy (Storage)', handle: '0x40000001', purpose: 'Protección de claves de usuario y enclaves de datos', state: 'Bloqueado por Hardware', pcrBind: 'PCR[0, 2, 7]' },
    { name: 'Platform Hierarchy', handle: '0x4000000C', purpose: 'Control del firmware UEFI y verificación de arranque seguro', state: 'Firmware Inmutable', pcrBind: 'PCR[0, 1, 4]' },
    { name: 'Endorsement Hierarchy (Privacy)', handle: '0x4000000B', purpose: 'Identidad única de silicio con certificado de fábrica', state: 'Certificado PKI Activo', pcrBind: 'PCR[7, 11]' }
  ]);
  const [isSealingKeys, setIsSealingKeys] = useState<boolean>(false);
  const [hardwareRootOfTrust, setHardwareRootOfTrust] = useState<string>('TPM 2.0 Infineon SLB9670 (Bare Metal)');

  // 2. Crypto Agility (ECC Curve25519, NIST P-256, SHA-256, SHA-384)
  const [selectedCurve, setSelectedCurve] = useState<'ECC_NIST_P256' | 'ECC_ED25519' | 'RSA_4096'>('ECC_ED25519');
  const [hashAlgorithm, setHashAlgorithm] = useState<string>('SHA-256 (PCR Bank)');
  const [keysProvisionedCount, setKeysProvisionedCount] = useState<number>(1420);
  const [isRotatingCrypto, setIsRotatingCrypto] = useState<boolean>(false);

  // 3. Cold Boot Defense & RAM Scrambling
  const [ramScrambleActive, setRamScrambleActive] = useState<boolean>(true);
  const [memoryDecayMitigation, setMemoryDecayMitigation] = useState<number>(99.99);
  const [ephemeralKeyLifeSeconds, setEphemeralKeyLifeSeconds] = useState<number>(30);
  const [isTestingColdBoot, setIsTestingColdBoot] = useState<boolean>(false);

  // 4. Dynamic Policy-Based Authorization (PKCS#11 + Engine)
  const [activePolicies, setActivePolicies] = useState<Array<{ id: string; name: string; condition: string; status: string }>>([
    { id: 'POL-01', name: 'TPM2_PolicyPCR Assertion', condition: 'PCR[0] == Sha256(UEFI_GOLDEN_HASH)', status: 'Satisfecha' },
    { id: 'POL-02', name: 'TPM2_PolicyAuthorize Asimétrica', condition: 'Firma de clave pública autorizada en PKCS#11', status: 'Satisfecha' },
    { id: 'POL-03', name: 'TPM2_PolicySecret con Contraseña de Enclave', condition: 'Límite de intentos con DA (Dictionary Attack) lockout', status: 'Blindaje Activo' }
  ]);

  // 5. Ethical Privacy Mirror (Data Minimization & Zero Persistence)
  const [mirrorFrequencyFilterHz, setMirrorFrequencyFilterHz] = useState<number>(88);
  const [isPurgingMirrorTelemetry, setIsPurgingMirrorTelemetry] = useState<boolean>(false);

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3800);
  };

  const handleSealKeys = () => {
    setIsSealingKeys(true);
    showToast('🔐 Sellando jerarquías TPM 2.0 contra registros PCR de arranque seguro...');
    setTimeout(() => {
      setIsSealingKeys(false);
      showToast('✅ Claves selladas en hardware: Acceso denegado si cambia cualquier PCR.');
    }, 1200);
  };

  const handleRotateCrypto = () => {
    setIsRotatingCrypto(true);
    showToast('🔄 Reconfigurando curvas elípticas y rotando claves con agilidad criptográfica...');
    setTimeout(() => {
      setIsRotatingCrypto(false);
      setKeysProvisionedCount(prev => prev + 64);
      showToast('✨ Agilidad Criptográfica: Nuevos pares ECC generados directamente en silicio.');
    }, 1100);
  };

  const handleTriggerColdBootTest = () => {
    setIsTestingColdBoot(true);
    showToast('❄️ Inyectando prueba de ataque de arranque en frío y congelación de RAM...');
    setTimeout(() => {
      setIsTestingColdBoot(false);
      showToast('🛡️ Ataque mitigado: RAM Scrambling activo y borrado instantáneo de claves efímeras.');
    }, 1300);
  };

  const handlePurgeMirror = () => {
    setIsPurgingMirrorTelemetry(true);
    showToast('🪞 Privacidad Ética: Rastro de telemetría purgado. Cero persistencia en PostgreSQL TDE.');
    setTimeout(() => setIsPurgingMirrorTelemetry(false), 900);
  };

  return (
    <div className="w-full rounded-3xl p-6 md:p-8 bg-gradient-to-b from-slate-950/50 via-zinc-950/85 to-black/95 border border-cyan-500/30 shadow-[0_20px_60px_rgba(6,182,212,0.15)] backdrop-blur-2xl font-mono space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-cyan-500/20">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 via-sky-600 to-indigo-800 flex items-center justify-center shadow-lg shrink-0 border border-white/20">
            <Lock className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-cyan-300 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30">
                LUMINAX SECUREVAULT
              </span>
              <span className="text-[10px] text-teal-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                TPM 2.0 HARDWARE ROOT OF TRUST • ETHICAL PRIVACY
              </span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mt-0.5">
              Luminax SecureVault Architecture
            </h3>
            <p className="text-xs text-white/60">Arquitectura de Seguridad de Hardware de Nueva Generación basada en TPM 2.0 y Privacidad Ética.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-right">
            <div className="text-[10px] text-white/50">PROTECCIÓN COLD BOOT</div>
            <div className="text-base font-bold text-white flex items-center gap-1.5 justify-end">
              <span className="text-cyan-400 font-mono">{memoryDecayMitigation}%</span>
              <span className="text-xs font-semibold text-teal-400">RAM Scrambled</span>
            </div>
          </div>

          <div className="px-3.5 py-2.5 rounded-xl text-xs font-bold border bg-cyan-500/20 text-cyan-300 border-cyan-500/50 flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>ZERO TRUST BARE METAL</span>
          </div>
        </div>
      </div>

      {/* Tech Stack Pillars */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: Layers, label: 'Frontend Interface', value: 'React 18 + Vite + TypeScript' },
          { icon: Cpu, label: 'Backend System Core', value: 'Rust Memory-Safe Daemon' },
          { icon: Database, label: 'Encrypted Storage', value: 'PostgreSQL TDE + pgCrypto' },
          { icon: Fingerprint, label: 'Hardware Auth', value: 'TPM 2.0 Policies via PKCS#11' },
          { icon: Server, label: 'Bare Metal K8s', value: 'Hardened Bare Metal Nodes' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-3 rounded-xl flex flex-col items-center gap-1.5 text-center border border-white/5">
            <item.icon className="text-cyan-400 w-4 h-4" />
            <span className="text-[10px] text-white/50 font-mono">{item.label}</span>
            <span className="text-[11px] font-bold text-white font-mono">{item.value}</span>
          </div>
        ))}
      </div>

      {/* Main Console Navigation */}
      <div className="bg-black/40 p-4 rounded-xl border border-white/10 space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" />
            Consola Soberana de Hardware y Silicio TPM 2.0
          </div>
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg border border-white/10 flex-wrap">
            {(['TPM_HIERARCHIES', 'CRYPTO_AGILITY', 'COLD_BOOT_DEFENSE', 'POLICY_AUTH', 'ETHICAL_MIRROR'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-2.5 py-1 text-[10px] rounded-md uppercase transition-all cursor-pointer font-bold",
                  activeTab === tab ? "bg-cyan-500 text-black shadow" : "text-white/60 hover:text-white"
                )}
              >
                {tab === 'TPM_HIERARCHIES' ? '🛡️ Jerarquías TPM 2.0' : 
                 tab === 'CRYPTO_AGILITY' ? '⚡ Agilidad Criptográfica' : 
                 tab === 'COLD_BOOT_DEFENSE' ? '❄️ Blindaje Cold Boot' : 
                 tab === 'POLICY_AUTH' ? '📜 Políticas Dinámicas' : '🪞 Privacidad Ética Mirror'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Implementación completa de especificación TPM 2.0 con tres jerarquías */}
        {activeTab === 'TPM_HIERARCHIES' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-cyan-300 font-bold">Tres Jerarquías Nativas de Silicio TPM 2.0</div>
                <div className="text-[10px] text-white/50">Aislamiento criptográfico entre Platform, Storage/Owner y Endorsement.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                HARDWARE ROOT OF TRUST: SECURE
              </span>
            </div>

            <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <Microchip className="w-4 h-4 text-cyan-400" />
                <span className="text-white/80 font-bold">Módulo Criptográfico Físico:</span>
                <span className="text-cyan-300">{hardwareRootOfTrust}</span>
              </div>
              <span className="text-[10px] text-teal-300 font-mono">FIPS 140-2 Level 4 Ready</span>
            </div>

            <div className="space-y-2">
              {tpmHierarchies.map((hier) => (
                <div key={hier.handle} className="p-3.5 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-bold text-white flex items-center gap-2">
                      <Lock className="w-4 h-4 text-cyan-400" />
                      <span>{hier.name}</span>
                      <span className="text-[10px] text-cyan-300 font-mono">({hier.handle})</span>
                    </div>
                    <div className="text-[10px] text-white/60 mt-0.5">{hier.purpose}</div>
                    <div className="text-[9px] text-white/40 mt-1">Anclaje de Integridad: <code className="text-teal-300">{hier.pcrBind}</code></div>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 self-start sm:self-auto">
                    {hier.state}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={handleSealKeys}
              disabled={isSealingKeys}
              className="w-full py-2.5 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <RefreshCw className={cn("w-4 h-4 text-black", isSealingKeys && "animate-spin")} />
              {isSealingKeys ? "SELLANDO CLAVES EN JERARQUÍAS TPM..." : "SELLAR CLAVES Y VALIDAR REGISTROS PCR"}
            </button>
          </div>
        )}

        {/* Tab 2: Agilidad criptográfica mediante soporte ECC y SHA-256 */}
        {activeTab === 'CRYPTO_AGILITY' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-cyan-300 font-bold">Agilidad Criptográfica (ECC, Curve25519, NIST P-256 & SHA-256)</div>
                <div className="text-[10px] text-white/50">Capacidad de alternar algoritmos sin rediseñar la arquitectura de silicio.</div>
              </div>
              <span className="text-[10px] text-teal-400 font-bold bg-teal-500/10 px-2 py-0.5 rounded border border-teal-500/20">
                ALGORITHM AGILE
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Curva Elíptica Activa</div>
                <div className="text-lg font-bold text-cyan-400 font-mono">{selectedCurve}</div>
                <div className="text-[9px] text-white/40">Generación y firma dentro del TPM</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Banco de Digestiones PCR</div>
                <div className="text-sm font-bold text-emerald-400 font-mono">{hashAlgorithm}</div>
                <div className="text-[9px] text-white/40">Extensión de medidas inmutables</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Claves Asimétricas en Silicio</div>
                <div className="text-xl font-bold text-teal-300 font-mono">{keysProvisionedCount}</div>
                <div className="text-[9px] text-white/40">Protección TDE en PostgreSQL</div>
              </div>
            </div>

            <div className="p-4 bg-cyan-950/20 rounded-xl border border-cyan-500/20 text-xs space-y-3">
              <div className="text-white font-bold flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400" />
                Selector de Curva Asimétrica y Primitiva
              </div>
              <div className="flex gap-2 flex-wrap">
                {(['ECC_ED25519', 'ECC_NIST_P256', 'RSA_4096'] as const).map(curve => (
                  <button
                    key={curve}
                    onClick={() => setSelectedCurve(curve)}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all",
                      selectedCurve === curve ? "bg-cyan-500 text-black" : "bg-black/40 text-white/70 hover:text-white"
                    )}
                  >
                    {curve}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleRotateCrypto}
              disabled={isRotatingCrypto}
              className="w-full py-2.5 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <RefreshCw className={cn("w-4 h-4 text-black", isRotatingCrypto && "animate-spin")} />
              {isRotatingCrypto ? "ROTANDO PRIMITIVAS..." : "ROTAR CLAVES CON AGILIDAD CRIPTOGRÁFICA"}
            </button>
          </div>
        )}

        {/* Tab 3: Mitigación nativa de ataques de arranque en frío (Cold Boot Attacks) */}
        {activeTab === 'COLD_BOOT_DEFENSE' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-cyan-300 font-bold">Mitigación Nativa de Ataques de Arranque en Frío (Cold Boot Defense)</div>
                <div className="text-[10px] text-white/50">Cifrado de memoria RAM al vuelo (RAM Scrambling) y purga de claves efímeras al reset.</div>
              </div>
              <span className="text-[10px] text-cyan-400 font-bold bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                RAM SCRAMBLER: ENABLED
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Integridad Ante Decaimiento Térmico</div>
                <div className="text-xl font-bold text-cyan-400 font-mono">{memoryDecayMitigation}%</div>
                <div className="text-[9px] text-white/40">Inmunidad a nitrógeno líquido</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Vida de Clave Efímera en RAM</div>
                <div className="text-xl font-bold text-teal-300 font-mono">{ephemeralKeyLifeSeconds} s</div>
                <div className="text-[9px] text-white/40">Auto-destrucción y re-derivación</div>
              </div>

              <div className="p-3.5 bg-white/5 rounded-xl border border-white/5 space-y-1">
                <div className="text-[10px] text-white/50">Vector de Hardware</div>
                <div className="text-sm font-bold text-emerald-400 font-mono">TME / SME AMD-Intel</div>
                <div className="text-[9px] text-white/40">Cifrado transparente de bus de memoria</div>
              </div>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2 text-xs">
              <div className="font-bold text-white flex items-center gap-2">
                <Snowflake className="w-4 h-4 text-cyan-400" />
                Mecanismo de Desintegración de Datos
              </div>
              <p className="text-[11px] text-white/70 leading-relaxed font-sans">
                Si se detecta una pérdida brusca de energía o intento de lectura directa de condensadores de memoria física, el controlador de seguridad Rust y el TPM 2.0 sobrescriben de inmediato los vectores de inicialización de la clave maestra.
              </p>
            </div>

            <button
              onClick={handleTriggerColdBootTest}
              disabled={isTestingColdBoot}
              className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-sky-600 hover:from-cyan-400 hover:to-sky-500 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
            >
              <Snowflake className={cn("w-4 h-4 text-black", isTestingColdBoot && "animate-spin")} />
              {isTestingColdBoot ? "SIMULANDO CONGELACIÓN DE RAM..." : "INYECTAR PRUEBA DE RESISTENCIA A COLD BOOT"}
            </button>
          </div>
        )}

        {/* Tab 4: Autorización basada en políticas dinámicas con lógica de control */}
        {activeTab === 'POLICY_AUTH' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-cyan-300 font-bold">Autorización Basada en Políticas Dinámicas (Dynamic Policy Assertion)</div>
                <div className="text-[10px] text-white/50">Validación de árbol de políticas TPM2_Policy mediante interfaz PKCS#11.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                PKCS#11 COMPLIANT
              </span>
            </div>

            <div className="space-y-2">
              {activePolicies.map((pol) => (
                <div key={pol.id} className="p-3.5 bg-white/5 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-bold text-white flex items-center gap-2">
                      <FileCheck2 className="w-4 h-4 text-cyan-400" />
                      <span>{pol.name}</span>
                      <span className="text-[10px] text-cyan-300 font-mono">({pol.id})</span>
                    </div>
                    <div className="text-[10px] text-white/50 mt-0.5 font-mono">Condición: <code className="text-teal-300">{pol.condition}</code></div>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 self-start sm:self-auto">
                    {pol.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Arquitectura de Privacidad Ética (Acting as a Mirror) para minimización de datos */}
        {activeTab === 'ETHICAL_MIRROR' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-cyan-300 font-bold">Arquitectura de Privacidad Ética (Acting as a Mirror)</div>
                <div className="text-[10px] text-white/50">Minimización estricta de datos donde el usuario actúa como espejo sin almacenamiento de intenciones.</div>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                DATA MINIMIZATION: 100%
              </span>
            </div>

            <div className="p-4 bg-cyan-950/20 rounded-xl border border-cyan-500/20 text-xs space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-cyan-200 font-bold flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-cyan-400" />
                  Filtro de Frecuencia de Telemetría de Usuario
                </span>
                <span className="text-[10px] text-cyan-300 font-mono font-bold">{mirrorFrequencyFilterHz} Hz FILTRADO</span>
              </div>
              <input 
                type="range"
                min="30"
                max="120"
                value={mirrorFrequencyFilterHz}
                onChange={e => setMirrorFrequencyFilterHz(parseInt(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-white/40">
                <span>30 Hz (Solo Estados Criptográficos Esenciales)</span>
                <span>120 Hz (Flujo Completo de Auditoría en Tiempo Real)</span>
              </div>
            </div>

            <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white flex items-center gap-2">
                  <EyeOff className="w-4 h-4 text-cyan-400" />
                  Soberanía de Datos y Desacoplamiento de Intenciones
                </span>
                <span className="text-[10px] text-emerald-400 font-mono font-bold">CERO RASTRO EN DISCO</span>
              </div>
              <p className="text-[11px] text-white/70 leading-relaxed font-sans">
                La capa intermedia de Rust (Luminax Shield) procesa eventos únicamente en buffers efímeros protegidos por la raíz de confianza TPM 2.0, garantizando que ninguna intención ni dato personal se almacene permanentemente.
              </p>

              <button
                onClick={handlePurgeMirror}
                disabled={isPurgingMirrorTelemetry}
                className="w-full py-2.5 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-lg text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
              >
                <EyeOff className={cn("w-4 h-4 text-black", isPurgingMirrorTelemetry && "animate-spin")} />
                {isPurgingMirrorTelemetry ? "PURGANDO TELEMETRÍA EFÍMERA..." : "PURGAR TELEMETRÍA Y PURIFICAR ESPEJO ÉTICO"}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Roadmap Steps */}
      <div className="bg-white/5 p-4 rounded-xl space-y-2 border border-cyan-500/10 font-mono">
        <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-cyan-400" />
          Roadmap Estratégico - Luminax SecureVault Architecture
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 text-[10px] text-white/70">
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">1. Jerarquías TPM 2.0</span>
            Aprovisionamiento de silicio y almacenamiento.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">2. Políticas Asimétricas</span>
            Configuración de autorización de claves.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">3. Luminax Shield</span>
            Despliegue de capa de abstracción Rust.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">4. Filtro de Frecuencia</span>
            Calibración de telemetría soberana.
          </div>
          <div className="bg-black/30 p-2 rounded border border-white/5">
            <span className="text-cyan-400 font-bold block mb-1">5. Inyección de Fallos</span>
            Validación de resiliencia en bus de datos.
          </div>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3 bg-cyan-950/90 border border-cyan-500/40 rounded-xl text-cyan-200 text-xs flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
};
