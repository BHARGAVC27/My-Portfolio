const MAX_DIMENSION = 1920;
const QUALITY_STEPS = [0.85, 0.7, 0.55, 0.4];

/**
 * Resizes/re-encodes an image client-side so it fits under targetBytes.
 * SVGs and files already under the target are returned unchanged.
 */
export async function compressImage(file: File, targetBytes: number): Promise<File> {
  if (file.type === 'image/svg+xml' || file.size <= targetBytes) {
    return file;
  }

  const bitmap = await createImageBitmap(file);
  let { width, height } = bitmap;
  if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
    const scale = MAX_DIMENSION / Math.max(width, height);
    width = Math.round(width * scale);
    height = Math.round(height * scale);
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return file;
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  for (const quality of QUALITY_STEPS) {
    const blob: Blob | null = await new Promise((resolve) =>
      canvas.toBlob(resolve, 'image/jpeg', quality)
    );
    if (blob && blob.size <= targetBytes) {
      const newName = file.name.replace(/\.\w+$/, '') + '.jpg';
      return new File([blob], newName, { type: 'image/jpeg' });
    }
  }

  // Fall through with the smallest attempt even if still over target;
  // the server-side check will surface a clear error if it's genuinely too large.
  const finalBlob: Blob | null = await new Promise((resolve) =>
    canvas.toBlob(resolve, 'image/jpeg', QUALITY_STEPS[QUALITY_STEPS.length - 1])
  );
  if (!finalBlob) return file;
  const newName = file.name.replace(/\.\w+$/, '') + '.jpg';
  return new File([finalBlob], newName, { type: 'image/jpeg' });
}
