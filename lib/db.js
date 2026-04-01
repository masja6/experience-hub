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
          name: 'Flight Offer Banner v1',
          category: 'Flights',
          background_image_url: '',
          variables: ['name', 'origin', 'destination', 'discount'],
          layers: [
            { id: 'l1', type: 'text', content: 'Hi {{name}}', position: { x: 40, y: 80 }, style: { fontSize: '32px', color: '#ffffff', fontWeight: 'bold' } },
            { id: 'l2', type: 'text', content: '{{origin}} → {{destination}}', position: { x: 40, y: 140 }, style: { fontSize: '48px', color: '#ffcc00', fontWeight: 'bold' } },
            { id: 'l3', type: 'text', content: '₹{{discount}} OFF', position: { x: 40, y: 200 }, style: { fontSize: '40px', color: '#00ffcc', fontWeight: 'bold' } }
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
