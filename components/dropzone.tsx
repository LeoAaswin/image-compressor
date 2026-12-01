"use client";

import { useDropzone } from "react-dropzone";
import { Upload } from "lucide-react";
import { CropMarks } from "@/components/crop-marks";
import { MAX_FILE_SIZE } from "@/lib/constants";
import { formatFileSize as formatSize } from "@/lib/memory-utils";
import { useState, useCallback, useEffect } from "react";
import { normalizeImageFiles } from "@/lib/heic-utils";
import { toast } from "sonner";

interface DropzoneProps {
  onDrop: (acceptedFiles: File[]) => void;
}

export function Dropzone({ onDrop }: DropzoneProps) {
  const [dragCounter, setDragCounter] = useState(false);

  const handleDrop = useCallback(async (acceptedFiles: File[]) => {
    const heicFiles = acceptedFiles.filter(
      (f) => f.type === 'image/heic' || f.type === 'image/heif' ||
             f.name.toLowerCase().endsWith('.heic') || f.name.toLowerCase().endsWith('.heif')
    );
    if (heicFiles.length > 0) {
      toast.info(`Converting ${heicFiles.length} HEIC file${heicFiles.length > 1 ? 's' : ''} to JPEG...`);
    }
    const showLoading = acceptedFiles.length > 1;
    if (showLoading) {
      toast.loading(`Processing ${acceptedFiles.length} images...`, { id: 'batch-import' });
    }
    try {
      const normalized = await normalizeImageFiles(acceptedFiles);

      // Track stats in the background (fire-and-forget, non-blocking)
      const totalSize = acceptedFiles.reduce((acc, file) => acc + file.size, 0);
      fetch('/api/stats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filesCount: acceptedFiles.length, bytesCount: totalSize })
      }).catch(console.error);

      onDrop(normalized);
      if (showLoading) {
        toast.success(`${normalized.length} image${normalized.length > 1 ? 's' : ''} added`, { id: 'batch-import' });
      }
    } catch (err) {
      console.error('HEIC conversion error:', err);
      if (showLoading) toast.dismiss('batch-import');
      toast.error('Failed to convert HEIC file. Please check the browser console for details.');
    }
  }, [onDrop]);

  useEffect(() => {
    const handlePaste = async (event: ClipboardEvent) => {
      const target = event.target;
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) return;
      const items = Array.from(event.clipboardData?.items ?? []);
      const imageFiles = items
        .filter(item => item.kind === 'file' && item.type.startsWith('image/'))
        .map(item => item.getAsFile())
        .filter((f): f is File => f !== null);
      if (imageFiles.length > 0) {
        await handleDrop(imageFiles);
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [handleDrop]);

  const { getRootProps, getInputProps, isDragActive, fileRejections } =
    useDropzone({
      onDrop: handleDrop,
      accept: {
        "image/jpeg": [".jpg", ".jpeg"],
        "image/png": [".png"],
        "image/webp": [".webp"],
        "image/gif": [".gif"],
        "image/bmp": [".bmp"],
        "image/tiff": [".tiff", ".tif"],
        "image/avif": [".avif"],
        "image/x-icon": [".ico"],
        "image/svg+xml": [".svg"],
        "image/heic": [".heic"],
        "image/heif": [".heif"],
      },
      maxSize: MAX_FILE_SIZE,
      multiple: true,
    });

  // File rejection errors are displayed in the UI below the dropzone

  return (
    <div className="space-y-4">
      <div
        {...getRootProps()}
        className={`group relative cursor-pointer rounded-xl border border-dashed px-6 py-10 text-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:py-12 ${
          isDragActive ? "border-primary bg-secondary" : "border-foreground/20 hover:border-foreground/40 hover:bg-secondary/50"
        }`}
      >
        <CropMarks className={`transition-opacity duration-150 ${isDragActive ? "opacity-100" : "opacity-0"}`} />
        <input {...getInputProps()} />

        <Upload className="mx-auto text-muted-foreground" size={24} strokeWidth={1.5} />
        <h3 className="mt-4 text-base font-medium">
          {isDragActive ? "Release to add images" : "Drop images here"}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          or <span className="text-foreground underline underline-offset-4">browse</span>, or paste with{" "}
          <kbd className="rounded border bg-secondary px-1.5 py-0.5 font-mono text-xs">Ctrl+V</kbd>
        </p>
        <p className="mt-4 font-mono text-xs text-muted-foreground">
          JPEG, PNG, WebP, HEIC and more · max {formatSize(MAX_FILE_SIZE)}
        </p>
      </div>

      {/* Error messages */}
      {fileRejections.length > 0 && (
        <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3">
          <p className="text-sm text-destructive font-medium">
            Some files were rejected:
          </p>
          <ul className="text-xs text-destructive/80 mt-1 space-y-1">
            {fileRejections.map((rejection, index) => (
              <li key={index}>
                {rejection.file.name}:{" "}
                {rejection.errors.map((e) => e.message).join(", ")}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
