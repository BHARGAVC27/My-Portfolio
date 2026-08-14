import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { deleteAchievement, updateAchievement } from '@/lib/cms';
import { achievementSchema } from '@/lib/validation';

export const runtime = 'nodejs';

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: RouteContext) {
  const { id } = await params;
  const body = await req.json().catch(() => null);
  const parsed = achievementSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  await updateAchievement(id, parsed.data);

  revalidatePath('/');

  return NextResponse.json({ success: true });
}

export async function DELETE(_req: Request, { params }: RouteContext) {
  const { id } = await params;
  await deleteAchievement(id);

  revalidatePath('/');

  return NextResponse.json({ success: true });
}
