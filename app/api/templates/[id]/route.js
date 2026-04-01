import { NextResponse } from 'next/server';
import { getTemplateById } from '../../../../lib/db';

export async function GET(request, { params }) {
  try {
    const id = params.id;
    const template = await getTemplateById(id);
    
    if (!template) {
      return NextResponse.json({ error: 'Template not found' }, { status: 404 });
    }
    
    return NextResponse.json(template);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch template' }, { status: 500 });
  }
}
