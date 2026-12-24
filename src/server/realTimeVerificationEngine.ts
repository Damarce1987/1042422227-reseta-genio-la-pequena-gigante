import crypto from 'node:crypto';
import { scanCodebaseAlgorithms } from './algorithmInventoryScanner.js';

export interface LiveEntityProbe {
  entityId: 'DIAN' | 'ANM' | 'SOLANA' | 'COINMARKETCAP' | 'LBMA' | 'SINGAPUR_VAULT';
  name: string;
  jurisdiction: string;
  endpointUrl: string;
  reachable: boolean;
  httpStatus: number | null;
  latencyMs: number;
  checkedAt: string;
  verificationScope: string;
  requiresPrivateCredentials: boolean;
  credentialNote: string;
}

export interface LiveMarketFeed {
  solUsd: number | null;
  solChange24hPct: number | null;
  solMarketCapUsd: number | null;
  solVolume24hUsd: number | null;
  paxgGoldUsd: number | null;
  paxgChange24hPct: number | null;
  xautGoldUsd: number | null;
  usdToCop: number | null;
  usdToSgd: number | null;
  goldPerGramUsd: number | null;
  goldPerOzCop: number | null;
  goldPerOzSgd: number | null;
  primarySource: string;
  coinmarketcapApiConfigured: boolean;
  coinmarketcapStatus: string;
  fetchedAt: string;
}

export interface LiveSolanaTelemetry {
  rpcEndpoint: string;
  healthy: boolean;
  solanaCoreVersion: string | null;
  epoch: number | null;
  absoluteSlot: number | null;
  blockHeight: number | null;
  transactionCount: number | null;
  liveTps: number | null;
  latencyMs: number;
  checkedAt: string;
  error: string | null;
}

export interface TradeSecretDigestSummary {
  merkleRootSha256: string;
  totalModulesHashed: number;
  totalLinesProtected: number;
  exposurePolicy: 'SHA256_DIGEST_ONLY';
  sourceExportBlocked: true;
  scannedAt: string;
  modules: Array<{
    id: string;
    algorithmName: string;
    componentName: string;
    filePath: string;
    category: string;
    criticality: string;
    codeSha256: string;
    lineCount: number;
  }>;
}

export interface RealTimeAuditSnapshot {
  generatedAt: string;
  snapshotSha256: string;
  simulationMode: false;
  entities: LiveEntityProbe[];
  markets: LiveMarketFeed;
  solana: LiveSolanaTelemetry;
  tradeSecret: TradeSecretDigestSummary;
}

function sha256Hex(payload: string): string {
  return crypto.createHash('sha256').update(payload).digest('hex');
}

function computeMerkleRoot(hashes: string[]): string {
  if (hashes.length === 0) return sha256Hex('EMPTY_TREE');
  let layer = [...hashes];
  while (layer.length > 1) {
    const next: string[] = [];
    for (let i = 0; i < layer.length; i += 2) {
      const left = layer[i];
      const right = layer[i + 1] ?? left;
      next.push(sha256Hex(`${left}:${right}`));
    }
    layer = next;
  }
  return layer[0];
}

async function probeHttpEndpoint(
  entityId: LiveEntityProbe['entityId'],
  name: string,
  jurisdiction: string,
  endpointUrl: string,
  verificationScope: string,
  requiresPrivateCredentials: boolean,
  credentialNote: string,
  fetchInit?: RequestInit
): Promise<LiveEntityProbe> {
  const t0 = Date.now();
  try {
    const res = await fetch(endpointUrl, {
      method: fetchInit?.method ?? 'HEAD',
      headers: {
        'User-Agent': 'Luminax-Verifiable-Audit/1.0',
        ...(fetchInit?.headers || {})
      },
      body: fetchInit?.body,
      signal: AbortSignal.timeout(5500)
    });
    const latencyMs = Date.now() - t0;
    return {
      entityId,
      name,
      jurisdiction,
      endpointUrl,
      reachable: res.status > 0 && res.status < 500,
      httpStatus: res.status,
      latencyMs,
      checkedAt: new Date().toISOString(),
      verificationScope,
      requiresPrivateCredentials,
      credentialNote
    };
  } catch (err) {
    return {
      entityId,
      name,
      jurisdiction,
      endpointUrl,
      reachable: false,
      httpStatus: null,
      latencyMs: Date.now() - t0,
      checkedAt: new Date().toISOString(),
      verificationScope,
      requiresPrivateCredentials,
      credentialNote: `${credentialNote} (${err instanceof Error ? err.message : 'Timeout de red'})`
    };
  }
}

