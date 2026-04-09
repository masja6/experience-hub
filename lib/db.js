import fs from 'fs/promises';
import path from 'path';

const dbPath = path.join(process.cwd(), '.data', 'templates.json');

// Initialize DB
async function initDb() {
  try {
    await fs.mkdir(path.dirname(dbPath), { recursive: true });
    try {
      await fs.access(dbPath);
    } catch {
      // Seed with some default data for immediate testing
      const defaultTemplates = [
        {
          id: '1',
          name: 'Domestic Flights Flash Sale',
          category: 'Flights',
          background_image_url: '',
          variables: ['username', 'origin', 'destination', 'discountAmt'],
          layers: [
            { id: 'l1', type: 'text', content: 'Ready to fly, {{username}}?', position: { x: 40, y: 60 }, style: { fontSize: '28px', color: '#ffffff', fontWeight: 'bold' } },
            { id: 'l2', type: 'text', content: '{{origin}} ✈️ {{destination}}', position: { x: 40, y: 120 }, style: { fontSize: '42px', color: '#f1c40f', fontWeight: 'bold' } },
            { id: 'l3', type: 'text', content: 'Flat ₹{{discountAmt}} OFF applied!', position: { x: 40, y: 180 }, style: { fontSize: '24px', color: '#ffffff', fontWeight: 'normal' } },
            { id: 'l4', type: 'image', content: 'https://promos.makemytrip.com/Growth/Images/B2C/2x/mmt_dt_top_icon.png', position: { x: 650, y: 40 }, style: { width: 80, height: 80 } }
          ]
        }
      ];
      await fs.writeFile(dbPath, JSON.stringify(defaultTemplates, null, 2));
    }
  } catch (error) {
    console.error('Failed to init mock db:', error);
  }
}

export async function getTemplates() {
  await initDb();
  const data = await fs.readFile(dbPath, 'utf8');
  return JSON.parse(data);
}

export async function saveTemplate(template) {
  const templates = await getTemplates();
  const newTemplate = { ...template, id: Date.now().toString() };
  templates.push(newTemplate);
  await fs.writeFile(dbPath, JSON.stringify(templates, null, 2));
  return newTemplate;
}

export async function getTemplateById(id) {
  const templates = await getTemplates();
  return templates.find(t => t.id === id);
}
