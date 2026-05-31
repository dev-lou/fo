// src/app/api/products/route.ts
// Handles GET all products and POST new product (with Supabase Storage upload)

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_KEY!  // Use service key for admin operations
);

export async function GET() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('category', { ascending: true });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const formData = await req.formData();

  const name = formData.get('name') as string;
  const category = formData.get('category') as string;
  const price = parseFloat(formData.get('price') as string) || 0;
  const price_medium = parseFloat(formData.get('price_medium') as string) || 0;
  const price_large = parseFloat(formData.get('price_large') as string) || 0;
  const description = formData.get('description') as string;
  const stocks = parseInt(formData.get('stocks') as string) || 0;
  const imageFile = formData.get('image') as File | null;

  let imageUrl = formData.get('existing_image') as string || '';

  // Upload image to Supabase Storage if provided
  if (imageFile && imageFile.size > 0) {
    const ext = imageFile.name.split('.').pop();
    const filename = `${Date.now()}_${name.replace(/\s+/g, '-').toLowerCase()}.${ext}`;
    const { error: uploadError } = await supabase.storage
      .from('menu-images')
      .upload(filename, imageFile, { contentType: imageFile.type, upsert: true });

    if (uploadError) {
      return NextResponse.json({ error: 'Image upload failed: ' + uploadError.message }, { status: 500 });
    }

    const { data: urlData } = supabase.storage.from('menu-images').getPublicUrl(filename);
    imageUrl = urlData.publicUrl;
  }

  const availability = stocks > 0 ? 'Available' : 'Sold Out';

  const { data, error } = await supabase.from('products').insert([{
    name, category, price, price_medium, price_large,
    description, image: imageUrl, stocks,
    availability, rating: 5.0
  }]).select().single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}
