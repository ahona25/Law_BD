import fs from 'fs';
import path from 'path';
import { complete30Laws } from '../data/all30LawsData.js';

// Load existing database
const dbPath = path.resolve('backend/data/database.json');
const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));

console.log('Current laws in database:', db.laws?.length || 0);

// Assign 30 laws to database
db.laws = complete30Laws;

fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), 'utf8');

console.log(`✅ Successfully saved ${complete30Laws.length} comprehensive laws for ALL 30 Legal Domains to ${dbPath}!`);
