import fs from 'fs/promises';
import path from 'path';

const DB_FILE = path.join(process.cwd(), 'data', 'connections.json');

// Ensure data directory exists
async function init() {
  const dir = path.dirname(DB_FILE);
  try {
    await fs.access(dir);
  } catch {
    await fs.mkdir(dir, { recursive: true });
  }
}

export async function getConnections() {
  await init();
  try {
    const data = await fs.readFile(DB_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

export async function saveConnections(connections) {
  await init();
  await fs.writeFile(DB_FILE, JSON.stringify(connections, null, 2));
}

export async function getConnectionById(id) {
  const connections = await getConnections();
  return connections.find(c => c.id === id);
}
