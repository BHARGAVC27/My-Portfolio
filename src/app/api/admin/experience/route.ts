import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { createExperience } from '@/lib/cms';
import { experienceSchema } from '@/lib/validation';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = experienceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const id = await createExperience(parsed.data);

  revalidatePath('/');
  revalidatePath('/experience');

  return NextResponse.json({ id }, { status: 201 });
}
