/**
 * Shared Native WebAssembly Payload Sanitizer
 * Runs identically in browser (Vite/React) and server (Node.js/Express).
 * Compiles a real Wasm binary module in memory to execute linear-memory byte
 * scrubbing (control chars, NULL bytes, DEL, and optional raw HTML angle brackets),
 * paired with structured XSS / URI / prototype-pollution pattern neutralization.
 */

export interface WasmSanitizeOptions {
  stripAngleBrackets?: boolean;
  maxBytes?: number;
}

export interface WasmSanitizeResult {
  sanitized: string;
  originalBytes: number;
  sanitizedBytes: number;
  bytesRemoved: number;
  rulesTriggered: string[];
  engine: 'WEBASSEMBLY_NATIVE' | 'BYTE_FALLBACK';
  latencyUs: number;
}

export interface DeepSanitizeReport<T = unknown> {
  value: T;
  totalStringsScanned: number;
  totalBytesInspected: number;
  totalBytesRemoved: number;
  blockedKeysCount: number;
  rulesTriggered: string[];
  engine: 'WEBASSEMBLY_NATIVE' | 'BYTE_FALLBACK';
  latencyUs: number;
}

const FORBIDDEN_OBJECT_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const MAX_LINEAR_MEMORY_BYTES = 65536; // 1 Wasm page (64 KiB)

// Encode unsigned LEB128 integer
function uleb128(value: number): number[] {
  const bytes: number[] = [];
  let v = value >>> 0;
  do {
    let b = v & 0x7f;
    v >>>= 7;
    if (v !== 0) b |= 0x80;
    bytes.push(b);
  } while (v !== 0);
  return bytes;
}

function section(id: number, payload: number[]): number[] {
  return [id, ...uleb128(payload.length), ...payload];
}

function encodeAscii(str: string): number[] {
  const out: number[] = [];
  for (let i = 0; i < str.length; i++) out.push(str.charCodeAt(i));
  return [out.length, ...out];
}

/**
 * Generates a valid, minimal WebAssembly 1.0 binary exporting:
 * - `memory`: 1 page (64 KiB) linear memory
 * - `sanitize_bytes(len: i32, stripAngles: i32) -> i32`: compacts safe bytes in-place,
 *   dropping ASCII control bytes (0x00-0x08, 0x0B-0x0C, 0x0E-0x1F, 0x7F) and,
 *   when stripAngles != 0, raw HTML delimiters '<' (0x3C) and '>' (0x3E).
 */
function buildSanitizerWasmBinary(): Uint8Array {
  // Type section: (i32, i32) -> i32
  const typeSec = section(1, [0x01, 0x60, 0x02, 0x7f, 0x7f, 0x01, 0x7f]);
  // Function section: 1 func of type index 0
  const funcSec = section(3, [0x01, 0x00]);
  // Memory section: 1 memory, min 1 page (64 KiB)
  const memSec = section(5, [0x01, 0x00, 0x01]);
  // Export section: memory (kind 2, idx 0), sanitize_bytes (kind 0, idx 0)
  const expSec = section(7, [
    0x02,
    ...encodeAscii('memory'),
    0x02,
    0x00,
    ...encodeAscii('sanitize_bytes'),
    0x00,
    0x00
  ]);

  // Locals: 4 x i32 -> $i=2, $dst=3, $b=4, $drop=5  (params: $len=0, $strip=1)
  const body: number[] = [
    0x01, 0x04, 0x7f,
    // block $exit
    0x02, 0x40,
    // loop $loop
    0x03, 0x40,
    // br_if $exit (i32.ge_u $i $len)
    0x20, 0x02, 0x20, 0x00, 0x4f, 0x0d, 0x01,
    // $b = i32.load8_u ($i)
    0x20, 0x02, 0x2d, 0x00, 0x00, 0x21, 0x04,
    // $drop = 0
    0x41, 0x00, 0x21, 0x05,
    // if (b < 32 && b != 9 && b != 10 && b != 13) -> $drop = 1
    0x20, 0x04, 0x41, 0x20, 0x49,
    0x20, 0x04, 0x41, 0x09, 0x47,
    0x20, 0x04, 0x41, 0x0a, 0x47,
    0x20, 0x04, 0x41, 0x0d, 0x47,
    0x71, 0x71, 0x71,
    0x04, 0x40, 0x41, 0x01, 0x21, 0x05, 0x0b,
    // if (b == 127) -> $drop = 1  (127 in signed LEB128 is 0xff, 0x00; 0x7f would be -1)
    0x20, 0x04, 0x41, 0xff, 0x00, 0x46,
    0x04, 0x40, 0x41, 0x01, 0x21, 0x05, 0x0b,
    // if (strip != 0 && (b == 60 || b == 62)) -> $drop = 1
    0x20, 0x01,
    0x20, 0x04, 0x41, 0x3c, 0x46,
    0x20, 0x04, 0x41, 0x3e, 0x46,
    0x72, 0x71,
    0x04, 0x40, 0x41, 0x01, 0x21, 0x05, 0x0b,
    // if ($drop == 0) { store8($dst, $b); $dst++ }
    0x20, 0x05, 0x45,
    0x04, 0x40,
    0x20, 0x03, 0x20, 0x04, 0x3a, 0x00, 0x00,
    0x20, 0x03, 0x41, 0x01, 0x6a, 0x21, 0x03,
    0x0b,
    // $i = $i + 1
    0x20, 0x02, 0x41, 0x01, 0x6a, 0x21, 0x02,
    // br $loop
    0x0c, 0x00,
    // end loop, end block
    0x0b, 0x0b,
    // return $dst
    0x20, 0x03,
    // end func
    0x0b
  ];

  const codeSec = section(10, [0x01, ...uleb128(body.length), ...body]);

  return new Uint8Array([
    0x00, 0x61, 0x73, 0x6d, // magic "\0asm"
    0x01, 0x00, 0x00, 0x00, // version 1
    ...typeSec,
    ...funcSec,
    ...memSec,
    ...expSec,
    ...codeSec
  ]);
}

