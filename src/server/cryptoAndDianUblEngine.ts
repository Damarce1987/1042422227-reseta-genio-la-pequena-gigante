import crypto from 'node:crypto';

// ============================================================================
// REAL CRYPTOGRAPHY & STANDARDS WORKBENCH
// - Ed25519 (Curve25519 twisted Edwards, RFC 8032) via Node.js node:crypto
// - DIAN XML UBL 2.1 structural & CUFE (SHA-384) safe inspector (XXE-blocked)
// - Solidity (.sol / EVM / secp256k1) vs. Solana (.rs / SVM / Ed25519) analyzer
// - Extrimian ZKP wiki concepts (Completeness, Soundness, Zero-Knowledge)
// ============================================================================

export const ED25519_CURVE_SPECS = {
  canonicalName: 'Ed25519',
  commonTypoNote: 'La curva estándar es Ed25519 (no "Ed255519"). Deriva de Curve25519 en forma de Edwards torcida.',
  rfcStandard: 'RFC 8032 (EdDSA sobre Edwards25519)',
  equation: '-x² + y² = 1 + d·x²·y² (mod p), donde p = 2²⁵⁵ - 19',
  primeP: '2^255 - 19',
  cofactor: 8,
  publicKeyBytes: 32,
  privateSeedBytes: 32,
  signatureBytes: 64,
  hashFunction: 'SHA-512 (determinista, elimina fallos por reutilización de nonce)',
  securityLevelBits: 128,
  keyExchangeCompanion: 'X25519 (RFC 7748 — solo para intercambio de claves, no firmas)',
  solanaUsage: 'Firma nativa de transacciones y direcciones (Base58) en Solana Mainnet-Beta.',
  solidityUsage: 'NO es nativa en EVM/.sol (Solidity usa secp256k1 ECDSA con ecrecover).',
  dianUsage: 'NO se usa en XML UBL 2.1 de la DIAN (la DIAN exige XMLDSig XAdES-EPES con RSA-SHA256/SHA-384 y certificado X.509 de entidad acreditada ONAC).'
};

export const REPO_ED25519_AUDIT = [
  {
    file: 'src/server/luminaxMirrorEngine.ts',
    line: 87,
    status: 'REAL_ED25519',
    note: 'Usa crypto.generateKeyPairSync("ed25519") y crypto.verify() reales en memoria volátil.'
  },
  {
    file: 'src/server/gaiaOraculoEngine.ts',
    line: 101,
    status: 'REAL_ED25519',
    note: 'Usa crypto.generateKeyPairSync("ed25519") y firma Ed25519 real sobre atestaciones en RAM.'
  },
  {
    file: 'src/server/timescalePersistence.ts',
    line: 223,
    status: 'ETIQUETA_NO_ED25519',
    note: 'Formatea un SHA-256 truncado con el prefijo literal "ed25519:..."; no es una firma asimétrica Ed25519 real.'
  },
  {
    file: 'src/components/LuminaOfSolBlockchainNetwork.tsx',
    line: 1,
    status: 'SOLO_INSPECCION_RPC',
    note: 'Consulta Solana Mainnet-Beta por JSON-RPC; no contiene claves ni contratos desplegados.'
  }
];

export const ZKP_EXTRIMIAN_GUIDE = {
  sourceUrl: 'https://extrimian.io/es/wikis/zero-knowledge-proof-zkp/',
  definition:
    'Un protocolo criptográfico donde un probador (prover) demuestra a un verificador (verifier) que una afirmación es verdadera sin revelar información adicional más allá de su validez.',
  properties: [
    {
      name: 'Completitud (Completeness)',
      desc: 'Si la afirmación es verdadera, un verificador honesto queda convencido por un probador honesto.'
    },
    {
      name: 'Solidez (Soundness)',
      desc: 'Si la afirmación es falsa, un probador deshonesto no puede engañar al verificador salvo con probabilidad despreciable.'
    },
    {
      name: 'Conocimiento Cero (Zero-Knowledge)',
      desc: 'El verificador no aprende ningún dato secreto ni atributo adicional más allá de que la afirmación se cumple.'
    }
  ],
  ssiBridge:
    'En Identidad Digital Autosoberana (SSI), ZKP permite demostrar atributos (por ejemplo, mayoría de edad o NIT válido) sin divulgar el documento completo. En una blockchain pública, ZKP no oculta por sí solo metadatos de red (direcciones, tiempos, RPC).'
};

