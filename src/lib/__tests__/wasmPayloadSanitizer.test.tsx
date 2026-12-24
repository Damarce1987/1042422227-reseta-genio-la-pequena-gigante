import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  isWasmSanitizerNative,
  sanitizeTextWithWasm,
  sanitizePayloadDeepWithWasm
} from '../wasmPayloadSanitizer';
import { WasmSanitizerCardPanel } from '../../components/WasmSanitizerCardPanel';

describe('sanitizeTextWithWasm (native WebAssembly sanitizer)', () => {
  it('compiles and runs the native WebAssembly 1.0 sanitizer module', () => {
    expect(isWasmSanitizerNative()).toBe(true);
    const result = sanitizeTextWithWasm('clean payload');
    expect(result.engine).toBe('WEBASSEMBLY_NATIVE');
    expect(result.sanitized).toBe('clean payload');
    expect(result.bytesRemoved).toBe(0);
    expect(result.rulesTriggered).toEqual([]);
  });

  it('removes <script> blocks and strips remaining angle brackets', () => {
    const payload = 'Hello <script>alert("xss")</script><b>world</b>';
    const result = sanitizeTextWithWasm(payload);

    expect(result.sanitized).not.toMatch(/<script/i);
    expect(result.sanitized).not.toContain('alert("xss")');
    expect(result.sanitized).not.toContain('<');
    expect(result.sanitized).not.toContain('>');
    expect(result.sanitized).toBe('Hello bworld/b');
    expect(result.rulesTriggered).toContain('XSS_SCRIPT_BLOCK');
    expect(result.rulesTriggered).toContain('WASM_CTRL_AND_HTML_BYTES');
    expect(result.bytesRemoved).toBeGreaterThan(0);
  });

  it('removes <iframe> blocks and inline event handlers', () => {
    const payload =
      'Safe <iframe src="https://evil.example"></iframe> <img src=x onerror=steal() onclick="bad()">';
    const result = sanitizeTextWithWasm(payload);

    expect(result.sanitized).not.toMatch(/<iframe/i);
    expect(result.sanitized).not.toMatch(/onerror=/i);
    expect(result.sanitized).not.toMatch(/onclick=/i);
    expect(result.sanitized).not.toContain('<');
    expect(result.sanitized).not.toContain('>');
    expect(result.rulesTriggered).toContain('XSS_IFRAME_BLOCK');
    expect(result.rulesTriggered).toContain('XSS_EVENT_HANDLER');
  });

  it('neutralizes javascript:, vbscript:, and data:text/html URI schemes', () => {
    const payload = 'javascript:alert(1) vbscript:msgbox(1) data:text/html,<svg/onload=x>';
    const result = sanitizeTextWithWasm(payload);

    expect(result.sanitized).not.toMatch(/javascript:/i);
    expect(result.sanitized).not.toMatch(/vbscript:/i);
    expect(result.sanitized).not.toMatch(/data:text\/html/i);
    expect(result.sanitized).toContain('blocked-uri:');
    expect(result.sanitized).not.toContain('<');
    expect(result.sanitized).not.toContain('>');
    expect(result.rulesTriggered).toContain('UNSAFE_URI_SCHEME');
    expect(result.rulesTriggered).toContain('UNSAFE_DATA_HTML_URI');
  });

  it('strips NULL and ASCII control bytes while preserving tab/newline/carriage return', () => {
    const payload = 'line1\u0000\u0007\u001b\tline2\nline3\r\nend\u007f';
    const result = sanitizeTextWithWasm(payload);

    expect(result.sanitized).toBe('line1\tline2\nline3\r\nend');
    expect(result.bytesRemoved).toBe(4);
    expect(result.rulesTriggered).toContain('WASM_CTRL_AND_HTML_BYTES');
  });

  it('preserves angle brackets when stripAngleBrackets is false', () => {
    const xml = '<Invoice><cbc:ID>FE-1</cbc:ID></Invoice>\u0000';
    const result = sanitizeTextWithWasm(xml, { stripAngleBrackets: false });

    expect(result.sanitized).toBe('<Invoice><cbc:ID>FE-1</cbc:ID></Invoice>');
    expect(result.rulesTriggered).toContain('WASM_CONTROL_BYTES');
    expect(result.rulesTriggered).not.toContain('WASM_CTRL_AND_HTML_BYTES');
  });

  it('blocks prototype-pollution keys and sanitizes nested strings in deep mode', () => {
    const malicious = JSON.parse(
      '{"__proto__":{"polluted":true},"note":"<b>hi</b><script>x()</script>","items":["a<b"]}'
    );
    const report = sanitizePayloadDeepWithWasm(malicious);

    expect(report.blockedKeysCount).toBe(1);
    expect(report.rulesTriggered).toContain('PROTOTYPE_POLLUTION_KEY');
    expect((report.value as Record<string, unknown>).note).toBe('bhi/b');
    expect((report.value as Record<string, string[]>).items[0]).toBe('ab');
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
  });
});

