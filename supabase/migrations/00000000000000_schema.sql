-- Supabase Migration: Lokaparo E-Commerce Schema
-- Includes tables, RLS policies, indexes, triggers, and functions.

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==========================================
-- ENUMS
-- ==========================================
CREATE TYPE user_role AS ENUM ('customer', 'admin');
CREATE TYPE product_status AS ENUM ('draft', 'active');
CREATE TYPE payment_status AS ENUM ('pending', 'paid', 'failed', 'refunded');
CREATE TYPE fulfillment_status AS ENUM ('pending', 'processing', 'shipped', 'delivered', 'cancelled');
CREATE TYPE coupon_type AS ENUM ('percentage', 'fixed');

-- ==========================================
-- TABLES
-- ==========================================

-- 1. Profiles
CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT,
    phone TEXT,
    avatar_url TEXT,
    role user_role DEFAULT 'customer' NOT NULL,
    measurements JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Site Settings (Single row table)
CREATE TABLE site_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    site_name TEXT DEFAULT 'Lokaparo',
    assamese_site_name TEXT DEFAULT 'লোকাপাৰো',
    tagline TEXT DEFAULT 'From Assam’s Heart to Your Heritage',
    logo_url TEXT,
    logo_inverted_url TEXT,
    favicon_url TEXT,
    contact_email TEXT,
    contact_phone TEXT,
    whatsapp_number TEXT,
    business_address TEXT,
    currency_code TEXT DEFAULT 'INR',
    currency_symbol TEXT DEFAULT '₹',
    gst_rate NUMERIC DEFAULT 5.0,
    gst_inclusive BOOLEAN DEFAULT false,
    announcement_bar_active BOOLEAN DEFAULT false,
    announcement_bar_text TEXT,
    announcement_bar_link TEXT,
    announcement_bar_color TEXT DEFAULT '#C0392B',
    social_instagram TEXT,
    social_facebook TEXT,
    social_youtube TEXT,
    social_pinterest TEXT,
    gi_badge_active BOOLEAN DEFAULT false,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Initialize default site settings
INSERT INTO site_settings (id) VALUES (uuid_generate_v4());

-- 3. SEO Settings (Single row table)
CREATE TABLE seo_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    meta_title_template TEXT DEFAULT '%s | Lokaparo',
    default_meta_description TEXT,
    og_default_image_url TEXT,
    ga_tracking_id TEXT,
    fb_pixel_id TEXT,
    search_console_meta TEXT,
    robots_txt TEXT,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO seo_settings (id) VALUES (uuid_generate_v4());

-- 4. Page SEO
CREATE TABLE page_seo (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    page_slug TEXT UNIQUE NOT NULL,
    meta_title TEXT,
    meta_description TEXT,
    og_image_url TEXT
);

-- 5. Categories
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    assamese_name TEXT,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    image_url TEXT,
    parent_id UUID REFERENCES categories(id) ON DELETE SET NULL,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Artisans
CREATE TABLE artisans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    assamese_name TEXT,
    photo_url TEXT,
    craft_specialty TEXT,
    region TEXT,
    years_experience INTEGER,
    short_bio TEXT,
    long_story TEXT,
    instagram_handle TEXT,
    is_featured BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Products
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    assamese_title TEXT,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
    material TEXT,
    craft_type TEXT,
    origin_region TEXT,
    gi_certified BOOLEAN DEFAULT false,
    care_instructions TEXT[],
    price NUMERIC NOT NULL,
    sale_price NUMERIC,
    sale_start TIMESTAMPTZ,
    sale_end TIMESTAMPTZ,
    sku TEXT UNIQUE NOT NULL,
    stock_quantity INTEGER DEFAULT 0,
    track_inventory BOOLEAN DEFAULT true,
    allow_backorders BOOLEAN DEFAULT false,
    status product_status DEFAULT 'draft' NOT NULL,
    meta_title TEXT,
    meta_description TEXT,
    og_image_url TEXT,
    tags TEXT[],
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Product Artisans (Junction)
CREATE TABLE product_artisans (
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    artisan_id UUID REFERENCES artisans(id) ON DELETE CASCADE,
    PRIMARY KEY (product_id, artisan_id)
);

