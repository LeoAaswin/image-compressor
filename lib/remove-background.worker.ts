/// <reference lib="webworker" />
// Runs the cutout model off the main thread so the page stays responsive.
// IS-Net general (MIT, int8 weights) via transformers.js (Apache-2.0).
import { env, pipeline, RawImage, type BackgroundRemovalPipeline } from "@huggingface/transformers";

export type Device = "webgpu" | "wasm";
export type WorkerRequest = { file: Blob; device: Device };
export type WorkerMessage =
  | { type: "progress"; progress: number }
  | { type: "inferring" }
  | { type: "done"; blob: Blob }
  | { type: "error"; message: string };

const MODEL_ID = "xrds/isnet-general-onnx-int8";
// Pinned so a change upstream can't silently swap the model
const MODEL_REVISION = "71eff2372ec9c8edbc6ca637ded591423d23b65a";

// Self-hosted copy on R2, same {model}/resolve/{revision}/ layout as Hugging Face.
// NEXT_PUBLIC_MODEL_HOST overrides it at build time.
const host = process.env.NEXT_PUBLIC_MODEL_HOST || "https://models.dhakalasmin.com.np";
env.remoteHost = host.endsWith("/") ? host : `${host}/`;
// transformers.js requests config.json at "main" despite `revision`, so pin every path to the uploaded revision
env.remotePathTemplate = `{model}/resolve/${MODEL_REVISION}/`;
// ONNX Runtime's .wasm files come from R2 too: they're too big for Pages (25 MiB limit) and the default is jsDelivr.
// Upload a new folder when onnxruntime-web is upgraded (see next.config.js).
if (env.backends.onnx.wasm) env.backends.onnx.wasm.wasmPaths = `${env.remoteHost}onnxruntime-web/${env.backends.onnx.versions?.web}/`;

const post = (message: WorkerMessage) => self.postMessage(message);
let segmenter: Promise<BackgroundRemovalPipeline> | null = null;

self.onmessage = async ({ data }: MessageEvent<WorkerRequest>) => {
  try {
    segmenter ??= pipeline("background-removal", MODEL_ID, {
      revision: MODEL_REVISION,
      dtype: "q8",
      device: data.device,
      progress_callback: (info) => {
        if (info.status === "progress_total") post({ type: "progress", progress: info.progress });
      },
    });
    const segment = await segmenter;
    post({ type: "inferring" });
    const result = await segment(await RawImage.fromBlob(data.file));
    post({ type: "done", blob: await (Array.isArray(result) ? result[0] : result).toBlob("image/png") });
  } catch (error) {
    segmenter = null; // let the next attempt reload the model
    post({ type: "error", message: error instanceof Error ? error.message : String(error) });
  }
};
