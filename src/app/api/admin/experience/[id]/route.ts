import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { deleteExperience, updateExperience } from '@/lib/cms';
import { experienceSchema } from '@/lib/validation';

export const runtime = 'nodejs';

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: RouteContext) {
  const { id } = await params;
  const body = await req.json().catch(() => null);
  const parsed = experienceSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  await updateExperience(id, parsed.data);

  revalidatePath('/');
  revalidatePath('/experience');

  return NextResponse.json({ success: true });
}

export async function DELETE(_req: Request, { params }: RouteContext) {
  const { id } = await params;
  await deleteExperience(id);

  revalidatePath('/');
  revalidatePath('/experience');

  return NextResponse.json({ success: true });
}