-- 9. Product Images
CREATE TABLE product_images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0,
    alt_text TEXT
);

-- 10. Product Options
CREATE TABLE product_options (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0
);

-- 11. Product Option Values
CREATE TABLE product_option_values (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    option_id UUID REFERENCES product_options(id) ON DELETE CASCADE,
    value TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0
);

-- 12. Product Variants
CREATE TABLE product_variants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    sku TEXT UNIQUE,
    price NUMERIC,
    stock_quantity INTEGER DEFAULT 0,
    option_values JSONB NOT NULL DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. Addresses
CREATE TABLE addresses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    address_line1 TEXT NOT NULL,
    address_line2 TEXT,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    pin_code TEXT NOT NULL,
    country TEXT DEFAULT 'India' NOT NULL,
    is_default BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. Shipping Methods
CREATE TABLE shipping_methods (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    price NUMERIC NOT NULL,
    free_threshold NUMERIC,
    estimated_days TEXT,
    is_active BOOLEAN DEFAULT true
);

-- 15. Orders
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_number TEXT UNIQUE,
    user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    email TEXT NOT NULL,
    shipping_address JSONB NOT NULL,
    billing_address JSONB NOT NULL,
    shipping_method TEXT,
    shipping_cost NUMERIC DEFAULT 0,
    subtotal NUMERIC NOT NULL,
    discount_amount NUMERIC DEFAULT 0,
    gst_amount NUMERIC DEFAULT 0,
    total NUMERIC NOT NULL,
    coupon_code TEXT,
    payment_status payment_status DEFAULT 'pending' NOT NULL,
    fulfillment_status fulfillment_status DEFAULT 'pending' NOT NULL,
    razorpay_payment_id TEXT,
    razorpay_order_id TEXT,
    tracking_number TEXT,
    tracking_carrier TEXT,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 16. Order Items
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id) ON DELETE SET NULL,
    variant_id UUID REFERENCES product_variants(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    variant_info JSONB,
    quantity INTEGER NOT NULL,
    unit_price NUMERIC NOT NULL,
    line_total NUMERIC NOT NULL
);

-- 17. Order Timeline
CREATE TABLE order_timeline (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    status fulfillment_status NOT NULL,
    note TEXT,
    created_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 18. Reviews
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5) NOT NULL,
    title TEXT,
    body TEXT,
    is_verified BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 19. Coupons
