-- Add stocks column if not exists (may already be there from initial schema)
-- Run this in your Supabase SQL Editor

-- Enable RLS (Row Level Security) - optional but recommended
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Allow public read of products (menu is public)
CREATE POLICY "Products are viewable by everyone" ON products
  FOR SELECT USING (true);

-- Allow admin full access (you'll secure this via service key in API routes)
CREATE POLICY "Admin can manage products" ON products
  FOR ALL USING (true);

CREATE POLICY "Admin can manage orders" ON orders
  FOR ALL USING (true);

-- Create a Supabase Storage bucket for menu images
-- Run this or do it in Supabase Dashboard > Storage > New Bucket
-- Bucket name: menu-images  (set to Public)

INSERT INTO products (name, price, price_medium, price_large, description, image, category, stocks, rating, availability) VALUES
('Fried Siomai', 20, 0, 0, 'Golden crispy fried siomai served with sweet chili sauce.', 'fried-siomai.jpg', 'Dumplings', 100, 5.0, 'Available'),
('Steamed Siomai', 20, 0, 0, 'Classic steamed pork siomai, served with soy sauce and calamansi.', 'steamed-siomai.jpg', 'Dumplings', 100, 5.0, 'Available'),
('Pork Lumpia', 30, 0, 0, 'Crispy golden pork lumpia served with sweet chili dip.', 'pork-lumpia.jpg', 'Spring Rolls', 80, 4.9, 'Available'),
('Dynamite Lumpia', 30, 0, 0, 'Spicy chili finger spring rolls — our bestselling snack!', 'dynamite-lumpia.jpg', 'Spring Rolls', 80, 4.9, 'Available'),
('Valenciana', 0, 120, 200, 'Classic Visayan rice dish with malagkit and variety of meats.', 'valenciana.jpg', 'Main Dish', 50, 4.8, 'Available'),
('Chicken Adobo', 0, 100, 180, 'Tender chicken slow-cooked in vinegar, soy sauce, and garlic.', 'chickenadobo.jpg', 'Main Dish', 50, 4.9, 'Available'),
('Bihon', 0, 100, 180, 'Classic Filipino rice noodles stir-fried with vegetables and meat.', 'bihon.jpg', 'Main Dish', 40, 4.7, 'Available'),
('Leche Flan', 60, 0, 0, 'Silky smooth Filipino caramel custard dessert.', 'lecheflan.jpg', 'Dessert', 30, 4.9, 'Available'),
('Graham Bar', 80, 0, 0, 'Chilled graham cracker dessert bar with cream and fruits.', 'graham-bar.jpg', 'Dessert', 20, 4.8, 'Available'),
('Iced Coffee', 45, 0, 0, 'Chilled brewed coffee with cream — the perfect afternoon drink.', 'iced-coffee.jpg', 'Drinks', 60, 4.8, 'Available'),
('Sago''t Gulaman', 25, 0, 0, 'Classic cold Filipino drink with sago pearls and gulaman.', '666.jpg', 'Drinks', 60, 4.7, 'Available'),
('Strawberry Shake', 55, 0, 0, 'Thick and refreshing strawberry shake made to order.', 'strawberry-shake.jpg', 'Drinks', 40, 4.8, 'Available');
