-- 01_initial_schema.sql
-- Run this in your Supabase SQL Editor to set up the Suarez Food Hub database

-- Products Table
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    price_medium DECIMAL(10,2) DEFAULT 0.00,
    price_large DECIMAL(10,2) DEFAULT 0.00,
    description TEXT,
    image VARCHAR(255),
    category VARCHAR(100),
    stocks INTEGER DEFAULT 0,
    rating DECIMAL(3,1) DEFAULT 5.0,
    availability VARCHAR(50) DEFAULT 'Available',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Users Table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(255),
    phone VARCHAR(50),
    address TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Admins Table
CREATE TABLE admins (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Riders Table
CREATE TABLE riders (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Orders Table
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    full_name VARCHAR(255),
    customer_email VARCHAR(255),
    phone VARCHAR(50),
    address TEXT,
    items TEXT NOT NULL, 
    total_items INTEGER DEFAULT 1,
    total_price DECIMAL(10,2) NOT NULL,
    payment_method VARCHAR(50) DEFAULT 'COD',
    reference_no VARCHAR(100),
    payment_proof VARCHAR(255),
    status VARCHAR(50) DEFAULT 'Pending', -- Pending, Preparing, Out for Delivery, Completed
    rider_name VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Feedback Table (New addition based on requirements)
CREATE TABLE feedback (
    id SERIAL PRIMARY KEY,
    order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
    customer_name VARCHAR(255),
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    comments TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Insert a default admin account (password: admin123)
-- In a real scenario, this should be a properly hashed password
INSERT INTO admins (username, password) VALUES ('admin', 'admin123');

-- Settings Table (For dynamic GCash QR codes, etc.)
CREATE TABLE settings (
    key VARCHAR(100) PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Default setting for GCash
INSERT INTO settings (key, value) VALUES ('gcash_qr_url', '');
