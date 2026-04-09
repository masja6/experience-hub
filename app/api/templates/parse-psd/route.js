import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const formData = await req.formData();
    const file = formData.get('file');

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    if (!file.name.toLowerCase().endsWith('.psd')) {
      return NextResponse.json({ error: 'File must be a Photoshop (.psd) document' }, { status: 400 });
    }

    // SIMULATED PSD PARSER
    // In a real MVP, this would run simple-psd or ag-psd WASM binding to extract layer buffers and text data.
    // Here we simulate the extraction response:
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate processing delay

    const isCampaign = file.name.toLowerCase().includes('campaign');
    const isPromo = file.name.toLowerCase().includes('promo');

    const simulatedLayers = [
      {
        id: `layer_bg_${Date.now()}`,
        type: 'image',
        name: 'Background Art',
        content: 'https://images.unsplash.com/photo-1499678329028-101435549a4e',
        position: { x: 0, y: 0 },
        style: { width: 800, height: 400 }
      },
      {
        id: `layer_text_title_${Date.now()}`,
        type: 'text',
        name: 'H1 Title',
        content: isPromo ? 'Flash Sale: Up to {{discount}} Off' : 'Explore {{destination}} Today!',
        position: { x: 50, y: 50 },
        style: { fontSize: '42px', color: '#ffffff', fontWeight: 'bold' }
      },
      {
        id: `layer_shape_${Date.now()}`,
        type: 'shape',
        name: 'CTA Button',
        content: '',
        position: { x: 50, y: 300 },
        style: { width: 180, height: 50, color: '#e74c3c', borderRadius: '25px' }
      },
      {
        id: `layer_text_cta_${Date.now()}`,
        type: 'text',
        name: 'CTA Text',
        content: 'Book Now',
        position: { x: 90, y: 312 },
        style: { fontSize: '18px', color: '#ffffff', fontWeight: 'bold' }
      }
    ];

    const variables = isPromo ? ['discount'] : ['destination'];

    const mockExtractedTemplate = {
      id: `template_psd_${Date.now()}`,
      name: file.name.replace('.psd', ' (Parsed)'),
      description: 'Auto-converted from PSD upload.',
      background_image_url: '',
      layers: simulatedLayers,
      variables: variables,
      sourcePsd: file.name
    };

    return NextResponse.json({
      success: true,
      message: 'PSD parsed and layers extracted successfully.',
      metadata: {
        fileSize: file.size,
        colorProfile: 'sRGB',
        dimensions: '800x400',
        layerCount: simulatedLayers.length
      },
      template: mockExtractedTemplate
    });

  } catch (error) {
    console.error('PSD Parse Error:', error);
    return NextResponse.json({ error: 'Failed to process PSD file' }, { status: 500 });
  }
}
