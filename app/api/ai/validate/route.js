import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { prompt, template, mapping } = await request.json();
    const warnings = [];

    // 1. Contrast Check: Semantic evaluation of prompt vs default template context
    if (prompt) {
      const p = prompt.toLowerCase();
      // Heuristic: If prompt dictates a bright image, white default text will be unreadable
      if (p.includes('bright') || p.includes('sun') || p.includes('white') || p.includes('daylight') || p.includes('light')) {
        warnings.push({
          type: 'contrast',
          message: "Aesthetic Conflict: White template text may be unreadable against this bright background.",
          suggestion: "Append 'with a dark vignette' or 'moody lighting'"
        });
      }
    }

    // 2. Brand Guidelines Check (Copy / Text Length Limits)
    if (mapping) {
      Object.keys(mapping).forEach(key => {
        const val = mapping[key];
        // If it's a static value (doesn't start with $ JSONPath) check absolute length limits
        if (val && !val.startsWith('$') && val.length > 15) {
           warnings.push({
             type: 'brand',
             message: `Brand Safety: Variable '{{${key}}}' exceeds copy limits (15 chars) and may cause ugly line-breaks or overflow.`,
             suggestion: `Shorten the '{{${key}}}' value to fit gracefully in the design.`
           });
        }
      });
    }

    return NextResponse.json({
      isValid: warnings.length === 0,
      warnings
    });
  } catch (error) {
    return NextResponse.json({ error: 'Validation failed' }, { status: 500 });
  }
}
