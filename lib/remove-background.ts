// Background removal in a Web Worker: tries the GPU (WebGPU) first and falls back to the CPU (WASM).
// The model (~44 MB) downloads on first use from models.dhakalasmin.com.np (R2), and the browser caches it.
import type { Device, WorkerMessage, WorkerRequest } from "./remove-background.worker";

// "wasm" once the GPU has failed in this browser, so later runs skip it
const DEVICE_KEY = "optipix-bg-device";
// Set while the GPU is processing. If it's still set on the next run, the GPU crashed the tab.
const GPU_PENDING_KEY = "optipix-bg-gpu-pending";
// A GPU run normally takes seconds; past this it's treated as hung and redone on the CPU
const GPU_TIMEOUT_MS = 30_000;

const storage = {
  get: (key: string) => { try { return localStorage.getItem(key); } catch { return null; } },
  set: (key: string, value: string) => { try { localStorage.setItem(key, value); } catch {} },
  remove: (key: string) => { try { localStorage.removeItem(key); } catch {} },
};

let worker: Worker | null = null;
let workerDevice: Device | null = null;

function getWorker(device: Device): Worker {
  // A worker keeps the model it loaded, so switching device needs a fresh one
  if (worker && workerDevice !== device) {
    worker.terminate();
    worker = null;
  }
  workerDevice = device;
  return (worker ??= new Worker(new URL("./remove-background.worker.ts", import.meta.url), { type: "module" }));
}

async function pickDevice(): Promise<Device> {
  if (storage.get(GPU_PENDING_KEY)) {
    storage.remove(GPU_PENDING_KEY);
    storage.set(DEVICE_KEY, "wasm");
  }
  if (storage.get(DEVICE_KEY) === "wasm") return "wasm";
  // navigator.gpu can exist with no usable adapter, so ask for one
  const gpu = (navigator as Navigator & { gpu?: { requestAdapter(): Promise<unknown> } }).gpu;
  return (await gpu?.requestAdapter().catch(() => null)) ? "webgpu" : "wasm";
}

function run(file: Blob, device: Device, onProgress?: (percent: number) => void): Promise<Blob> {
  const w = getWorker(device);
  return new Promise((resolve, reject) => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const finish = () => {
      clearTimeout(timer);
      if (device === "webgpu") storage.remove(GPU_PENDING_KEY);
    };
    w.onmessage = ({ data }: MessageEvent<WorkerMessage>) => {
      if (data.type === "progress") onProgress?.(data.progress);
      else if (data.type === "inferring") {
        onProgress?.(100);
        if (device === "webgpu") {
          storage.set(GPU_PENDING_KEY, "1");
          timer = setTimeout(() => { finish(); reject(new Error("GPU timed out")); }, GPU_TIMEOUT_MS);
        }
      } else if (data.type === "done") { finish(); resolve(data.blob); }
      else { finish(); reject(new Error(data.message)); }
    };
    w.onerror = (event) => { finish(); reject(new Error(event.message || "Worker failed")); };
    w.postMessage({ file, device } satisfies WorkerRequest);
  });
}

export async function removeBackground(file: Blob, onProgress?: (percent: number) => void): Promise<Blob> {
  if ((await pickDevice()) === "webgpu") {
    try {
      return await run(file, "webgpu", onProgress);
    } catch (error) {
      console.warn("GPU background removal failed, using the CPU instead", error);
      storage.set(DEVICE_KEY, "wasm");
    }
  }
  return run(file, "wasm", onProgress);
}