interface WasmSanitizerExports {
  memory: WebAssembly.Memory;
  sanitize_bytes: (len: number, stripAngles: number) => number;
}

let cachedWasmExports: WasmSanitizerExports | null = null;
let wasmInitAttempted = false;

function getWasmExports(): WasmSanitizerExports | null {
  if (wasmInitAttempted) return cachedWasmExports;
  wasmInitAttempted = true;
  try {
    if (typeof WebAssembly === 'undefined') return null;
    const binary = buildSanitizerWasmBinary();
    const mod = new WebAssembly.Module(binary);
    const instance = new WebAssembly.Instance(mod, {});
    const exportsObj = instance.exports as unknown as WasmSanitizerExports;
    if (exportsObj?.memory && typeof exportsObj?.sanitize_bytes === 'function') {
      cachedWasmExports = exportsObj;
      return cachedWasmExports;
    }
  } catch {
    cachedWasmExports = null;
  }
  return null;
}

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder('utf-8', { fatal: false });

function jsFallbackScrub(bytes: Uint8Array, stripAngles: boolean): Uint8Array {
  const out = new Uint8Array(bytes.length);
  let dst = 0;
  for (let i = 0; i < bytes.length; i++) {
    const b = bytes[i];
    const isCtrl = (b < 32 && b !== 9 && b !== 10 && b !== 13) || b === 127;
    const isAngle = stripAngles && (b === 60 || b === 62);
    if (!isCtrl && !isAngle) {
      out[dst++] = b;
    }
  }
  return out.subarray(0, dst);
}

function nowUs(): number {
  if (typeof performance !== 'undefined' && typeof performance.now === 'function') {
    return performance.now() * 1000;
  }
  return Date.now() * 1000;
}

export function isWasmSanitizerNative(): boolean {
  return getWasmExports() !== null;
}

