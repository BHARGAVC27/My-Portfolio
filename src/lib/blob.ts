import 'server-only';
import { put } from '@vercel/blob';

export async function uploadImage(
  buffer: Buffer,
  filename: string,
  contentType: string
): Promise<string> {
  const blob = await put(`projects/${filename}`, buffer, {
    access: 'public',
    contentType,
  });
  return blob.url;
}
