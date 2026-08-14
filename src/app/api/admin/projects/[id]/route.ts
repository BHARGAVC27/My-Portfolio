import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { deleteProject, updateProject } from '@/lib/cms';
import { projectSchema } from '@/lib/validation';

export const runtime = 'nodejs';

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: RouteContext) {
  const { id } = await params;
  const body = await req.json().catch(() => null);
  const parsed = projectSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  await updateProject(id, parsed.data);

  revalidatePath('/');
  revalidatePath('/projects');
  revalidatePath(`/projects/${id}`);

  return NextResponse.json({ success: true });
}

export async function DELETE(_req: Request, { params }: RouteContext) {
  const { id } = await params;
  await deleteProject(id);

  revalidatePath('/');
  revalidatePath('/projects');
  revalidatePath(`/projects/${id}`);

  return NextResponse.json({ success: true });
}
