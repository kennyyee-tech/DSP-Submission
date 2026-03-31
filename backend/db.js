const Database = require('better-sqlite3')
const path = require('path')

const DB_PATH = path.join(__dirname, 'dsp_orders.db')
const db = new Database(DB_PATH)

// Enable WAL for better performance
db.pragma('journal_mode = WAL')

// Create orders table
db.exec(`
  CREATE TABLE IF NOT EXISTS dsp_orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id TEXT UNIQUE NOT NULL,
    business_name TEXT NOT NULL,
    uen TEXT NOT NULL,
    industry TEXT,
    address TEXT,
    current_website TEXT,
    reference_website TEXT,
    primary_contact_name TEXT,
    primary_contact_designation TEXT,
    email TEXT,
    phone TEXT,
    alt_contact_name TEXT,
    alt_contact_phone TEXT,
    alt_contact_email TEXT,
    plan TEXT DEFAULT 'Core',
    logo_url TEXT,
    font_url TEXT,
    brand_guidelines_url TEXT,
    brand_colors TEXT,
    primary_color_hex TEXT,
    secondary_color_hex TEXT,
    website_vibes TEXT,
    hero_headline TEXT,
    hero_subtext TEXT,
    tagline TEXT,
    products TEXT,
    gallery_images TEXT,
    testimonials TEXT,
    social_links TEXT,
    operating_hours TEXT,
    cta_type TEXT,
    pages_selected TEXT,
    contact_email_integration INTEGER DEFAULT 0,
    contact_email_address TEXT,
    contact_whatsapp INTEGER DEFAULT 0,
    contact_whatsapp_number TEXT,
    feedback_channel TEXT,
    status TEXT DEFAULT 'pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`)

module.exports = db
