export function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

export function base64ToFloat32Pcm(base64: string): Float32Array {
  const binary = atob(base64);
  const byteLength = binary.length;
  const bytes = new Uint8Array(byteLength);
  for (let i = 0; i < byteLength; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const int16 = new Int16Array(bytes.buffer, bytes.byteOffset, Math.floor(byteLength / 2));
  const float32 = new Float32Array(int16.length);
  for (let i = 0; i < int16.length; i++) {
    float32[i] = int16[i] / 32768;
  }
  return float32;
}

export function downsampleToInt16(
  float32Input: Float32Array,
  inputRate: number,
  targetRate = 16000
): Int16Array {
  if (inputRate === targetRate) {
    const out = new Int16Array(float32Input.length);
    for (let i = 0; i < float32Input.length; i++) {
      const s = Math.max(-1, Math.min(1, float32Input[i]));
      out[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
    }
    return out;
  }

  const ratio = inputRate / targetRate;
  const newLength = Math.floor(float32Input.length / ratio);
  const out = new Int16Array(newLength);
  for (let i = 0; i < newLength; i++) {
    const start = Math.floor(i * ratio);
    const end = Math.min(float32Input.length, Math.floor((i + 1) * ratio));
    let sum = 0;
    let count = 0;
    for (let j = start; j < end; j++) {
      sum += float32Input[j];
      count++;
    }
    const sample = count > 0 ? sum / count : 0;
    const clamped = Math.max(-1, Math.min(1, sample));
    out[i] = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
  }
  return out;
}

export function computeRmsLevel(samples: Float32Array): number {
  if (!samples.length) return 0;
  let sum = 0;
  for (let i = 0; i < samples.length; i++) {
    sum += samples[i] * samples[i];
  }
  const rms = Math.sqrt(sum / samples.length);
  return Math.min(100, Math.round(rms * 420));
}

export function createPcmWorkletBlobUrl(): string {
  const workletCode = `
    class PcmCaptureProcessor extends AudioWorkletProcessor {
      constructor() {
        super();
        this._chunks = [];
        this._totalLen = 0;
      }
      process(inputs) {
        const input = inputs[0]?.[0];
        if (!input || input.length === 0) return true;
        this._chunks.push(new Float32Array(input));
        this._totalLen += input.length;
        // Flush every ~20ms based on AudioContext sampleRate (e.g. 960 samples @ 48kHz, 320 @ 16kHz)
        const targetSamples = Math.max(320, Math.round((typeof sampleRate === "number" ? sampleRate : 48000) * 0.02));
        if (this._totalLen >= targetSamples) {
          const merged = new Float32Array(this._totalLen);
          let offset = 0;
          for (const c of this._chunks) {
            merged.set(c, offset);
            offset += c.length;
          }
          this._chunks = [];
          this._totalLen = 0;
          this.port.postMessage(merged, [merged.buffer]);
        }
        return true;
      }
    }
    registerProcessor("pcm-capture-processor", PcmCaptureProcessor);
  `;
  const blob = new Blob([workletCode], { type: "application/javascript" });
  return URL.createObjectURL(blob);
}

export async function decodeWsJson(data: unknown): Promise<Record<string, unknown> | null> {
  try {
    if (typeof data === "string") {
      return JSON.parse(data) as Record<string, unknown>;
    }
    if (data instanceof ArrayBuffer) {
      return JSON.parse(new TextDecoder().decode(data)) as Record<string, unknown>;
    }
    if (data instanceof Blob) {
      return JSON.parse(await data.text()) as Record<string, unknown>;
    }
  } catch {
    return null;
  }
  return null;
}