export const COMPARISON_MATRIX = [
  {
    domain: 'Solana (Contratos Rust / Anchor *.rs)',
    signatureAlgo: 'Ed25519 (EdDSA / Curve25519)',
    hashAlgo: 'SHA-256 (programas/PDAs) · SHA-512 (dentro de Ed25519)',
    identityFormat: 'Clave pública de 32 bytes codificada en Base58',
    zkNote: 'No es nativo por defecto; requiere verificadores dedicados o syscalls específicas y circuitos externos.'
  },
  {
    domain: 'Solidity (Contratos EVM *.sol)',
    signatureAlgo: 'ECDSA sobre secp256k1 (ecrecover)',
    hashAlgo: 'Keccak-256',
    identityFormat: 'Últimos 20 bytes de Keccak-256(pubkey) en formato 0x...',
    zkNote: 'Verificadores Groth16/Plonk se despliegan en .sol usando precompilados BN254 (ecAdd, ecMul, ecPairing).'
  },
  {
    domain: 'DIAN Colombia (XML UBL 2.1)',
    signatureAlgo: 'XMLDSig / XAdES-EPES (RSA-SHA256 o RSA-SHA384)',
    hashAlgo: 'SHA-384 para CUFE / CUDE · SHA-256 para digest XMLDSig',
    identityFormat: 'Certificado X.509 emitido por entidad acreditada ONAC',
    zkNote: 'La factura fiscal es verificada directamente por la DIAN (no acepta ZKP ni firmas Ed25519 como sustituto fiscal).'
  }
];

export function getCryptoLabOverview() {
  return {
    ed25519: ED25519_CURVE_SPECS,
    repoEd25519Audit: REPO_ED25519_AUDIT,
    zkpGuide: ZKP_EXTRIMIAN_GUIDE,
    comparisonMatrix: COMPARISON_MATRIX
  };
}

// Standard Bitcoin/Solana Base58 alphabet (no external dependency)
const BASE58_ALPHABET = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';

function encodeBase58(buf: Buffer): string {
  if (buf.length === 0) return '';
  let num = BigInt('0x' + buf.toString('hex'));
  let out = '';
  while (num > 0n) {
    const rem = Number(num % 58n);
    num /= 58n;
    out = BASE58_ALPHABET[rem] + out;
  }
  for (let i = 0; i < buf.length && buf[i] === 0; i++) {
    out = '1' + out;
  }
  return out;
}

function decodeBase58(str: string): Buffer | null {
  const clean = str.trim();
  if (!clean || !/^[1-9A-HJ-NP-Za-km-z]+$/.test(clean)) return null;
  let num = 0n;
  for (const ch of clean) {
    const idx = BASE58_ALPHABET.indexOf(ch);
    if (idx < 0) return null;
    num = num * 58n + BigInt(idx);
  }
  let hex = num === 0n ? '' : num.toString(16);
  if (hex.length % 2 === 1) hex = '0' + hex;
  let leadingZeros = 0;
  for (let i = 0; i < clean.length && clean[i] === '1'; i++) {
    leadingZeros++;
  }
  const zeroBytes = Buffer.alloc(leadingZeros, 0);
  const body = hex ? Buffer.from(hex, 'hex') : Buffer.alloc(0);
  return Buffer.concat([zeroBytes, body]);
}

