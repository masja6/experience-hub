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
          name: 'Goa Premium Homestay BG',
          type: 'photo',
          category: 'Homestays',
          tags: ['goa', 'villa', 'homestay', 'pool'],
          url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800',
          versions: [
            { version: 1, url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800', date: new Date().toISOString() }
          ],
          usageMetrics: { journeys: 45, templates: 12 },
          uploadedAt: new Date(Date.now() - 186400000).toISOString(),
          author: 'Content Team',
          status: 'Approved',
          dimensions: '4000x3000',
          fileSize: '3.1 MB',
          orientation: 'landscape',
          smartTags: ['property', 'luxury', 'vacation', 'villa'],
          tier: 'Master',
          parentId: null
        },
        {
          id: '102',
          name: 'MakeMyTrip Official Logo',
          type: 'logo',
          category: 'Brand',
          tags: ['logo', 'mmt', 'primary'],
          url: 'https://images.unsplash.com/photo-1620288627223-53302f4e8c74?q=80&w=800',
          versions: [{ version: 1, url: 'https://images.unsplash.com/photo-1620288627223-53302f4e8c74?q=80&w=800', date: new Date().toISOString() }],
          usageMetrics: { journeys: 890, templates: 154 },
          uploadedAt: new Date(Date.now() - 586400000).toISOString(),
          author: 'Brand Team',
          status: 'Approved',
          dimensions: '800x800',
          fileSize: '150 KB',
          orientation: 'square',
          smartTags: ['logo', 'branding', 'mmt', 'transparent']
        },
        {
          id: '103',
          name: 'Maldives Overwater Bungalow Video',
          type: 'video',
          category: 'Holiday Packages',
          tags: ['maldives', 'honeymoon', 'video', 'ocean'],
          url: 'https://www.w3schools.com/html/mov_bbb.mp4',
          versions: [{ version: 1, url: 'https://www.w3schools.com/html/mov_bbb.mp4', date: new Date().toISOString() }],
          usageMetrics: { journeys: 18, templates: 2 },
          uploadedAt: new Date(Date.now() - 86400000).toISOString(),
          author: 'Video Desk',
          status: 'Draft',
          dimensions: '1920x1080',
          fileSize: '15.6 MB',
          orientation: 'landscape',
          smartTags: ['beach', 'travel', 'luxury', 'honeymoon']
        },
        {
          id: '104',
          name: 'Domestic Flights Flash Sale Layout',
          type: 'template',
          category: 'Flights',
          tags: ['banner', 'flights', 'sale', 'domestic'],
          url: '',
          templateRefId: '1', 
          versions: [{ version: 1, date: new Date().toISOString() }],
          usageMetrics: { journeys: 120, templates: 0 },
          uploadedAt: new Date().toISOString(),
          author: 'System',
          status: 'Approved',
          dimensions: '800x400',
          fileSize: '45 KB',
          orientation: 'landscape',
          smartTags: ['sale', 'dynamic', 'flights', 'promotion'],
          tier: 'Master',
          parentId: null
        },
        {
          id: '105',
          name: 'Flights Sale (1:1 Insta) - Mumbai',
          type: 'photo',
          category: 'Flights',
          tags: ['banner', 'flights', 'sale', 'domestic', 'mumbai', 'variant'],
          url: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?q=80&w=800',
          versions: [{ version: 1, url: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?q=80&w=800', date: new Date().toISOString() }],
          usageMetrics: { journeys: 12, templates: 0 },
          uploadedAt: new Date().toISOString(),
          author: 'AI Orchestrator',
          status: 'Approved',
          dimensions: '1080x1080',
          fileSize: '820 KB',
          orientation: 'square',
          smartTags: ['mumbai', 'gateway', 'sale'],
          tier: 'Variant',
          parentId: '104'
        },
        {
          id: '106',
          name: 'Flights Sale (9:16 Story) - Goa',
          type: 'photo',
          category: 'Flights',
          tags: ['banner', 'flights', 'sale', 'domestic', 'goa', 'variant'],
          url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800',
          versions: [{ version: 1, url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800', date: new Date().toISOString() }],
          usageMetrics: { journeys: 4, templates: 0 },
          uploadedAt: new Date().toISOString(),
          author: 'AI Orchestrator',
          status: 'Draft',
          dimensions: '1080x1920',
          fileSize: '1.1 MB',
          orientation: 'portrait',
          smartTags: ['beach', 'goa', 'sale'],
          tier: 'Variant',
          parentId: '104'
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
  
  // PRD Rule: Hide variants from flat views by default
  if (!query.includeVariants) {
    data = data.filter(a => a.tier !== 'Variant');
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
    smartTags: [],
    tier: asset.tier || 'Flat',
    parentId: asset.parentId || null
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