describe('.quantum-card WasmSanitizerCardPanel integration', () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    fetchMock.mockImplementation(async (url: string, init?: RequestInit) => {
      if (url === '/api/security/wasm-sanitizer/stats') {
        return {
          ok: true,
          json: async () => ({
            stats: {
              engine: 'WEBASSEMBLY_NATIVE',
              requestsScanned: 4,
              totalBytesInspected: 256,
              totalBytesNeutralized: 42,
              threatsBlocked: 2,
              recentEvents: []
            }
          })
        } as Response;
      }

      if (url === '/api/security/wasm-sanitizer/inspect') {
        const parsed = JSON.parse(String(init?.body ?? '{}')) as { payload?: string };
        const result = sanitizeTextWithWasm(parsed.payload ?? '', { stripAngleBrackets: true });
        return {
          ok: true,
          json: async () => ({
            result,
            stats: {
              engine: result.engine,
              requestsScanned: 5,
              totalBytesInspected: 256 + result.originalBytes,
              totalBytesNeutralized: 42 + result.bytesRemoved,
              threatsBlocked: 3,
              recentEvents: []
            }
          })
        } as Response;
      }

      return { ok: false, status: 404, json: async () => ({}) } as Response;
    });

    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('sanitizes malicious markup and strips angle brackets from payload input inside .quantum-card', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <div className="quantum-card">
        <WasmSanitizerCardPanel />
      </div>
    );

    const card = container.querySelector('.quantum-card');
    expect(card).not.toBeNull();

    const textarea = card!.querySelector('textarea') as HTMLTextAreaElement;
    expect(textarea).not.toBeNull();

    const maliciousPayload =
      'SafeInput <script>alert(1)</script><iframe src="https://evil.test"></iframe><div onclick="steal()">tag</div> javascript:void(0)\u0000';

    await user.clear(textarea);
    await user.type(textarea, maliciousPayload);

    const runButton = screen.getByRole('button', { name: /Sanear payload con Wasm/i });
    expect(card).toContainElement(runButton);

    await user.click(runButton);

    await waitFor(() => {
      expect(card).toHaveTextContent('Salida saneada');
    });

    // Verify exact sanitized output node inside .quantum-card contains no angle brackets or executable markup
    const sanitizedOutput = card!.querySelector('.text-white\\/90.break-words')?.textContent ?? '';
    expect(sanitizedOutput).not.toContain('<');
    expect(sanitizedOutput).not.toContain('>');
    expect(sanitizedOutput).not.toContain('<script');
    expect(sanitizedOutput).not.toContain('<iframe');
    expect(sanitizedOutput).not.toContain('alert(1)');
    expect(sanitizedOutput).not.toContain('onclick=');
    expect(sanitizedOutput).not.toContain('javascript:');
    expect(sanitizedOutput).toBe('SafeInput div tag/div void(0)');

    const cardText = card!.textContent ?? '';
    expect(cardText).toContain('XSS_SCRIPT_BLOCK');
    expect(cardText).toContain('XSS_IFRAME_BLOCK');
    expect(cardText).toContain('XSS_EVENT_HANDLER');
    expect(cardText).toContain('UNSAFE_URI_SCHEME');
    expect(cardText).toContain('WASM_CTRL_AND_HTML_BYTES');
  });

  it('sanitizes default pre-populated payload inside .quantum-card without angle brackets', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <div className="quantum-card">
        <WasmSanitizerCardPanel />
      </div>
    );

    const card = container.querySelector('.quantum-card');
    expect(card).not.toBeNull();

    await user.click(screen.getByRole('button', { name: /Sanear payload con Wasm/i }));

    await waitFor(() => {
      expect(card).toHaveTextContent('Consulta segura void(0)');
    });

    const sanitizedValue = card!.querySelector('.text-white\\/90.break-words')?.textContent ?? '';
    expect(sanitizedValue).not.toContain('<');
    expect(sanitizedValue).not.toContain('>');
    expect(sanitizedValue).not.toMatch(/script|onerror|javascript:/i);
  });
});