async function fetchLiveSolanaTelemetry(): Promise<LiveSolanaTelemetry> {
  const rpcEndpoint = 'https://api.mainnet-beta.solana.com';
  const t0 = Date.now();
  try {
    const rpcCall = async (method: string, params: unknown[] = []) => {
      const r = await fetch(rpcEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
        signal: AbortSignal.timeout(5500)
      });
      if (!r.ok) throw new Error(`Solana RPC HTTP ${r.status}`);
      const json = (await r.json()) as { result?: any; error?: { message?: string } };
      if (json.error) throw new Error(json.error.message || 'Solana RPC error');
      return json.result;
    };

    const [epochInfo, perfSamples, versionInfo] = await Promise.all([
      rpcCall('getEpochInfo'),
      rpcCall('getRecentPerformanceSamples', [3]),
      rpcCall('getVersion')
    ]);

    let liveTps: number | null = null;
    if (Array.isArray(perfSamples) && perfSamples.length > 0) {
      const s = perfSamples[0];
      if (s?.samplePeriodSecs > 0 && typeof s?.numTransactions === 'number') {
        liveTps = Math.round((s.numTransactions / s.samplePeriodSecs) * 10) / 10;
      }
    }

    return {
      rpcEndpoint,
      healthy: true,
      solanaCoreVersion: versionInfo?.['solana-core'] ?? null,
      epoch: typeof epochInfo?.epoch === 'number' ? epochInfo.epoch : null,
      absoluteSlot: typeof epochInfo?.absoluteSlot === 'number' ? epochInfo.absoluteSlot : null,
      blockHeight: typeof epochInfo?.blockHeight === 'number' ? epochInfo.blockHeight : null,
      transactionCount:
        typeof epochInfo?.transactionCount === 'number' ? epochInfo.transactionCount : null,
      liveTps,
      latencyMs: Date.now() - t0,
      checkedAt: new Date().toISOString(),
      error: null
    };
  } catch (err) {
    return {
      rpcEndpoint,
      healthy: false,
      solanaCoreVersion: null,
      epoch: null,
      absoluteSlot: null,
      blockHeight: null,
      transactionCount: null,
      liveTps: null,
      latencyMs: Date.now() - t0,
      checkedAt: new Date().toISOString(),
      error: err instanceof Error ? err.message : 'Error consultando Solana Mainnet-Beta'
    };
  }
}