// Ephemeral in-memory Ed25519 signing + verification + tamper test
export function signAndVerifyEd25519Demo(messageRaw: string) {
  const message = String(messageRaw ?? '');
  if (!message || message.length > 8192) {
    throw new Error('Ingresa un mensaje de texto entre 1 y 8.192 caracteres.');
  }

  const { publicKey, privateKey } = crypto.generateKeyPairSync('ed25519');
  const msgBuf = Buffer.from(message, 'utf8');
  const signature = crypto.sign(null, msgBuf, privateKey);

  // Extract raw 32-byte Ed25519 public key from SPKI DER (last 32 bytes for standard RFC 8410 Ed25519 SPKI)
  const spkiDer = publicKey.export({ type: 'spki', format: 'der' });
  const rawPubKeyBuf = spkiDer.subarray(spkiDer.length - 32);
  const rawPubKeyHex = rawPubKeyBuf.toString('hex');
  const publicKeyBase58 = encodeBase58(rawPubKeyBuf);
  const publicKeyPem = publicKey.export({ type: 'spki', format: 'pem' }).toString();

  // Verify original message (must be true)
  const verifiedOriginal = crypto.verify(null, msgBuf, publicKey, signature);

  // Verify tampered message (flip 1 byte) (must be false)
  const tamperedBuf = Buffer.from(msgBuf);
  tamperedBuf[0] = tamperedBuf[0] ^ 0x01;
  const verifiedTampered = crypto.verify(null, tamperedBuf, publicKey, signature);

  // Private key intentionally discarded after return (never stored, logged, or exported)
  return {
    algorithm: 'Ed25519 (RFC 8032)',
    message,
    messageSha256: crypto.createHash('sha256').update(msgBuf).digest('hex'),
    publicKeyRawHex: rawPubKeyHex,
    publicKeyBase58,
    publicKeyBytes: 32,
    publicKeyPem,
    signatureHex: signature.toString('hex'),
    signatureBase64: signature.toString('base64'),
    signatureBytes: signature.length,
    verifiedOriginal,
    verifiedTampered,
    privateKeyStored: false,
    verifiedAt: new Date().toISOString()
  };
}

// Wrap a raw 32-byte Ed25519 public key (hex) in RFC 8410 SPKI DER prefix
const ED25519_SPKI_PREFIX = Buffer.from('302a300506032b6570032100', 'hex');

function parseEd25519PublicKey(input: string): crypto.KeyObject {
  const clean = String(input || '').trim();
  if (!clean) throw new Error('Ingresa una clave pública Ed25519 en Base58 (Solana), hexadecimal (64 chars) o PEM.');
  if (clean.includes('BEGIN PUBLIC KEY')) {
    const key = crypto.createPublicKey(clean);
    if (key.asymmetricKeyType !== 'ed25519') {
      throw new Error(`La clave PEM proporcionada es de tipo "${key.asymmetricKeyType}", no Ed25519.`);
    }
    return key;
  }
  const hex = clean.replace(/^0x/i, '').replace(/\s+/g, '');
  if (/^[a-fA-F0-9]{64}$/.test(hex)) {
    const spkiDer = Buffer.concat([ED25519_SPKI_PREFIX, Buffer.from(hex, 'hex')]);
    return crypto.createPublicKey({ key: spkiDer, format: 'der', type: 'spki' });
  }
  const b58 = decodeBase58(clean);
  if (b58 && b58.length === 32) {
    const spkiDer = Buffer.concat([ED25519_SPKI_PREFIX, b58]);
    return crypto.createPublicKey({ key: spkiDer, format: 'der', type: 'spki' });
  }
  throw new Error('La clave pública Ed25519 debe ser Base58 de Solana (32 bytes), hexadecimal (64 chars) o PEM.');
}

