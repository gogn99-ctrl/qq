import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET() {
  const db = getDb();
  const ideas = db.prepare('SELECT * FROM ideas ORDER BY created_at DESC').all();
  return NextResponse.json(ideas);
}

export async function POST(req: Request) {
  const body = await req.json();
  const { title, description, priority } = body;

  if (!title?.trim()) {
    return NextResponse.json({ error: '제목은 필수입니다.' }, { status: 400 });
  }

  const db = getDb();
  const result = db
    .prepare('INSERT INTO ideas (title, description, priority) VALUES (?, ?, ?)')
    .run(title.trim(), description?.trim() ?? '', priority ?? 'medium');

  const idea = db.prepare('SELECT * FROM ideas WHERE id = ?').get(result.lastInsertRowid);
  return NextResponse.json(idea, { status: 201 });
}