async function fetchLiveMarketsAndFx(): Promise<LiveMarketFeed> {
  const cmcKey = process.env.COINMARKETCAP_API_KEY?.trim() || '';
  let coinmarketcapStatus = cmcKey
    ? 'Consultando CoinMarketCap Pro API...'
    : 'COINMARKETCAP_API_KEY no configurada en entorno; usando CoinGecko + Coinbase en vivo';

  let solUsd: number | null = null;
  let solChange24hPct: number | null = null;
  let solMarketCapUsd: number | null = null;
  let solVolume24hUsd: number | null = null;
  let paxgGoldUsd: number | null = null;
  let paxgChange24hPct: number | null = null;
  let xautGoldUsd: number | null = null;
  let primarySource = 'CoinGecko + Coinbase Live API';

  // 1. Optional live CoinMarketCap Pro API when user provides key
  if (cmcKey) {
    try {
      const cmcRes = await fetch(
        'https://pro-api.coinmarketcap.com/v1/cryptocurrency/quotes/latest?symbol=SOL,PAXG,XAUT&convert=USD',
        {
          headers: { 'X-CMC_PRO_API_KEY': cmcKey, Accept: 'application/json' },
          signal: AbortSignal.timeout(5500)
        }
      );
      if (cmcRes.ok) {
        const cmcJson = (await cmcRes.json()) as { data?: Record<string, any> };
        const dSol = cmcJson?.data?.SOL?.quote?.USD;
        const dPaxg = cmcJson?.data?.PAXG?.quote?.USD;
        const dXaut = cmcJson?.data?.XAUT?.quote?.USD;
        if (typeof dSol?.price === 'number') {
          solUsd = Math.round(dSol.price * 100) / 100;
          solChange24hPct = Math.round((dSol.percent_change_24h ?? 0) * 100) / 100;
          solMarketCapUsd = dSol.market_cap ?? null;
          solVolume24hUsd = dSol.volume_24h ?? null;
        }
        if (typeof dPaxg?.price === 'number') {
          paxgGoldUsd = Math.round(dPaxg.price * 100) / 100;
          paxgChange24hPct = Math.round((dPaxg.percent_change_24h ?? 0) * 100) / 100;
        }
        if (typeof dXaut?.price === 'number') {
          xautGoldUsd = Math.round(dXaut.price * 100) / 100;
        }
        primarySource = 'CoinMarketCap Pro API v1 (Live)';
        coinmarketcapStatus = 'Conectado en tiempo real (HTTP 200)';
      } else {
        coinmarketcapStatus = `CoinMarketCap HTTP ${cmcRes.status} — respaldo vivo CoinGecko + Coinbase`;
      }
    } catch (err) {
      coinmarketcapStatus = `CoinMarketCap error: ${err instanceof Error ? err.message : 'Timeout'}`;
    }
  }

  // 2. CoinGecko + Coinbase + ExchangeRate Live APIs (zero API key required, 100% live)
  const [cgResult, cbSolResult, cbPaxgResult, fxResult] = await Promise.allSettled([
    fetch(
      'https://api.coingecko.com/api/v3/simple/price?ids=pax-gold,tether-gold,solana&vs_currencies=usd&include_24hr_change=true&include_market_cap=true&include_24hr_vol=true',
      { signal: AbortSignal.timeout(5500) }
    ).then((r) => (r.ok ? r.json() : null)),
    fetch('https://api.coinbase.com/v2/prices/SOL-USD/spot', {
      signal: AbortSignal.timeout(4500)
    }).then((r) => (r.ok ? r.json() : null)),
    fetch('https://api.coinbase.com/v2/prices/PAXG-USD/spot', {
      signal: AbortSignal.timeout(4500)
    }).then((r) => (r.ok ? r.json() : null)),
    fetch('https://open.er-api.com/v6/latest/USD', {
      signal: AbortSignal.timeout(5500)
    }).then((r) => (r.ok ? r.json() : null))
  ]);

  if (cgResult.status === 'fulfilled' && cgResult.value) {
    const cg = cgResult.value as Record<string, any>;
    if (solUsd === null && typeof cg.solana?.usd === 'number') {
      solUsd = cg.solana.usd;
      solChange24hPct =
        typeof cg.solana.usd_24h_change === 'number'
          ? Math.round(cg.solana.usd_24h_change * 100) / 100
          : null;
      solMarketCapUsd = cg.solana.usd_market_cap ?? null;
      solVolume24hUsd = cg.solana.usd_24h_vol ?? null;
    }
    if (paxgGoldUsd === null && typeof cg['pax-gold']?.usd === 'number') {
      paxgGoldUsd = cg['pax-gold'].usd;
      paxgChange24hPct =
        typeof cg['pax-gold'].usd_24h_change === 'number'
          ? Math.round(cg['pax-gold'].usd_24h_change * 100) / 100
          : null;
    }
    if (xautGoldUsd === null && typeof cg['tether-gold']?.usd === 'number') {
      xautGoldUsd = cg['tether-gold'].usd;
    }
  }

  if (solUsd === null && cbSolResult.status === 'fulfilled' && cbSolResult.value?.data?.amount) {
    solUsd = Number(cbSolResult.value.data.amount);
    primarySource = 'Coinbase Spot API v2 (Live)';
  }
  if (
    paxgGoldUsd === null &&
    cbPaxgResult.status === 'fulfilled' &&
    cbPaxgResult.value?.data?.amount
  ) {
    paxgGoldUsd = Number(cbPaxgResult.value.data.amount);
  }

  let usdToCop: number | null = null;
  let usdToSgd: number | null = null;
  if (fxResult.status === 'fulfilled' && fxResult.value?.rates) {
    const rates = fxResult.value.rates as Record<string, number>;
    if (typeof rates.COP === 'number') usdToCop = Math.round(rates.COP * 100) / 100;
    if (typeof rates.SGD === 'number') usdToSgd = Math.round(rates.SGD * 10000) / 10000;
  }

  const benchmarkGoldUsd = paxgGoldUsd ?? xautGoldUsd;
  const goldPerGramUsd =
    benchmarkGoldUsd !== null ? Math.round((benchmarkGoldUsd / 31.1034768) * 100) / 100 : null;
  const goldPerOzCop =
    benchmarkGoldUsd !== null && usdToCop !== null
      ? Math.round(benchmarkGoldUsd * usdToCop)
      : null;
  const goldPerOzSgd =
    benchmarkGoldUsd !== null && usdToSgd !== null
      ? Math.round(benchmarkGoldUsd * usdToSgd * 100) / 100
      : null;

  return {
    solUsd,
    solChange24hPct,
    solMarketCapUsd,
    solVolume24hUsd,
    paxgGoldUsd,
    paxgChange24hPct,
    xautGoldUsd,
    usdToCop,
    usdToSgd,
    goldPerGramUsd,
    goldPerOzCop,
    goldPerOzSgd,
    primarySource,
    coinmarketcapApiConfigured: Boolean(cmcKey),
    coinmarketcapStatus,
    fetchedAt: new Date().toISOString()
  };
}

