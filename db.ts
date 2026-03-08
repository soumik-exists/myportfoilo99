import sqlite from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const dbPath = path.resolve('portfolio.db');
const db = sqlite(dbPath);

// Initialize database tables
export function initDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      password TEXT
    );

    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      description TEXT,
      category TEXT,
      imageUrl TEXT,
      link TEXT,
      displayOrder INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT
    );

    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      description TEXT,
      icon TEXT
    );

    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      clientName TEXT,
      clientRole TEXT,
      content TEXT,
      rating INTEGER,
      avatarUrl TEXT
    );
  `);

  // Default settings
  const defaultSettings = [
    ['site_name', 'Soumik Poddar'],
    ['tagline', 'Graphic Designer & Visual Artist'],
    ['bio', 'I am a passionate graphic designer from Dinajpur, Bangladesh, specializing in brand identity, marketing materials, and digital illustrations.'],
    ['profile_image', 'https://picsum.photos/seed/soumik/400/400'],
    ['site_logo', ''],
    ['font_english', 'Inter'],
    ['font_bangla', 'Hind Siliguri'],
    ['theme', 'dark'],
    ['whatsapp', '+1234567890'],
    ['facebook', 'https://facebook.com'],
    ['instagram', 'https://instagram.com'],
    ['behance', 'https://behance.net'],
    ['dribbble', 'https://dribbble.com'],
    ['location', 'Dinajpur, Bangladesh'],
    ['email', 'hello@soumik.com']
  ];

  const insertSetting = db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)');
  for (const [key, value] of defaultSettings) {
    insertSetting.run(key, value);
  }

  // Default projects
  const defaultProjects = [
    ['Sports Car Poster', 'A high-impact poster design featuring a sleek sports car with dynamic lighting and typography.', 'Print Design', 'https://picsum.photos/seed/car/800/1000', 'https://www.behance.net/gallery/244895517/Sports-Car-Poster'],
    ['Logo Design ~ Facebook Page', 'A professional logo design created for a Facebook business page, focusing on brand identity.', 'Logo Design', 'https://picsum.photos/seed/logo/800/1000', 'https://www.behance.net/gallery/242236525/Logo-Design-Facebook-Page'],
    ['T-shirt Design', 'Creative and trendy t-shirt design with unique illustrations and typography.', 'Apparel', 'https://picsum.photos/seed/tshirt/800/1000', 'https://www.behance.net/gallery/240496129/T-shirt-Design'],
    ['Saraswati Puja Banner', 'A vibrant and traditional banner design for the Saraswati Puja festival.', 'Event Design', 'https://picsum.photos/seed/banner1/800/1000', 'https://www.behance.net/gallery/241152625/Saraswati-Puja-Banner'],
    ['Invitation Card for Saraswati Puja', 'Elegant and culturally rich invitation card design for a religious event.', 'Print Design', 'https://picsum.photos/seed/invite/800/1000', 'https://www.behance.net/gallery/242017403/Invitation-Card-for-Saraswati-Puja'],
    ['An Puff Shop', 'Complete branding and visual assets for a local puff shop.', 'Branding', 'https://picsum.photos/seed/shop/800/1000', 'https://www.behance.net/gallery/225302621/An-Puff-Shop'],
    ['Music Video YouTube Thumbnail', 'Eye-catching YouTube thumbnail design for a music video to increase click-through rate.', 'Social Media', 'https://picsum.photos/seed/music/800/1000', 'https://www.behance.net/gallery/214911367/Music-Video-YouTube-Thumbnail'],
    ['Cash Memo (A4)', 'Professional and clean cash memo design for business transactions.', 'Print Design', 'https://picsum.photos/seed/memo/800/1000', 'https://www.behance.net/gallery/231421009/Cash-Memo-(A4)'],
    ['Coaching Center Banner', 'Informative and professional banner design for an educational coaching center.', 'Print Design', 'https://picsum.photos/seed/coaching/800/1000', 'https://www.behance.net/gallery/214911235/Coaching-Center-Banner']
  ];

  const insertProject = db.prepare('INSERT OR REPLACE INTO projects (title, description, category, imageUrl, link) VALUES (?, ?, ?, ?, ?)');
  const projectCount = db.prepare('SELECT COUNT(*) as count FROM projects').get() as { count: number };
  if (projectCount.count <= 5) { // If it's just the initial 5 projects, replace them
    db.prepare('DELETE FROM projects').run();
    for (const [title, desc, cat, img, link] of defaultProjects) {
      insertProject.run(title, desc, cat, img, link);
    }
  }

  // Default services
  const defaultServices = [
    ['Logo Design', 'Crafting unique and memorable brand marks.', 'PenTool'],
    ['Brand Identity', 'Complete visual systems for modern businesses.', 'Layers'],
    ['Social Media', 'Engaging content for all digital platforms.', 'Share2'],
    ['UI Design', 'Beautiful and functional digital interfaces.', 'Layout']
  ];

  const insertService = db.prepare('INSERT OR IGNORE INTO services (title, description, icon) VALUES (?, ?, ?)');
  const serviceCount = db.prepare('SELECT COUNT(*) as count FROM services').get() as { count: number };
  if (serviceCount.count === 0) {
    for (const [title, desc, icon] of defaultServices) {
      insertService.run(title, desc, icon);
    }
  }

  // Default reviews
  const defaultReviews = [
    ['Sarah Johnson', 'Creative Director, Studio Bloom', 'Working with Alex was a game-changer for our brand. The attention to detail and creative vision exceeded all our expectations.', 5, 'https://picsum.photos/seed/sarah/100/100'],
    ['Michael Chen', 'Founder, TechFlow', 'The logo and brand identity Alex created perfectly captured our company\'s essence. Professional, responsive, and incredibly talented.', 5, 'https://picsum.photos/seed/michael/100/100'],
    ['Emma Williams', 'Marketing Manager, EcoVibe', 'Alex has a unique ability to translate complex ideas into stunning visual designs. Our social media engagement has doubled since the rebrand.', 5, 'https://picsum.photos/seed/emma/100/100']
  ];

  const insertReview = db.prepare('INSERT OR IGNORE INTO reviews (clientName, clientRole, content, rating, avatarUrl) VALUES (?, ?, ?, ?, ?)');
  const reviewCount = db.prepare('SELECT COUNT(*) as count FROM reviews').get() as { count: number };
  if (reviewCount.count === 0) {
    for (const [name, role, content, rating, avatar] of defaultReviews) {
      insertReview.run(name, role, content, rating, avatar);
    }
  }
}

export default db;
