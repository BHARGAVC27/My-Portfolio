import { randomUUID } from 'crypto';
import { NextResponse } from 'next/server';
import { uploadImage } from '@/lib/blob';

export const runtime = 'nodejs';

const MAX_FILE_SIZE = 4 * 1024 * 1024; // 4MB

export async function POST(req: Request) {
  const formData = await req.formData().catch(() => null);
  const file = formData?.get('file');

  if (!file || !(file instanceof File)) {
    return NextResponse.json({ error: 'No file provided.' }, { status: 400 });
  }
  if (!file.type.startsWith('image/')) {
    return NextResponse.json({ error: 'File must be an image.' }, { status: 400 });
  }
  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json({ error: 'Image must be 4MB or smaller.' }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const extension = file.name.includes('.') ? file.name.split('.').pop() : 'jpg';
  const filename = `${randomUUID()}.${extension}`;

  const url = await uploadImage(buffer, filename, file.type);

  return NextResponse.json({ url });
}