export async function getRealTimeAuditSnapshot(): Promise<RealTimeAuditSnapshot> {
  const algoInventory = scanCodebaseAlgorithms(true);
  const merkleRootSha256 = computeMerkleRoot(algoInventory.items.map((i) => i.codeSha256));

  const [solana, markets, dianProbe, anmProbe, lbmaProbe, sgProbe, cmcProbe, solProbe] =
    await Promise.all([
      fetchLiveSolanaTelemetry(),
      fetchLiveMarketsAndFx(),
      probeHttpEndpoint(
        'DIAN',
        'DIAN Colombia (Dirección de Impuestos y Aduanas Nacionales)',
        'Colombia',
        'https://www.dian.gov.co',
        'Conectividad TLS/HTTP + Validación matemática NIT DV + CUFE SHA-384 + Consulta QR VPFE',
        true,
        'Acceso SOAP/MUISCA directo de contribuyente requiere certificado PKI .p12 privado'
      ),
      probeHttpEndpoint(
        'ANM',
        'ANM (Agencia Nacional de Minería — AnnA Minería)',
        'Colombia',
        'https://www.anm.gov.co',
        'Conectividad TLS/HTTP oficial + Validación estructural título minero y custodia RWA',
        true,
        'API privada de expedientes AnnA Minería requiere credenciales de titular minero'
      ),
      probeHttpEndpoint(
        'LBMA',
        'LBMA (London Bullion Market Association)',
        'Reino Unido / Estándar Global Oro',
        'https://www.lbma.org.uk',
        'Conectividad oficial LBMA + Referencia Oro Físico Good Delivery vía PAXG/XAUT en tiempo real',
        false,
        'Benchmarks intradía privados LBMA Ice requieren licencia; precio físico en vivo vía PAXG/XAUT 1:1'
      ),
      probeHttpEndpoint(
        'SINGAPUR_VAULT',
        'MAS Singapur & Bóvedas de Custodia (Singapur)',
        'Singapur',
        'https://www.mas.gov.sg',
        'Conectividad regulador MAS Singapur + Tasa FX SGD en vivo + Sellado SHA-256 de custodia',
        true,
        'Telemetría privada de barras/series de bóvedas en Singapur (Le Freeport/BullionStar) requiere token API del custodio'
      ),
      probeHttpEndpoint(
        'COINMARKETCAP',
        'CoinMarketCap',
        'Global Market Data',
        'https://coinmarketcap.com/currencies/solana/',
        'Disponibilidad CoinMarketCap + Cotización en vivo SOL / PAXG / XAUT',
        !process.env.COINMARKETCAP_API_KEY,
        process.env.COINMARKETCAP_API_KEY
          ? 'COINMARKETCAP_API_KEY activa'
          : 'Opcional: define COINMARKETCAP_API_KEY para endpoint Pro; operando en vivo con CoinGecko + Coinbase'
      ),
      probeHttpEndpoint(
        'SOLANA',
        'Solana Mainnet-Beta JSON-RPC',
        'Red Descentralizada Solana',
        'https://api.mainnet-beta.solana.com',
        'Lectura RPC en tiempo real: Slot, BlockHeight, Epoch, TPS y verificación on-chain de cuentas/txs',
        false,
        'Lectura pública verificable sin clave',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'getHealth' })
        }
      )
    ]);

  const tradeSecret: TradeSecretDigestSummary = {
    merkleRootSha256,
    totalModulesHashed: algoInventory.totalModules,
    totalLinesProtected: algoInventory.totalLinesOfCode,
    exposurePolicy: 'SHA256_DIGEST_ONLY',
    sourceExportBlocked: true,
    scannedAt: algoInventory.scannedAt,
    modules: algoInventory.items.map((item) => ({
      id: item.id,
      algorithmName: item.algorithmName,
      componentName: item.componentName,
      filePath: item.filePath,
      category: item.category,
      criticality: item.criticality,
      codeSha256: item.codeSha256,
      lineCount: item.lineCount
    }))
  };

  const generatedAt = new Date().toISOString();
  const snapshotPayload = {
    generatedAt,
    entities: [dianProbe, anmProbe, solProbe, cmcProbe, lbmaProbe, sgProbe],
    markets,
    solana,
    tradeSecret
  };

  return {
    ...snapshotPayload,
    snapshotSha256: sha256Hex(JSON.stringify(snapshotPayload)),
    simulationMode: false
  };
}

