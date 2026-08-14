import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { createEducation } from '@/lib/cms';
import { educationSchema } from '@/lib/validation';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = educationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const id = await createEducation(parsed.data);

  revalidatePath('/');
  revalidatePath('/education');

  return NextResponse.json({ id }, { status: 201 });
}
