'use client';

import { ImagePlus, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { compressImage } from '@/lib/compress-image';

const MAX_FILE_SIZE = 4 * 1024 * 1024; // 4MB — Vercel serverless functions reject request bodies over ~4.5MB
const HARD_MAX_INPUT_SIZE = 30 * 1024 * 1024; // 30MB — reject absurd files before even attempting to process them

type ImageUploadProps = {
  value: string;
  onChange: (url: string) => void;
};

export default function ImageUpload({ value, onChange }: ImageUploadProps) {
  const [status, setStatus] = useState<'idle' | 'compressing' | 'uploading'>('idle');
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const busy = status !== 'idle';

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast({ title: 'Invalid file', description: 'Please choose an image file.', variant: 'destructive' });
      return;
    }
    if (file.size > HARD_MAX_INPUT_SIZE) {
      toast({ title: 'File too large', description: 'That image is too large to process.', variant: 'destructive' });
      return;
    }

    try {
      let toUpload = file;
      if (file.size > MAX_FILE_SIZE) {
        setStatus('compressing');
        toUpload = await compressImage(file, MAX_FILE_SIZE);
        if (toUpload.size > MAX_FILE_SIZE) {
          toast({
            title: 'Still too large',
            description: 'This image is too large even after compression. Try a smaller photo.',
            variant: 'destructive',
          });
          setStatus('idle');
          return;
        }
      }

      setStatus('uploading');
      const formData = new FormData();
      formData.append('file', toUpload);
      const res = await fetch('/api/admin/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error ?? 'Upload failed.');
      }
      onChange(data.url);
    } catch (err) {
      toast({
        title: 'Upload failed',
        description: err instanceof Error ? err.message : 'Something went wrong.',
        variant: 'destructive',
      });
    } finally {
      setStatus('idle');
    }
  }

  const buttonLabel =
    status === 'compressing' ? 'Compressing…' : status === 'uploading' ? 'Uploading…' : value ? 'Replace image' : 'Upload image';

  return (
    <div className="space-y-3">
      {value ? (
        <div className="relative aspect-video w-full max-w-sm overflow-hidden rounded-md border">
          <Image src={value} alt="Preview" fill className="object-cover" />
        </div>
      ) : (
        <div className="flex aspect-video w-full max-w-sm items-center justify-center rounded-md border border-dashed text-sm text-muted-foreground">
          No image uploaded
        </div>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={busy}
        onClick={() => inputRef.current?.click()}
      >
        {busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ImagePlus className="mr-2 h-4 w-4" />}
        {buttonLabel}
      </Button>
      <p className="text-xs text-muted-foreground">
        Large photos are automatically resized to fit — no need to compress them yourself.
      </p>
    </div>
  );
}