CREATE TABLE coupons (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code TEXT UNIQUE NOT NULL,
    type coupon_type NOT NULL,
    value NUMERIC NOT NULL,
    min_order_amount NUMERIC,
    usage_limit INTEGER,
    per_customer_limit INTEGER,
    times_used INTEGER DEFAULT 0,
    valid_from TIMESTAMPTZ,
    valid_to TIMESTAMPTZ,
    applicable_products UUID[],
    applicable_categories UUID[],
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 20. Subscribers
CREATE TABLE subscribers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT UNIQUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 21. Hero Slides
CREATE TABLE hero_slides (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    image_url TEXT NOT NULL,
    heading TEXT,
    assamese_subheading TEXT,
    subheading TEXT,
    cta_text TEXT,
    cta_link TEXT,
    sort_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true
);

-- 22. Wishlist
CREATE TABLE wishlist (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE (user_id, product_id)
);

-- 23. Media
CREATE TABLE media (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    url TEXT NOT NULL,
    filename TEXT,
    size INTEGER,
    mime_type TEXT,
    bucket TEXT,
    uploaded_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==========================================
-- FUNCTIONS AND TRIGGERS
-- ==========================================

-- 1. Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_site_settings_updated_at BEFORE UPDATE ON site_settings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_seo_settings_updated_at BEFORE UPDATE ON seo_settings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 2. Create profile on auth.user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (new.id, new.email, new.raw_user_meta_data->>'full_name');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 3. Auto-generate order_number on insert (LKP-10001 format)
-- Note: We use a sequence to ensure gapless incrementing and concurrency safety
CREATE SEQUENCE IF NOT EXISTS order_number_seq START 10001;

CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.order_number IS NULL THEN
        NEW.order_number := 'LKP-' || nextval('order_number_seq');
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_order_number BEFORE INSERT ON orders FOR EACH ROW EXECUTE FUNCTION generate_order_number();

-- 4. Decrement stock on order
CREATE OR REPLACE FUNCTION decrement_stock_on_order()
RETURNS TRIGGER AS $$
DECLARE
    item RECORD;
BEGIN
    -- Only process if payment is confirmed
    IF NEW.payment_status = 'paid' AND OLD.payment_status != 'paid' THEN
        FOR item IN SELECT * FROM order_items WHERE order_id = NEW.id LOOP
            -- Decrement variant stock if variant_id exists
            IF item.variant_id IS NOT NULL THEN
                UPDATE product_variants
                SET stock_quantity = GREATEST(0, stock_quantity - item.quantity)
                WHERE id = item.variant_id AND (SELECT track_inventory FROM products WHERE id = item.product_id) = true;
            END IF;
            
            -- Decrement main product stock
            UPDATE products
            SET stock_quantity = GREATEST(0, stock_quantity - item.quantity)
            WHERE id = item.product_id AND track_inventory = true;
        END LOOP;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER order_payment_stock_decrement AFTER UPDATE ON orders FOR EACH ROW EXECUTE FUNCTION decrement_stock_on_order();

-- 5. Calculate GST (Simplified trigger for demonstration. A robust app might handle this on application layer)
CREATE OR REPLACE FUNCTION calculate_gst_amount()
RETURNS TRIGGER AS $$
DECLARE
    gst_rate_val NUMERIC;
BEGIN
    SELECT gst_rate INTO gst_rate_val FROM site_settings LIMIT 1;
    -- For simplicity, if not GST inclusive, calculate as subtotal * (rate/100)
    -- In a real scenario, this logic is usually better kept in the frontend checkout logic to display before insert.
    -- Assuming the app sends the correct gst_amount, we don't strictly *need* to overwrite it here, 
    -- but keeping this as a fallback.
    IF NEW.gst_amount = 0 AND gst_rate_val > 0 THEN
        NEW.gst_amount := NEW.subtotal * (gst_rate_val / 100);
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER calculate_gst BEFORE INSERT ON orders FOR EACH ROW EXECUTE FUNCTION calculate_gst_amount();

-- ==========================================
-- RLS POLICIES
-- ==========================================
-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE seo_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE page_seo ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE artisans ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_artisans ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_options ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_option_values ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE shipping_methods ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_timeline ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE coupons ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE hero_slides ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE media ENABLE ROW LEVEL SECURITY;

-- Helper to check if user is admin
CREATE OR REPLACE FUNCTION is_admin() RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Profiles: Customers can read/update their own. Admins can read/update all.
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id OR is_admin());
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id OR is_admin());

-- Public Read / Admin Write tables
-- (Products, Categories, Artisans, Settings, Hero Slides, Media, Shipping Methods)
CREATE POLICY "Public read site_settings" ON site_settings FOR SELECT USING (true);
CREATE POLICY "Admin update site_settings" ON site_settings FOR UPDATE USING (is_admin());

CREATE POLICY "Public read seo_settings" ON seo_settings FOR SELECT USING (true);
CREATE POLICY "Admin update seo_settings" ON seo_settings FOR UPDATE USING (is_admin());

CREATE POLICY "Public read page_seo" ON page_seo FOR SELECT USING (true);
CREATE POLICY "Admin all page_seo" ON page_seo USING (is_admin());

CREATE POLICY "Public read categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Admin all categories" ON categories USING (is_admin());

CREATE POLICY "Public read artisans" ON artisans FOR SELECT USING (true);
CREATE POLICY "Admin all artisans" ON artisans USING (is_admin());

