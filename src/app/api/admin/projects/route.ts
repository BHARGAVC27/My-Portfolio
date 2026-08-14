import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { createProject } from '@/lib/cms';
import { projectSchema } from '@/lib/validation';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = projectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const id = await createProject(parsed.data);

  revalidatePath('/');
  revalidatePath('/projects');

  return NextResponse.json({ id }, { status: 201 });
}