function parseEd25519Signature(input: string): Buffer {
  const clean = String(input || '').trim().replace(/^0x/i, '').replace(/\s+/g, '');
  if (/^[a-fA-F0-9]{128}$/.test(clean)) {
    return Buffer.from(clean, 'hex');
  }
  // Try base64 (64 bytes -> 86-88 base64 chars)
  const b64Buf = Buffer.from(String(input || '').trim(), 'base64');
  if (b64Buf.length === 64) {
    return b64Buf;
  }
  throw new Error('La firma Ed25519 debe tener exactamente 64 bytes (128 hex chars o Base64 válido).');
}

export function verifyExternalEd25519(message: string, publicKeyInput: string, signatureInput: string) {
  const msg = String(message ?? '');
  if (!msg || msg.length > 65536) {
    throw new Error('El mensaje a verificar debe tener entre 1 y 65.536 caracteres.');
  }
  const pubKey = parseEd25519PublicKey(publicKeyInput);
  const sigBuf = parseEd25519Signature(signatureInput);
  const valid = crypto.verify(null, Buffer.from(msg, 'utf8'), pubKey, sigBuf);

  return {
    algorithm: 'Ed25519 (RFC 8032)',
    valid,
    signatureBytes: sigBuf.length,
    messageSha256: crypto.createHash('sha256').update(msg, 'utf8').digest('hex'),
    verifiedAt: new Date().toISOString()
  };
}

// ============================================================================
// SAFE DIAN XML UBL 2.1 STRUCTURAL & CUFE (SHA-384) INSPECTOR
// No eval, no DTD/entity expansion, strict XXE guard, capped payload size.
// ============================================================================

function extractTagValue(xml: string, localTag: string): string | null {
  // Match optional namespace prefix (e.g. cbc:ID or ID), bounded without nested quantifiers
  const safeTag = localTag.replace(/[^a-zA-Z0-9_-]/g, '');
  const re = new RegExp(`<(?:[a-zA-Z0-9_-]+:)?${safeTag}(?:\\s[^>]*)?>([^<]{0,2048})</(?:[a-zA-Z0-9_-]+:)?${safeTag}>`);
  const match = re.exec(xml);
  return match ? match[1].trim() : null;
}

function extractSection(xml: string, sectionTag: string): string {
  const safeTag = sectionTag.replace(/[^a-zA-Z0-9_-]/g, '');
  const re = new RegExp(`<(?:[a-zA-Z0-9_-]+:)?${safeTag}(?:\\s[^>]*)?>([\\s\\S]{0,12000})</(?:[a-zA-Z0-9_-]+:)?${safeTag}>`);
  const match = re.exec(xml);
  return match ? match[1] : '';
}

function extractAttr(xml: string, localTag: string, attrName: string): string | null {
  const safeTag = localTag.replace(/[^a-zA-Z0-9_-]/g, '');
  const safeAttr = attrName.replace(/[^a-zA-Z0-9_-]/g, '');
  const re = new RegExp(`<(?:[a-zA-Z0-9_-]+:)?${safeTag}\\s[^>]*\\b${safeAttr}\\s*=\\s*"([^"]{0,256})"`);
  const match = re.exec(xml);
  return match ? match[1].trim() : null;
}

function computeDianMod11Dv(nitRaw: string): number | null {
  const digits = nitRaw.replace(/\D/g, '');
  if (digits.length < 5 || digits.length > 15) return null;
  const weights = [3, 7, 13, 17, 19, 23, 29, 37, 41, 43, 47, 53, 59, 67, 71];
  let sum = 0;
  for (let i = 0; i < digits.length; i++) {
    sum += Number(digits[digits.length - 1 - i]) * weights[i];
  }
  const mod = sum % 11;
  return mod > 1 ? 11 - mod : mod;
}

export interface DianUblValidationInput {
  xmlContent: string;
  technicalKey?: string;
  environmentType?: '1' | '2';
}