CREATE POLICY "Public read products" ON products FOR SELECT USING (true);
CREATE POLICY "Admin all products" ON products USING (is_admin());

CREATE POLICY "Public read product_artisans" ON product_artisans FOR SELECT USING (true);
CREATE POLICY "Admin all product_artisans" ON product_artisans USING (is_admin());

CREATE POLICY "Public read product_images" ON product_images FOR SELECT USING (true);
CREATE POLICY "Admin all product_images" ON product_images USING (is_admin());

CREATE POLICY "Public read product_options" ON product_options FOR SELECT USING (true);
CREATE POLICY "Admin all product_options" ON product_options USING (is_admin());

CREATE POLICY "Public read product_option_values" ON product_option_values FOR SELECT USING (true);
CREATE POLICY "Admin all product_option_values" ON product_option_values USING (is_admin());

CREATE POLICY "Public read product_variants" ON product_variants FOR SELECT USING (true);
CREATE POLICY "Admin all product_variants" ON product_variants USING (is_admin());

CREATE POLICY "Public read hero_slides" ON hero_slides FOR SELECT USING (true);
CREATE POLICY "Admin all hero_slides" ON hero_slides USING (is_admin());

CREATE POLICY "Public read shipping_methods" ON shipping_methods FOR SELECT USING (true);
CREATE POLICY "Admin all shipping_methods" ON shipping_methods USING (is_admin());

CREATE POLICY "Public read media" ON media FOR SELECT USING (true);
CREATE POLICY "Admin all media" ON media USING (is_admin());

-- Customer specific tables (Addresses, Orders, Wishlist)
CREATE POLICY "Users manage own addresses" ON addresses USING (auth.uid() = user_id OR is_admin());

CREATE POLICY "Users view own orders" ON orders FOR SELECT USING (auth.uid() = user_id OR is_admin());
CREATE POLICY "Users insert own orders" ON orders FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Admin update orders" ON orders FOR UPDATE USING (is_admin());
CREATE POLICY "Admin delete orders" ON orders FOR DELETE USING (is_admin());

CREATE POLICY "Users view own order items" ON order_items FOR SELECT USING (
  EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND (orders.user_id = auth.uid() OR is_admin()))
);
CREATE POLICY "Users insert own order items" ON order_items FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid())
);
CREATE POLICY "Admin all order items" ON order_items USING (is_admin());

CREATE POLICY "Users view own order timeline" ON order_timeline FOR SELECT USING (
  EXISTS (SELECT 1 FROM orders WHERE orders.id = order_timeline.order_id AND (orders.user_id = auth.uid() OR is_admin()))
);
CREATE POLICY "Admin all order timeline" ON order_timeline USING (is_admin());

CREATE POLICY "Users manage own wishlist" ON wishlist USING (auth.uid() = user_id OR is_admin());

-- Reviews: Public read, Customers insert, Admin delete
CREATE POLICY "Public read reviews" ON reviews FOR SELECT USING (true);
CREATE POLICY "Users insert own reviews" ON reviews FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own reviews" ON reviews FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Admin delete reviews" ON reviews FOR DELETE USING (is_admin());

-- Coupons: Admin only (for CRUD)
CREATE POLICY "Admin all coupons" ON coupons USING (is_admin());
-- Customers can 'read' active coupons indirectly via an RPC or we can allow public read for active coupons
CREATE POLICY "Public read active coupons" ON coupons FOR SELECT USING (is_active = true);

-- Subscribers: Public insert, Admin read
CREATE POLICY "Admin read subscribers" ON subscribers FOR SELECT USING (is_admin());
CREATE POLICY "Public insert subscribers" ON subscribers FOR INSERT WITH CHECK (true);

-- ==========================================
-- INDEXES
-- ==========================================
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_status ON products(status);
CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_created ON orders(created_at);
CREATE INDEX idx_order_items_order ON order_items(order_id);
CREATE INDEX idx_wishlist_user ON wishlist(user_id);
CREATE INDEX idx_reviews_product ON reviews(product_id);
