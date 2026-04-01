import fs from 'fs/promises';
import path from 'path';

const dbPath = path.join(process.cwd(), '.data', 'assets.json');

// Initialize DB with comprehensive mock data
async function initDb() {
  try {
    await fs.mkdir(path.dirname(dbPath), { recursive: true });
    try {
      await fs.access(dbPath);
    } catch {
      const defaultAssets = [
        {
          id: '101',
          name: 'Diwali Festive Layout',
          type: 'photo',
          category: 'Backgrounds',
          tags: ['festive', 'diwali', 'sale', 'india'],
          url: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=800',
          versions: [
            { version: 1, url: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=800&auto=format', date: new Date(Date.now() - 86400000).toISOString() },
            { version: 2, url: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=800', date: new Date().toISOString() }
          ],
          usageMetrics: { journeys: 12, templates: 4 },
          uploadedAt: new Date(Date.now() - 186400000).toISOString(),
          author: 'Alice (Design)',
          status: 'Approved',
          dimensions: '4000x3000',
          fileSize: '4.2 MB',
          orientation: 'landscape',
          smartTags: ['celebration', 'cultural', 'lights', 'decoration']
        },
        {
          id: '102',
          name: 'MakeMyTrip Official Logo',
          type: 'logo',
          category: 'Brand',
          tags: ['logo', 'brand', 'primary'],
          url: 'https://promos.makemytrip.com/Growth/Images/B2C/2x/mmt_dt_top_icon.png',
          versions: [{ version: 1, url: 'https://promos.makemytrip.com/Growth/Images/B2C/2x/mmt_dt_top_icon.png', date: new Date().toISOString() }],
          usageMetrics: { journeys: 154, templates: 49 },
          uploadedAt: new Date(Date.now() - 586400000).toISOString(),
          author: 'Brand Team',
          status: 'Approved',
          dimensions: '800x800',
          fileSize: '150 KB',
          orientation: 'square',
          smartTags: ['logo', 'branding', 'vector', 'transparent']
        },
        {
          id: '103',
          name: 'Premium Resort Video Loop',
          type: 'video',
          category: 'Hotels',
          tags: ['resort', 'luxury', 'video', 'loop'],
          url: 'https://www.w3schools.com/html/mov_bbb.mp4',
          versions: [{ version: 1, url: 'https://www.w3schools.com/html/mov_bbb.mp4', date: new Date().toISOString() }],
          usageMetrics: { journeys: 3, templates: 0 },
          uploadedAt: new Date(Date.now() - 86400000).toISOString(),
          author: 'Bob (Video Prod)',
          status: 'Draft',
          dimensions: '1920x1080',
          fileSize: '15.6 MB',
          orientation: 'landscape',
          smartTags: ['nature', 'travel', 'luxury', 'vacation', 'resort']
        },
        {
          id: '104',
          name: 'Flight Offer Banner Template',
          type: 'template',
          category: 'Flights',
          tags: ['banner', 'flights', 'offer'],
          url: '',
          templateRefId: '1', 
          versions: [{ version: 1, date: new Date().toISOString() }],
          usageMetrics: { journeys: 25, templates: 0 },
          uploadedAt: new Date().toISOString(),
          author: 'System',
          status: 'Approved',
          dimensions: '800x400',
          fileSize: '45 KB',
          orientation: 'landscape',
          smartTags: ['template', 'dynamic', 'layout', 'promotion']
        }
      ];
      await fs.writeFile(dbPath, JSON.stringify(defaultAssets, null, 2));
    }
  } catch (error) {
    console.error('Failed to init mock assets db:', error);
  }
}

export async function getAssets(query = {}) {
  await initDb();
  let data = JSON.parse(await fs.readFile(dbPath, 'utf8'));
  
  if (query.type && query.type !== 'all') {
    data = data.filter(a => a.type === query.type);
  }
  if (query.search) {
    const s = query.search.toLowerCase();
    data = data.filter(a => a.name.toLowerCase().includes(s) || a.tags.some(t => t.includes(s)));
  }
  if (query.category && query.category !== 'all') {
    data = data.filter(a => a.category.toLowerCase() === query.category.toLowerCase());
  }
  if (query.status && query.status !== 'all') {
    data = data.filter(a => a.status.toLowerCase() === query.status.toLowerCase());
  }
  if (query.orientation && query.orientation !== 'all') {
    data = data.filter(a => a.orientation.toLowerCase() === query.orientation.toLowerCase());
  }
  
  // Sort logic
  if (query.sortBy === 'usage') {
    data.sort((a, b) => (b.usageMetrics.journeys + b.usageMetrics.templates) - (a.usageMetrics.journeys + a.usageMetrics.templates));
  } else if (query.sortBy === 'recent') {
    data.sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt));
  } else if (query.sortBy === 'name') {
    data.sort((a, b) => a.name.localeCompare(b.name));
  }
  
  return data;
}

export async function saveAsset(asset) {
  const assets = await getAssets();
  const newAsset = { 
    ...asset, 
    id: Date.now().toString(),
    versions: [{ version: 1, url: asset.url, date: new Date().toISOString() }],
    usageMetrics: { journeys: 0, templates: 0 },
    uploadedAt: new Date().toISOString(),
    author: 'Current User',
    status: 'Draft',
    dimensions: asset.dimensions || 'Unknown',
    fileSize: asset.fileSize || 'Unknown',
    orientation: asset.orientation || 'landscape',
    smartTags: []
  };
  assets.push(newAsset);
  await fs.writeFile(dbPath, JSON.stringify(assets, null, 2));
  return newAsset;
}

export async function updateAssetVersion(id, newUrl) {
  const assets = await getAssets();
  const idx = assets.findIndex(a => a.id === id);
  if (idx === -1) throw new Error('Asset not found');
  
  const currentAsset = assets[idx];
  const newVersionNum = currentAsset.versions.length + 1;
  currentAsset.versions.push({ version: newVersionNum, url: newUrl, date: new Date().toISOString() });
  currentAsset.url = newUrl;
  
  await fs.writeFile(dbPath, JSON.stringify(assets, null, 2));
  return currentAsset;
}
