"use client";

import { Button } from '@/components/ui/button';
import { Dropzone } from '@/components/dropzone';
import { SizeSelector } from './SizeSelector';

interface ImageModePanelProps {
  imagePreview: string | null;
  selectedSizes: string[];
  processing: boolean;
  onDrop: (files: File[]) => void;
  onSizesChange: (sizes: string[]) => void;
  onGenerate: () => void;
}

export function ImageModePanel({
  imagePreview,
  selectedSizes,
  processing,
  onDrop,
  onSizesChange,
  onGenerate,
}: ImageModePanelProps) {
  return (
    <div className="space-y-4">
      <div>
        <Dropzone onDrop={onDrop} />
      </div>

      {imagePreview ? (
        <div className="space-y-4">
          <SizeSelector selectedSizes={selectedSizes} onChange={onSizesChange} idPrefix="img" />
          <Button
            onClick={onGenerate}
            disabled={processing || selectedSizes.length === 0}
            className="w-full"
          >
            {processing ? 'Generating…' : `Generate ${selectedSizes.length} favicons`}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