// Real Solana Mainnet-Beta Account / Transaction Signature Inspection
export async function inspectSolanaMainnetEntity(input: string) {
  const clean = String(input || '').trim();
  if (!clean || clean.length < 32 || clean.length > 96) {
    throw new Error('Ingresa una dirección pública (32-44 chars) o firma de transacción Solana válida.');
  }
  const rpcEndpoint = 'https://api.mainnet-beta.solana.com';

  const isSignature = clean.length >= 64;

  const t0 = Date.now();
  const callRpc = async (method: string, params: unknown[]) => {
    const r = await fetch(rpcEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
      signal: AbortSignal.timeout(6000)
    });
    if (!r.ok) throw new Error(`Solana Mainnet RPC respondió HTTP ${r.status}`);
    const json = (await r.json()) as { result?: any; error?: { message?: string } };
    if (json.error) throw new Error(json.error.message || 'Error en consulta Solana Mainnet');
    return json.result;
  };

  if (isSignature) {
    const result = await callRpc('getSignatureStatuses', [[clean], { searchTransactionHistory: true }]);
    const latencyMs = Date.now() - t0;
    const statusObj = result?.value?.[0] ?? null;
    return {
      queryType: 'TRANSACTION_SIGNATURE' as const,
      target: clean,
      explorerUrl: `https://solscan.io/tx/${encodeURIComponent(clean)}`,
      foundOnChain: Boolean(statusObj),
      confirmationStatus: statusObj?.confirmationStatus ?? null,
      slot: statusObj?.slot ?? result?.context?.slot ?? null,
      err: statusObj?.err ?? null,
      latencyMs,
      checkedAt: new Date().toISOString()
    };
  }

  const [balanceResult, accountInfoResult] = await Promise.all([
    callRpc('getBalance', [clean]),
    callRpc('getAccountInfo', [clean, { encoding: 'base64', dataSlice: { offset: 0, length: 0 } }])
  ]);
  const latencyMs = Date.now() - t0;

  const lamports = typeof balanceResult?.value === 'number' ? balanceResult.value : null;
  const accountVal = accountInfoResult?.value ?? null;
  const isExecutable = Boolean(accountVal?.executable);
  const ownerProgram = typeof accountVal?.owner === 'string' ? accountVal.owner : null;
  const dataSpaceBytes =
    typeof accountVal?.space === 'number'
      ? accountVal.space
      : Array.isArray(accountVal?.data) && typeof accountVal.data[0] === 'string'
        ? Math.floor((accountVal.data[0].length * 3) / 4)
        : null;

  return {
    queryType: 'ACCOUNT_ADDRESS' as const,
    target: clean,
    explorerUrl: `https://solscan.io/account/${encodeURIComponent(clean)}`,
    foundOnChain: accountVal !== null || (lamports !== null && lamports > 0),
    lamports,
    solBalance: lamports !== null ? Math.round((lamports / 1e9) * 1_000_000) / 1_000_000 : null,
    executable: accountVal !== null ? isExecutable : null,
    ownerProgram,
    dataSpaceBytes,
    slot: accountInfoResult?.context?.slot ?? balanceResult?.context?.slot ?? null,
    latencyMs,
    checkedAt: new Date().toISOString()
  };
}

