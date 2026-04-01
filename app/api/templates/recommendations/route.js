import { NextResponse } from 'next/server';
import { getTemplates } from '../../../../lib/db';

export async function POST(request) {
  try {
    const { context } = await request.json(); // e.g. { lob: 'flights', channel: 'whatsapp' }
    const templates = await getTemplates();

    // Mock AI Scoring Logic: Assign relevance scores based on contextual keywords
    const ranked = templates.map(t => {
      let score = 40 + Math.floor(Math.random() * 20); // base score between 40-60
      
      const tstr = `${t.name} ${t.category}`.toLowerCase();
      const lob = (context?.lob || '').toLowerCase();
      const channel = (context?.channel || '').toLowerCase();

      if (lob && tstr.includes(lob)) score += 35;
      if (channel && tstr.includes(channel)) score += 15;

      return {
        ...t,
        matchScore: score > 98 ? 98 : score // clamp to 98% for realism
      };
    });

    // Sort descending by match score
    ranked.sort((a, b) => b.matchScore - a.matchScore);

    return NextResponse.json({ recommendations: ranked });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to generate recommendations' }, { status: 500 });
  }
}
