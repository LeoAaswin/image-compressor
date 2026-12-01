"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useShortcut } from "@/hooks/use-shortcut";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dropzone } from "@/components/dropzone";
import { Download, Eraser, X } from "lucide-react";
import { toast } from "sonner";
import Image from "next/image";
import { LoadingSpinner } from "./loading-spinner";
import { removeBackground as removeBackgroundLocally } from "@/lib/remove-background";

interface ProcessedImage {
    originalUrl: string;
    processedUrl: string | null;
    file: File;
    name: string;
    status: "pending" | "processing" | "completed" | "error";
    error?: string;
}

export function BackgroundRemovalProcessor() {
    const [image, setImage] = useState<ProcessedImage | null>(null);
    const [elapsed, setElapsed] = useState(0);
    // Model download progress, null once the model is ready
    const [modelProgress, setModelProgress] = useState<number | null>(null);
    const imageRef = useRef<ProcessedImage | null>(null);
    imageRef.current = image;

    // Cleanup object URLs on unmount
    useEffect(() => {
        return () => {
            if (imageRef.current?.originalUrl) URL.revokeObjectURL(imageRef.current.originalUrl);
            if (imageRef.current?.processedUrl) URL.revokeObjectURL(imageRef.current.processedUrl);
        };
    }, []);

    // Elapsed timer — runs only while processing
    useEffect(() => {
        if (image?.status !== "processing") {
            setElapsed(0);
            return;
        }
        setElapsed(0);
        const id = setInterval(() => setElapsed((s) => s + 1), 1000);
        return () => clearInterval(id);
    }, [image?.status]);

    const handleDrop = useCallback((files: File[]) => {
        if (files.length === 0) return;

        // Revoke previous image URLs before replacing
        if (imageRef.current?.originalUrl) URL.revokeObjectURL(imageRef.current.originalUrl);
        if (imageRef.current?.processedUrl) URL.revokeObjectURL(imageRef.current.processedUrl);

        const file = files[0];
        setImage({
            originalUrl: URL.createObjectURL(file),
            processedUrl: null,
            file,
            name: file.name,
            status: "pending",
        });
    }, []);

    const removeBackground = useCallback(async () => {
        if (!imageRef.current) return;

        setImage((prev) => prev ? { ...prev, status: "processing" } : null);

        try {
            const blob = await removeBackgroundLocally(imageRef.current.file, (p) => setModelProgress(p < 100 ? p : null));
            setModelProgress(null);
            const processedUrl = URL.createObjectURL(blob);

            setImage((prev) => prev ? { ...prev, processedUrl, status: "completed" } : null);
            toast.success("Background removed");

        } catch (error) {
            console.error("Background removal failed", error);
            setModelProgress(null);
            const message = error instanceof Error && /fetch|network/i.test(error.message)
                ? "Couldn’t download the model. Check your connection and try again."
                : "Couldn’t remove the background from this image.";
            setImage((prev) => prev ? { ...prev, status: "error", error: message } : null);
            toast.error(message);
        }
    }, []);

    const handleDownload = useCallback(() => {
        if (!imageRef.current?.processedUrl) return;

        const nameWithoutExt = imageRef.current.name.substring(0, imageRef.current.name.lastIndexOf('.'));
        const link = document.createElement('a');
        link.href = imageRef.current.processedUrl;
        link.download = `${nameWithoutExt}_no-bg.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }, []);

    useShortcut(removeBackground, !image || image.status === "processing" || image.status === "completed");

    const clearImage = useCallback(() => {
        if (imageRef.current?.originalUrl) URL.revokeObjectURL(imageRef.current.originalUrl);
        if (imageRef.current?.processedUrl) URL.revokeObjectURL(imageRef.current.processedUrl);
        setImage(null);
    }, []);

    return (
        <div className="space-y-6">
            <div className="grid gap-6">
                {!image ? (
                    <Dropzone onDrop={handleDrop} />
                ) : (
                    <div className="space-y-6">
                        <div className="flex justify-between items-center">
                            <h3 className="text-lg font-medium">Processing image</h3>
                            <Button variant="ghost" size="sm" onClick={clearImage}>
                                <X className="w-4 h-4 mr-2" />
                                Clear
                            </Button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Original Image */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm font-medium">Original</CardTitle>
                                </CardHeader>
                                <CardContent className="flex items-center justify-center min-h-[300px] p-4 bg-muted/20 relative">
                                    <div className="relative w-full h-[300px]">
                                        <Image
                                            src={image.originalUrl}
                                            alt="Original"
                                            fill
                                            className="object-contain"
                                        />
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Processed Result */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm font-medium">Result</CardTitle>
                                </CardHeader>
                                <CardContent className="flex flex-col items-center justify-center min-h-[300px] p-4 relative [background:repeating-conic-gradient(hsl(var(--muted))_0%_25%,transparent_0%_50%)_0_0/16px_16px]">
                                    {image.status === "processing" ? (
                                        <div className="flex flex-col items-center gap-5 w-full px-4">
                                            <LoadingSpinner />
                                            <div className="text-center space-y-1">
                                                <p className="text-sm font-medium">
                                                    {modelProgress !== null ? "Downloading the model" : "Removing background"}
                                                </p>
                                                <p className="font-mono text-xs text-muted-foreground tabular-nums">
                                                    {modelProgress !== null ? `${Math.round(modelProgress)}% of 44 MB · first use only` : `${elapsed}s`}
                                                </p>
                                            </div>
                                            <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
                                                {modelProgress !== null ? (
                                                    <div className="h-full bg-foreground/70 rounded-full transition-transform duration-300 origin-left" style={{ transform: `scaleX(${modelProgress / 100})` }} />
                                                ) : (
                                                    <div className="h-full bg-foreground/70 rounded-full animate-[progress-indeterminate_1.5s_ease-in-out_infinite]" style={{ width: '40%' }} />
                                                )}
                                            </div>
                                        </div>
                                    ) : image.status === "completed" && image.processedUrl ? (
                                        <div className="relative w-full h-[300px]">
                                            <Image
                                                src={image.processedUrl}
                                                alt="Background removed"
                                                fill
                                                className="object-contain"
                                            />
                                        </div>
                                    ) : image.status === "error" ? (
                                        <div className="text-center text-destructive space-y-2">
                                            <p>{image.error ?? "Failed to process image."}</p>
                                            <Button variant="outline" size="sm" onClick={removeBackground}>Try again</Button>
                                        </div>
                                    ) : (
                                        <div className="text-center space-y-4">
                                            <p className="text-muted-foreground">Ready to process</p>
                                            <Button onClick={removeBackground} className="w-full" title="Remove background (Ctrl+Enter / ⌘+Enter)">
                                                <Eraser className="w-4 h-4 mr-2" />
                                                Remove background
                                            </Button>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </div>

                        {/* Actions */}
                        {image.status === "completed" && (
                            <div className="flex justify-end gap-2">
                                <Button variant="outline" onClick={clearImage}>Process another</Button>
                                <Button onClick={handleDownload} className="w-full sm:w-auto">
                                    <Download className="w-4 h-4 mr-2" />
                                    Download PNG
                                </Button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