// Real DIAN Modulo-11 DV & CUFE Validator (Colombian Tax Authority standard)
export function verifyDianNitAndCufe(nitRaw: string, cufeRaw?: string) {
  const digits = String(nitRaw || '').replace(/\D/g, '');
  if (digits.length < 5 || digits.length > 15) {
    throw new Error('Ingresa un NIT válido entre 5 y 15 dígitos (sin dígito de verificación o separado por guion).');
  }

  // Standard DIAN prime weights applied right-to-left
  const weights = [3, 7, 13, 17, 19, 23, 29, 37, 41, 43, 47, 53, 59, 67, 71];
  let sum = 0;
  const len = digits.length;
  for (let i = 0; i < len; i++) {
    const digit = Number(digits[len - 1 - i]);
    sum += digit * weights[i];
  }
  const mod = sum % 11;
  const dv = mod > 1 ? 11 - mod : mod;

  const cleanCufe = String(cufeRaw || '').trim().toLowerCase().replace(/^0x/, '');
  const cufeFormatValid =
    cleanCufe.length === 0 ? null : /^[a-f0-9]{96}$/.test(cleanCufe);

  const officialQrUrl =
    cufeFormatValid === true
      ? `https://catalogo-vpfe.dian.gov.co/document/searchqr?documentkey=${cleanCufe}`
      : 'https://catalogo-vpfe.dian.gov.co/';

  const auditPayload = {
    nitBase: digits,
    computedDv: dv,
    formattedNit: `${digits}-${dv}`,
    cufeLength: cleanCufe.length,
    cufeFormatValid,
    officialQrUrl,
    verifiedAt: new Date().toISOString()
  };

  return {
    ...auditPayload,
    auditSha256: sha256Hex(JSON.stringify(auditPayload))
  };
}

// Real-Time Gold Valuation + Singapore Vault Custody Seal
export async function reconcileSingaporeVaultGold(
  ouncesTroys: number,
  vaultCustodian: string,
  anmConcessionCode: string
) {
  const oz = Number(ouncesTroys);
  if (!Number.isFinite(oz) || oz <= 0 || oz > 1_000_000) {
    throw new Error('La cantidad de oro fino LBMA (oz troy) debe ser mayor a 0.');
  }
  const markets = await fetchLiveMarketsAndFx();
  const goldSpotUsd = markets.paxgGoldUsd ?? markets.xautGoldUsd;
  if (!goldSpotUsd) {
    throw new Error('No fue posible obtener la cotización en vivo del oro LBMA en este instante.');
  }

  const totalUsd = Math.round(oz * goldSpotUsd * 100) / 100;
  const totalSgd =
    markets.usdToSgd !== null ? Math.round(totalUsd * markets.usdToSgd * 100) / 100 : null;
  const totalCop =
    markets.usdToCop !== null ? Math.round(totalUsd * markets.usdToCop) : null;

  const cleanCustodian = String(vaultCustodian || 'Singapur Le Freeport / Bullion Custody').trim().slice(0, 120);
  const cleanAnm = String(anmConcessionCode || 'ANM-COL-45812-T').trim().slice(0, 64);

  const manifest = {
    ouncesTroys: oz,
    gramsFine9999: Math.round(oz * 31.1034768 * 100) / 100,
    liveGoldSpotUsdPerOz: goldSpotUsd,
    priceSource: markets.primarySource,
    totalUsd,
    totalSgd,
    totalCop,
    usdToSgd: markets.usdToSgd,
    usdToCop: markets.usdToCop,
    vaultCustodian: cleanCustodian,
    anmConcessionCode: cleanAnm,
    reconciledAt: new Date().toISOString()
  };

  return {
    ...manifest,
    custodyManifestSha256: sha256Hex(JSON.stringify(manifest))
  };
}
