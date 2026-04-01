import { NextResponse } from 'next/server';
import { getTemplates, saveTemplate } from '../../../lib/db';

export async function GET() {
  try {
    const templates = await getTemplates();
    return NextResponse.json(templates);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch templates' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const template = await request.json();
    const saved = await saveTemplate(template);
    return NextResponse.json(saved, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save template' }, { status: 500 });
  }
}
