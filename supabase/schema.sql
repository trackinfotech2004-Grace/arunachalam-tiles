-- Sri Arunachala Tiles & Ceramics - Supabase PostgreSQL Schema

create extension if not exists "pgcrypto";

-- Products Table
create table if not exists products (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  category text not null check (category in ('Granite', 'Tiles', 'Marble', 'Quartz', 'Adhesives')),
  sub_category text,
  color text,
  finish text,
  size text not null,
  thickness text default '18mm',
  usage_area text not null,
  price text default 'Ask for price',
  brand text default 'Sri Arunachala',
  image_url text,
  description text,
  is_featured boolean default false,
  created_at timestamp with time zone default now()
);

-- Gallery / Projects Table
create table if not exists gallery_projects (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  type text not null check (type in ('Residential', 'Commercial', 'Kitchen', 'Flooring', 'Bathroom')),
  location text,
  image_url text,
  description text,
  created_at timestamp with time zone default now()
);

-- Enquiries / Quotes Table
create table if not exists enquiries (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  phone text not null,
  email text,
  product_type text,
  area_sqft text,
  location text,
  budget text,
  message text,
  status text default 'New' check (status in ('New', 'Contacted', 'Quoted', 'Closed')),
  created_at timestamp with time zone default now()
);

-- Site Settings Table
create table if not exists site_settings (
  id int primary key default 1,
  business_name text default 'Sri Arunachala Tiles & Ceramics',
  phone text default '+91 98765 43210',
  whatsapp text default '919876543210',
  email text default 'info@sriarunachalatiles.com',
  address text default 'Main Road, Tiruvannamalai, Tamil Nadu 606601',
  working_hours text default 'Mon - Sat: 9:00 AM - 8:00 PM | Sun: 10:00 AM - 2:00 PM',
  hero_title text default 'Elevate Every Space With Timeless Stone & Tiles',
  hero_subtitle text default 'Premium granite, vitrified tiles, ceramic wall tiles, and expert installation across Tamil Nadu.'
);

insert into site_settings (id) values (1) on conflict (id) do nothing;

-- Seed Sample Products
insert into products (name, category, sub_category, color, finish, size, thickness, usage_area, price, brand, image_url, description, is_featured)
values
('Absolute Black Granite', 'Granite', 'Countertop', 'Black', 'Polished', 'Custom Slab', '20mm', 'Kitchen, Staircase', '₹180 - ₹240 / sq.ft', 'Arunachala Select', 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80', 'Rich jet-black natural granite ideal for luxury kitchen countertops and staircases.', true),
('Kashmir White Granite', 'Granite', 'Flooring', 'White', 'Polished', 'Custom Slab', '18mm', 'Kitchen, Living Room', '₹145 - ₹195 / sq.ft', 'Arunachala Select', 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80', 'Elegant white granite speckled with subtle grey and burgundy minerals.', true),
('Statuario Vitrified Tile', 'Tiles', 'Vitrified', 'White', 'Glossy', '600x1200 mm (2x4 ft)', '9mm', 'Living Room, Commercial', '₹65 - ₹95 / sq.ft', 'Kajaria', 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=800&q=80', 'Large-format marble-look glazed vitrified tile for seamless modern floors.', true),
('Matte Slate Parking Tile', 'Tiles', 'Parking', 'Grey', 'Matte', '400x400 mm', '12mm', 'Outdoor, Parking', '₹42 - ₹58 / sq.ft', 'Somany', 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80', 'Heavy-duty anti-skid outdoor and parking tile engineered for high load.', false),
('Royal Indigo Accent Wall Tile', 'Tiles', 'Wall', 'Blue', 'Glossy', '300x600 mm (1x2 ft)', '8mm', 'Bathroom, Kitchen', '₹52 - ₹70 / sq.ft', 'Johnson', 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80', 'Designer ceramic wall tile with water-resistant glazed finish.', true),
('Tan Brown Granite', 'Granite', 'Countertop', 'Brown', 'Leathered', 'Custom Slab', '20mm', 'Kitchen, Outdoor', '₹130 - ₹175 / sq.ft', 'Arunachala Select', 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80', 'Durable brown crystalline granite popular for Indian kitchens.', false);

-- Seed Sample Gallery Projects
insert into gallery_projects (title, type, location, image_url, description)
values
('Modern Modular Kitchen Granite', 'Kitchen', 'Tiruvannamalai', 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&q=80', 'Absolute Black Granite countertop with chamfered edge polishing.'),
('Luxury Villa Living Flooring', 'Flooring', 'Vellore', 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80', 'Seamless 600x1200mm Statuario vitrified tile installation across 2,400 sq.ft.'),
('Boutique Hotel Lobby', 'Commercial', 'Salem', 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80', 'High-gloss double-charged vitrified flooring with granite border inlay.'),
('Contemporary Master Bath', 'Bathroom', 'Tiruvannamalai', 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80', 'Anti-skid floor tiles paired with full-height ceramic wall cladding.');
