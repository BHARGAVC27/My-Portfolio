import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { updateAboutSettings } from '@/lib/cms';
import { aboutSchema } from '@/lib/validation';

export const runtime = 'nodejs';

export async function PATCH(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = aboutSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  await updateAboutSettings(parsed.data);

  revalidatePath('/');

  return NextResponse.json({ success: true });
}
