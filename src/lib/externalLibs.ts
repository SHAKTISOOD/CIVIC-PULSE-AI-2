// PERF: Asynchronous, non-render-blocking third-party library loader with verified SHA-384 SRI.
// Keeps Leaflet, jsPDF, and QRCodeJS off the critical rendering path and prevents third-party SPOF.

export interface ExternalScriptSpec {
  id: string;
  src: string;
  integrity: string;
}

export const EXTERNAL_SCRIPTS = {
  leafletJs: {
    id: 'cp-leaflet-js',
    src: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
    integrity: 'sha384-cxOPjt7s7Iz04uaHJceBmS+qpjv2JkIHNVcuOrM+YHwZOmJGBXI00mdUXEq65HTH',
  },
  jsPdf: {
    id: 'cp-jspdf-js',
    src: 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
    integrity: 'sha384-JcnsjUPPylna1s1fvi1u12X5qjY5OL56iySh75FdtrwhO/SWXgMjoVqcKyIIWOLk',
  },
  qrCode: {
    id: 'cp-qrcode-js',
    src: 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js',
    integrity: 'sha384-3zSEDfvllQohrq0PHL1fOXJuC/jSOO34H46t6UQfobFOmxE5BpjjaIJY5F2/bMnU',
  },
} as const satisfies Record<string, ExternalScriptSpec>;

const inFlight = new Map<string, Promise<boolean>>();

/**
 * Loads an external script asynchronously with SRI + crossorigin="anonymous" + timeout guard.
 * Resolves to false (instead of rejecting) if the CDN is unreachable so the app never crashes.
 */
export function loadExternalScript(
  spec: ExternalScriptSpec,
  timeoutMs = 8000
): Promise<boolean> {
  if (typeof document === 'undefined') {
    return Promise.resolve(false);
  }

  const existing = inFlight.get(spec.id);
  if (existing) return existing;

  const existingTag = document.getElementById(spec.id) as HTMLScriptElement | null;
  if (existingTag?.dataset.loaded === 'true') {
    return Promise.resolve(true);
  }

  const promise = new Promise<boolean>((resolve) => {
    let settled = false;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (!ok) {
        inFlight.delete(spec.id);
      }
      resolve(ok);
    };

    const timer = setTimeout(() => finish(false), timeoutMs);

    const script = existingTag ?? document.createElement('script');
    script.id = spec.id;
    script.src = spec.src;
    script.async = true;
    script.defer = true;
    script.integrity = spec.integrity;
    script.crossOrigin = 'anonymous';
    script.referrerPolicy = 'no-referrer';

    const onLoad = () => {
      script.dataset.loaded = 'true';
      finish(true);
    };
    const onError = () => {
      finish(false);
    };

    script.addEventListener('load', onLoad, { once: true });
    script.addEventListener('error', onError, { once: true });

    if (!existingTag) {
      document.head.appendChild(script);
    }
  });

  inFlight.set(spec.id, promise);
  return promise;
}

/**
 * Ensures Leaflet JS is loaded asynchronously after first paint without blocking FCP.
 */
export async function ensureLeaflet(): Promise<boolean> {
  if (typeof window !== 'undefined' && window.L) return true;
  const ok = await loadExternalScript(EXTERNAL_SCRIPTS.leafletJs);
  return ok && typeof window !== 'undefined' && Boolean(window.L);
}

/**
 * Lazily loads jsPDF and QRCodeJS on-demand when the user exports a PDF+QR dossier.
 */
export async function ensurePdfLibs(): Promise<boolean> {
  if (typeof window !== 'undefined' && window.jspdf && window.QRCode) return true;
  const [pdfOk] = await Promise.all([
    typeof window !== 'undefined' && window.jspdf
      ? Promise.resolve(true)
      : loadExternalScript(EXTERNAL_SCRIPTS.jsPdf),
    typeof window !== 'undefined' && window.QRCode
      ? Promise.resolve(true)
      : loadExternalScript(EXTERNAL_SCRIPTS.qrCode),
  ]);
  return pdfOk && typeof window !== 'undefined' && Boolean(window.jspdf);
}