export function sanitizeTextWithWasm(
  input: string,
  options: WasmSanitizeOptions = {}
): WasmSanitizeResult {
  const t0 = nowUs();
  const stripAngleBrackets = options.stripAngleBrackets ?? true;
  const maxBytes = Math.min(options.maxBytes ?? MAX_LINEAR_MEMORY_BYTES, MAX_LINEAR_MEMORY_BYTES);
  const rulesTriggered: string[] = [];

  const encoded = textEncoder.encode(input);
  const originalBytes = encoded.byteLength;
  let working = input;

  // High-level pattern stripping before Wasm byte compaction
  if (/<script\b[^>]*>[\s\S]*?<\/script>/gi.test(working)) {
    working = working.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
    rulesTriggered.push('XSS_SCRIPT_BLOCK');
  }
  if (/<iframe\b[^>]*>[\s\S]*?<\/iframe>/gi.test(working)) {
    working = working.replace(/<iframe\b[^>]*>[\s\S]*?<\/iframe>/gi, '');
    rulesTriggered.push('XSS_IFRAME_BLOCK');
  }
  if (/\bon[a-z]{2,20}\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi.test(working)) {
    working = working.replace(/\bon[a-z]{2,20}\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');
    rulesTriggered.push('XSS_EVENT_HANDLER');
  }
  if (/\b(?:javascript|vbscript)\s*:/gi.test(working)) {
    working = working.replace(/\b(?:javascript|vbscript)\s*:/gi, '');
    rulesTriggered.push('UNSAFE_URI_SCHEME');
  }
  if (/data\s*:\s*text\/html/gi.test(working)) {
    working = working.replace(/data\s*:\s*text\/html/gi, 'blocked-uri:');
    rulesTriggered.push('UNSAFE_DATA_HTML_URI');
  }

  let bytes = textEncoder.encode(working);
  if (bytes.byteLength > maxBytes) {
    bytes = bytes.subarray(0, maxBytes);
    rulesTriggered.push('PAYLOAD_BYTES_CLAMPED');
  }

  const wasm = getWasmExports();
  let scrubbedBytes: Uint8Array;
  let engine: WasmSanitizeResult['engine'] = 'BYTE_FALLBACK';

  if (wasm) {
    const view = new Uint8Array(wasm.memory.buffer);
    view.set(bytes, 0);
    const outLen = wasm.sanitize_bytes(bytes.byteLength, stripAngleBrackets ? 1 : 0);
    scrubbedBytes = view.slice(0, outLen);
    engine = 'WEBASSEMBLY_NATIVE';
  } else {
    scrubbedBytes = jsFallbackScrub(bytes, stripAngleBrackets);
  }

  if (scrubbedBytes.byteLength < bytes.byteLength) {
    rulesTriggered.push(
      stripAngleBrackets ? 'WASM_CTRL_AND_HTML_BYTES' : 'WASM_CONTROL_BYTES'
    );
  }

  const sanitized = textDecoder.decode(scrubbedBytes);
  const sanitizedBytes = scrubbedBytes.byteLength;
  const bytesRemoved = Math.max(0, originalBytes - sanitizedBytes);
  const latencyUs = Math.max(1, Math.round((nowUs() - t0) * 10) / 10);

  return {
    sanitized,
    originalBytes,
    sanitizedBytes,
    bytesRemoved,
    rulesTriggered,
    engine,
    latencyUs
  };
}

export function sanitizePayloadDeepWithWasm<T>(
  input: T,
  options: WasmSanitizeOptions & { maxDepth?: number } = {}
): DeepSanitizeReport<T> {
  const t0 = nowUs();
  const maxDepth = options.maxDepth ?? 8;
  let totalStringsScanned = 0;
  let totalBytesInspected = 0;
  let totalBytesRemoved = 0;
  let blockedKeysCount = 0;
  const rulesSet = new Set<string>();
  const engine: DeepSanitizeReport['engine'] = isWasmSanitizerNative()
    ? 'WEBASSEMBLY_NATIVE'
    : 'BYTE_FALLBACK';

  const walk = (val: unknown, depth: number): unknown => {
    if (depth > maxDepth) {
      rulesSet.add('MAX_DEPTH_GUARD');
      return null;
    }
    if (typeof val === 'string') {
      const res = sanitizeTextWithWasm(val, options);
      totalStringsScanned += 1;
      totalBytesInspected += res.originalBytes;
      totalBytesRemoved += res.bytesRemoved;
      for (const r of res.rulesTriggered) rulesSet.add(r);
      return res.sanitized;
    }
    if (Array.isArray(val)) {
      return val.map((item) => walk(item, depth + 1));
    }
    if (val !== null && typeof val === 'object') {
      const cleanObj: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
        if (FORBIDDEN_OBJECT_KEYS.has(k)) {
          blockedKeysCount += 1;
          rulesSet.add('PROTOTYPE_POLLUTION_KEY');
          continue;
        }
        const safeKey = sanitizeTextWithWasm(k, { stripAngleBrackets: true, maxBytes: 256 }).sanitized;
        cleanObj[safeKey] = walk(v, depth + 1);
      }
      return cleanObj;
    }
    return val;
  };

  const value = walk(input, 0) as T;
  const latencyUs = Math.max(1, Math.round((nowUs() - t0) * 10) / 10);

  return {
    value,
    totalStringsScanned,
    totalBytesInspected,
    totalBytesRemoved,
    blockedKeysCount,
    rulesTriggered: Array.from(rulesSet),
    engine,
    latencyUs
  };
}
