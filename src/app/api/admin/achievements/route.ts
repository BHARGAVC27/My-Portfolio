import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { createAchievement } from '@/lib/cms';
import { achievementSchema } from '@/lib/validation';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = achievementSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const id = await createAchievement(parsed.data);

  revalidatePath('/');

  return NextResponse.json({ id }, { status: 201 });
}