export function validateDianUblXml(input: DianUblValidationInput) {
  const rawXml = String(input?.xmlContent ?? '').trim();
  if (!rawXml) {
    throw new Error('Pega un documento XML UBL 2.1 (Invoice, CreditNote, DebitNote o AttachedDocument).');
  }
  if (rawXml.length > 260_000) {
    throw new Error('El documento XML excede el límite seguro de análisis (260 KB).');
  }

  // Block XXE / DTD / entity expansion payloads before parsing
  if (/<!DOCTYPE|<!ENTITY|\bSYSTEM\b\s+["']|\bPUBLIC\b\s+["']/i.test(rawXml)) {
    throw new Error('XML rechazado por seguridad: contiene declaraciones DTD/ENTITY externas no permitidas.');
  }

  const rootMatch = /<(?:[a-zA-Z0-9_-]+:)?(Invoice|CreditNote|DebitNote|AttachedDocument)\b/.exec(rawXml);
  const rootElement = rootMatch ? rootMatch[1] : null;

  // Strip ext:UBLExtensions only when reading top-level invoice metadata so signature/extension IDs do not shadow document ID
  const docBodyXml = rawXml.replace(/<(?:[a-zA-Z0-9_-]+:)?UBLExtensions\b[\s\S]*?<\/(?:[a-zA-Z0-9_-]+:)?UBLExtensions>/gi, '');

  const ublVersion = extractTagValue(docBodyXml, 'UBLVersionID');
  const customizationId = extractTagValue(docBodyXml, 'CustomizationID');
  const profileId = extractTagValue(docBodyXml, 'ProfileID');
  const profileExecutionId = extractTagValue(docBodyXml, 'ProfileExecutionID');
  const invoiceId = extractTagValue(docBodyXml, 'ID');
  const cufeUuid = extractTagValue(docBodyXml, 'UUID');
  const issueDate = extractTagValue(docBodyXml, 'IssueDate');
  const issueTime = extractTagValue(docBodyXml, 'IssueTime');
  const invoiceTypeCode = extractTagValue(docBodyXml, 'InvoiceTypeCode');
  const currency = extractTagValue(docBodyXml, 'DocumentCurrencyCode');

  const supplierSection = extractSection(rawXml, 'AccountingSupplierParty');
  const customerSection = extractSection(rawXml, 'AccountingCustomerParty');
  const supplierNit = extractTagValue(supplierSection, 'CompanyID') ?? extractTagValue(supplierSection, 'ID');
  const supplierSchemeId = extractAttr(supplierSection, 'CompanyID', 'schemeID');
  const supplierComputedDv = supplierNit ? computeDianMod11Dv(supplierNit) : null;
  const customerId = extractTagValue(customerSection, 'CompanyID') ?? extractTagValue(customerSection, 'ID');

  const legalTotalSection = extractSection(rawXml, 'LegalMonetaryTotal');
  const lineExtensionAmount = extractTagValue(legalTotalSection, 'LineExtensionAmount');
  const taxInclusiveAmount = extractTagValue(legalTotalSection, 'TaxInclusiveAmount');
  const payableAmount = extractTagValue(legalTotalSection, 'PayableAmount');
  const taxTotalSection = extractSection(rawXml, 'TaxTotal');
  const taxAmount = extractTagValue(taxTotalSection, 'TaxAmount');

  // XMLDSig / XAdES-EPES inspection
  const hasDsSignature = /<(?:[a-zA-Z0-9_-]+:)?Signature\b/.test(rawXml);
  const hasSignatureValue = /<(?:[a-zA-Z0-9_-]+:)?SignatureValue\b/.test(rawXml);
  const hasX509Certificate = /<(?:[a-zA-Z0-9_-]+:)?X509Certificate\b/.test(rawXml);
  const hasXadesQualifying = /<(?:[a-zA-Z0-9_-]+:)?QualifyingProperties\b/.test(rawXml);
  const signatureMethodAlgo = extractAttr(rawXml, 'SignatureMethod', 'Algorithm');
  const digestMethodAlgo = extractAttr(rawXml, 'DigestMethod', 'Algorithm');

  const isCufe96Hex = cufeUuid ? /^[a-fA-F0-9]{96}$/.test(cufeUuid.trim()) : false;
  const xmlSha256 = crypto.createHash('sha256').update(rawXml, 'utf8').digest('hex');
  const xmlSha384 = crypto.createHash('sha384').update(rawXml, 'utf8').digest('hex');

  // Optional CUFE SHA-384 recalculation when key fields + ClTec are present
  let cufeRecalculation: {
    attempted: boolean;
    computedSha384: string | null;
    matchesXmlUuid: boolean | null;
    formulaNote: string;
  } = {
    attempted: false,
    computedSha384: null,
    matchesXmlUuid: null,
    formulaNote:
      'Para recalcular el CUFE exacto (Anexo Técnico DIAN 1.9, SHA-384) ingresa la Clave Técnica (ClTec) del rango de numeración y verifica que los 3 impuestos (01 IVA, 04 INC, 03 ICA) estén presentes.'
  };

  const clTec = String(input?.technicalKey ?? '').trim();
  const envType = input?.environmentType === '1' || input?.environmentType === '2' ? input.environmentType : (profileExecutionId === '1' || profileExecutionId === '2' ? profileExecutionId : '2');
  if (clTec && invoiceId && issueDate && issueTime && lineExtensionAmount && payableAmount && supplierNit && customerId) {
    // Simplified standard CUFE concatenation with IVA (01), INC (04=0.00), ICA (03=0.00) when single TaxTotal provided
    const valIva = taxAmount ?? '0.00';
    const canonicalString = `${invoiceId}${issueDate}${issueTime}${lineExtensionAmount}01${valIva}040.00030.00${taxInclusiveAmount ?? payableAmount}${supplierNit}${customerId}${clTec}${envType}`;
    const computed = crypto.createHash('sha384').update(canonicalString, 'utf8').digest('hex');
    cufeRecalculation = {
      attempted: true,
      computedSha384: computed,
      matchesXmlUuid: cufeUuid ? computed.toLowerCase() === cufeUuid.trim().toLowerCase() : null,
      formulaNote:
        'Concatenación estándar: NumFac+FecFac+HorFac+ValFac+01+ValImp1+04+0.00+03+0.00+ValTot+NitOFE+NumAdq+ClTec+TipoAmb → SHA-384. (Facturas con múltiples impuestos requieren sumar cada código 01/04/03 por separado).'
    };
  }

  const checks = [
    { id: 'ROOT', label: 'Elemento raíz UBL válido', ok: Boolean(rootElement), value: rootElement ?? 'No detectado' },
    { id: 'VER', label: 'Versión UBL 2.1', ok: ublVersion === 'UBL 2.1', value: ublVersion ?? 'Faltante' },
    { id: 'ID', label: 'Consecutivo / NumFac (cbc:ID)', ok: Boolean(invoiceId), value: invoiceId ?? 'Faltante' },
    { id: 'UUID', label: 'CUFE / CUDE formato SHA-384 (96 hex)', ok: isCufe96Hex, value: cufeUuid ? `${cufeUuid.slice(0, 20)}... (${cufeUuid.length} chars)` : 'Faltante' },
    {
      id: 'NIT',
      label: 'NIT Emisor & Dígito Mod-11',
      ok: Boolean(supplierNit) && (supplierSchemeId === null || String(supplierComputedDv) === supplierSchemeId),
      value: supplierNit ? `${supplierNit}${supplierComputedDv !== null ? ` (DV calc: ${supplierComputedDv}${supplierSchemeId !== null ? `, XML: ${supplierSchemeId}` : ''})` : ''}` : 'Faltante'
    },
    { id: 'TOTAL', label: 'Importe pagable (PayableAmount)', ok: Boolean(payableAmount), value: payableAmount ? `${payableAmount} ${currency ?? ''}`.trim() : 'Faltante' },
    { id: 'DSIG', label: 'Bloque firma digital XMLDSig (ds:Signature)', ok: hasDsSignature && hasSignatureValue, value: hasDsSignature ? 'Presente (requiere validación X.509/ONAC externa)' : 'Ausente' },
    { id: 'XADES', label: 'Perfil XAdES-EPES + Certificado X.509', ok: hasX509Certificate && hasXadesQualifying, value: hasX509Certificate ? 'X.509 presente' : 'Faltante' }
  ];

  const warnings: string[] = [];
  if (hasDsSignature && signatureMethodAlgo && !/rsa-sha(256|384|512)/i.test(signatureMethodAlgo)) {
    warnings.push(`SignatureMethod detectado (${signatureMethodAlgo}) no coincide con RSA-SHA256/384 típico de DIAN.`);
  }
  warnings.push(
    'Alcance de esta validación: estructural, Mod-11, hashes SHA-256/SHA-384 y presencia XMLDSig/XAdES. La validez jurídica definitiva ante la DIAN requiere verificar la cadena X.509/OCSP/CRL de entidad acreditada ONAC y consultar el servicio Web DIAN.'
  );

  return {
    rootElement,
    ublVersion,
    customizationId,
    profileId,
    profileExecutionId,
    invoiceId,
    invoiceTypeCode,
    issueDate,
    issueTime,
    currency,
    supplierNit,
    supplierComputedDv,
    customerId,
    lineExtensionAmount,
    taxAmount,
    payableAmount,
    cufeUuid,
    isCufe96Hex,
    xmlSha256,
    xmlSha384,
    signatureInfo: {
      hasDsSignature,
      hasSignatureValue,
      hasX509Certificate,
      hasXadesQualifying,
      signatureMethodAlgo,
      digestMethodAlgo,
      usesEd25519: false,
      note: 'DIAN Colombia usa XAdES-EPES (RSA-SHA256/SHA-384 + X.509 ONAC), no Ed25519.'
    },
    cufeRecalculation,
    checks,
    passedChecks: checks.filter(c => c.ok).length,
    totalChecks: checks.length,
    warnings,
    checkedAt: new Date().toISOString()
  };
}

// ============================================================================
// SAFE CONTRACT SNIPPET CLASSIFIER (.sol Solidity vs .rs Solana/Anchor)
// Strictly read-only text analysis — never compiles or executes user code.
// ============================================================================

export function inspectContractSnippet(sourceRaw: string) {
  const source = String(sourceRaw ?? '').trim();
  if (!source) {
    throw new Error('Pega un fragmento de contrato Solidity (.sol) o Solana Rust/Anchor (.rs).');
  }
  if (source.length > 100_000) {
    throw new Error('El fragmento excede el límite de análisis (100 KB).');
  }

  const isSolidity = /\bpragma\s+solidity\b|\bcontract\s+\w+\s*(?:is\s+[\w,\s]+)?\{|\baddress\s+(?:public|private|external|internal)\b|\bmsg\.sender\b|\bmapping\s*\(/i.test(source);
  const isSolanaRust = /\buse\s+anchor_lang::|\bsolana_program::|#\[program\]|\bPubkey\b|\bAccountInfo\b|\bSigner<|declare_id!\s*\(/i.test(source);

  let detectedEcosystem: 'SOLIDITY_EVM' | 'SOLANA_SVM' | 'AMBIGUOUS' | 'UNKNOWN' = 'UNKNOWN';
  if (isSolidity && isSolanaRust) detectedEcosystem = 'AMBIGUOUS';
  else if (isSolidity) detectedEcosystem = 'SOLIDITY_EVM';
  else if (isSolanaRust) detectedEcosystem = 'SOLANA_SVM';

  const cryptoSignals: string[] = [];
  if (/\becrecover\b/i.test(source)) cryptoSignals.push('ecrecover (secp256k1 ECDSA — EVM)');
  if (/\bkeccak256\b/i.test(source)) cryptoSignals.push('keccak256 (EVM)');
  if (/\bECDSA\b/.test(source)) cryptoSignals.push('Librería ECDSA (verificar protección contra maleabilidad)');
  if (/\bed25519_program\b|\bed25519\b/i.test(source)) cryptoSignals.push('Ed25519 (Curva Edwards25519 / Solana)');
  if (/\bsecp256k1\b/i.test(source)) cryptoSignals.push('secp256k1 (ECDSA)');
  if (/\bSigner\s*</.test(source)) cryptoSignals.push('Anchor Signer<' + '...> (valida firma Ed25519 de la transacción)');
  if (/\bsha256\b|\bhashv\b/i.test(source)) cryptoSignals.push('SHA-256');
  if (/\bPairing\b|\bgroth16\b|\bverifyProof\b|\bBN254\b/i.test(source)) cryptoSignals.push('Verificador ZK (Groth16 / BN254)');

  const hygieneFindings: Array<{ severity: 'ALTA' | 'MEDIA' | 'INFO'; message: string }> = [];
  if (detectedEcosystem === 'SOLIDITY_EVM') {
    if (/\btx\.origin\b/.test(source)) {
      hygieneFindings.push({ severity: 'ALTA', message: 'Uso de tx.origin detectado: evita usarlo para autorización; emplea msg.sender.' });
    }
    if (/\bdelegatecall\b/.test(source)) {
      hygieneFindings.push({ severity: 'MEDIA', message: 'Uso de delegatecall detectado: verifica dirección destino inmutable y layout de storage.' });
    }
    if (/\becrecover\b/.test(source) && !/!=\s*address\s*\(\s*0\s*\)|require\s*\([^)]*ecrecover/i.test(source)) {
      hygieneFindings.push({ severity: 'MEDIA', message: 'ecrecover devuelve address(0) si la firma es inválida: valida explícitamente signer != address(0) y protege contra replay (nonce + chainId/EIP-712).' });
    }
    hygieneFindings.push({
      severity: 'INFO',
      message: 'Un archivo .sol corre en EVM (Ethereum/Polygon/etc.) y usa secp256k1, NO Ed25519 de Solana.'
    });
  } else if (detectedEcosystem === 'SOLANA_SVM') {
    if (/AccountInfo\b/.test(source) && !/Signer\s*</.test(source) && !/is_signer/.test(source)) {
      hygieneFindings.push({ severity: 'MEDIA', message: 'Se detectan cuentas AccountInfo sin validación visible de firma (Signer<> o is_signer).' });
    }
    if (/\bunwrap\s*\(\s*\)/.test(source)) {
      hygieneFindings.push({ severity: 'MEDIA', message: 'Uso de .unwrap() detectado: prefiere propagar errores con ? o require! para evitar pánicos.' });
    }
    hygieneFindings.push({
      severity: 'INFO',
      message: 'Los programas en Solana se escriben en Rust/Anchor (*.rs) y validan firmas Ed25519 nativamente.'
    });
  }

  return {
    detectedEcosystem,
    expectedCurve:
      detectedEcosystem === 'SOLIDITY_EVM'
        ? 'secp256k1 (ECDSA)'
        : detectedEcosystem === 'SOLANA_SVM'
          ? 'Ed25519 (EdDSA sobre Curve25519)'
          : 'No determinado',
    lineCount: source.split(/\r?\n/).length,
    sourceSha256: crypto.createHash('sha256').update(source, 'utf8').digest('hex'),
    cryptoSignals,
    hygieneFindings,
    staticAnalysisOnly: true,
    note: 'Inspección estática de solo lectura: no compila, no despliega ni sustituye una auditoría formal.'
  };
}
