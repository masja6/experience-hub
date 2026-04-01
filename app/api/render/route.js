import { NextResponse } from 'next/server';
import { getTemplateById } from '../../../lib/db';

async function toBase64(url) {
  if (!url || typeof url !== 'string' || !url.startsWith('http')) return url;
  try {
    const resp = await fetch(url);
    const arrayBuffer = await resp.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const mimeType = resp.headers.get('content-type') || 'image/jpeg';
    return `data:${mimeType};base64,${buffer.toString('base64')}`;
  } catch (e) {
    console.error('Failed to convert image to base64:', url, e);
    return url;
  }
}

export async function POST(request) {
  try {
    const { template_id, variables } = await request.json();
    const template = await getTemplateById(template_id);
    
    if (!template) {
      return NextResponse.json({ error: 'Template not found' }, { status: 404 });
    }

    let svgContent = `<svg width="800" height="400" xmlns="http://www.w3.org/2000/svg">`;
    svgContent += `<rect width="100%" height="100%" fill="#1a1a2e" rx="16" />`;
    
    const bgUrl = variables?.backgroundUrl || template?.background_image_url;
    const bgBase64 = await toBase64(bgUrl);
    
    if (bgBase64) {
      svgContent += `<image href="${bgBase64}" x="0" y="0" width="800" height="400" preserveAspectRatio="xMidYMid slice" opacity="0.6" />`;
    } else {
      svgContent += `<pattern id="pattern-circles" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2" fill="#303050" /></pattern>`;
      svgContent += `<rect width="100%" height="100%" fill="url(#pattern-circles)" />`;
    }

    for (const layer of (template.layers || [])) {
      const x = layer.position?.x || 0;
      const y = layer.position?.y || 0;

      if (layer.type === 'image') {
        const w = layer.style?.width || '100';
        const h = layer.style?.height || '100';
        const url = layer.content || '';
        const imgBase64 = await toBase64(url);
        svgContent += `<image href="${imgBase64}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" />`;
      } 
      else if (layer.type === 'shape') {
        const w = layer.style?.width || '100';
        const h = layer.style?.height || '100';
        const color = layer.style?.color || 'rgba(0,0,0,0.5)';
        const rx = layer.style?.borderRadius || '0';
        svgContent += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}" rx="${rx}" />`;
      } 
      else {
        let text = layer.content || '';
        if (variables) {
          Object.keys(variables).forEach(key => {
            text = text.replace(new RegExp(`{{${key}}}`, 'g'), variables[key]);
          });
        }
        const fontSize = layer.style?.fontSize || '24px';
        const color = layer.style?.color || '#ffffff';
        const weight = layer.style?.fontWeight || 'normal';
        
        svgContent += `<text x="${x}" y="${y}" fill="${color}" font-family="system-ui, sans-serif" font-weight="${weight}" font-size="${fontSize}">${text}</text>`;
      }
    }

    svgContent += `</svg>`;
    const dataUrl = `data:image/svg+xml;base64,${Buffer.from(svgContent).toString('base64')}`;

    return NextResponse.json({ image_url: dataUrl });
  } catch (error) {
    console.error('Render error:', error);
    return NextResponse.json({ error: 'Failed to render creative' }, { status: 500 });
  }
}
