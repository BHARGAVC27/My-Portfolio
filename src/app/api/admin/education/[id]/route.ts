import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { deleteEducation, updateEducation } from '@/lib/cms';
import { educationSchema } from '@/lib/validation';

export const runtime = 'nodejs';

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: RouteContext) {
  const { id } = await params;
  const body = await req.json().catch(() => null);
  const parsed = educationSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  await updateEducation(id, parsed.data);

  revalidatePath('/');
  revalidatePath('/education');

  return NextResponse.json({ success: true });
}

export async function DELETE(_req: Request, { params }: RouteContext) {
  const { id } = await params;
  await deleteEducation(id);

  revalidatePath('/');
  revalidatePath('/education');

  return NextResponse.json({ success: true });
}
