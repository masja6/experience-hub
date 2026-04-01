import { NextResponse } from 'next/server';
import { getAssets, saveAsset, updateAssetVersion } from '../../../lib/assetsDb';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = {
      type: searchParams.get('type') || 'all',
      search: searchParams.get('search') || '',
      category: searchParams.get('category') || 'all',
      status: searchParams.get('status') || 'all',
      orientation: searchParams.get('orientation') || 'all',
      sortBy: searchParams.get('sortBy') || 'recent'
    };
    
    const assets = await getAssets(query);
    return NextResponse.json(assets);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch assets' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const data = await request.json();
    
    if (data.action === 'version_update') {
      const updated = await updateAssetVersion(data.id, data.newUrl);
      return NextResponse.json(updated, { status: 200 });
    }
    
    // Expand to handle bulk deletions later if needed
    if (data.action === 'delete_bulk') {
      // implementation omitted for POC scope
      return NextResponse.json({ success: true }, { status: 200 });
    }
    
    const saved = await saveAsset(data);
    return NextResponse.json(saved, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process asset request' }, { status: 500 });
  }
}
