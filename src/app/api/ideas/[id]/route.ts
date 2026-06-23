import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

type Params = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Params) {
  const { id } = await params;
  const body = await req.json();
  const db = getDb();

  const fields: string[] = [];
  const values: unknown[] = [];

  if (body.status !== undefined) { fields.push('status = ?'); values.push(body.status); }
  if (body.priority !== undefined) { fields.push('priority = ?'); values.push(body.priority); }
  if (body.title !== undefined) { fields.push('title = ?'); values.push(body.title); }
  if (body.description !== undefined) { fields.push('description = ?'); values.push(body.description); }

  if (fields.length === 0) {
    return NextResponse.json({ error: '변경할 필드가 없습니다.' }, { status: 400 });
  }

  fields.push("updated_at = datetime('now','localtime')");
  values.push(id);

  db.prepare(`UPDATE ideas SET ${fields.join(', ')} WHERE id = ?`).run(...values);
  const idea = db.prepare('SELECT * FROM ideas WHERE id = ?').get(id);

  if (!idea) return NextResponse.json({ error: '찾을 수 없습니다.' }, { status: 404 });
  return NextResponse.json(idea);
}

export async function DELETE(_req: Request, { params }: Params) {
  const { id } = await params;
  const db = getDb();
  db.prepare('DELETE FROM ideas WHERE id = ?').run(id);
  return NextResponse.json({ success: true });
}
