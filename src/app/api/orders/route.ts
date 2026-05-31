import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_KEY! 
);

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  
  const full_name = formData.get('full_name') as string;
  const email = formData.get('email') as string;
  const phone = formData.get('phone') as string;
  const address = formData.get('address') as string;
  const notes = formData.get('notes') as string;
  const payment_method = formData.get('payment_method') as string;
  const total_price = parseFloat(formData.get('total_price') as string);
  const cartString = formData.get('cart') as string;
  
  let cart = [];
  try { cart = JSON.parse(cartString); } catch (e) { }

  const total_items = cart.reduce((acc: number, item: any) => acc + item.quantity, 0);

  let reference_no = formData.get('reference_no') as string || null;
  let payment_proof_url = null;

  // Handle GCash Image Upload
  if (payment_method === 'GCash') {
    const proofFile = formData.get('payment_proof') as File | null;
    if (proofFile && proofFile.size > 0) {
      const ext = proofFile.name.split('.').pop();
      const filename = `proof_${Date.now()}_${Math.floor(Math.random()*1000)}.${ext}`;
      
      const { error: uploadError } = await supabase.storage
        .from('payment-proofs')
        .upload(filename, proofFile, { contentType: proofFile.type });

      if (uploadError) {
        return NextResponse.json({ error: 'Failed to upload payment proof' }, { status: 500 });
      }

      const { data: urlData } = supabase.storage.from('payment-proofs').getPublicUrl(filename);
      payment_proof_url = urlData.publicUrl;
    }
  }

  // Insert Order
  const { data, error } = await supabase.from('orders').insert([{
    full_name,
    customer_email: email,
    phone,
    address,
    items: cartString, // Storing cart JSON as text 
    total_items,
    total_price,
    payment_method,
    reference_no,
    payment_proof: payment_proof_url,
    status: payment_method === 'GCash' ? 'Pending (Verifying Payment)' : 'Pending'
  }]).select().single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // Deduct Stocks
  for (const item of cart) {
    // In a real app we'd handle concurrent stock updates properly, but this is a simplified clone
    await supabase.rpc('deduct_stock', { p_id: item.id, qty: item.quantity });
    // Note: rpc requires a postgres function, for simplicity here let's just do an update
    const { data: currentProduct } = await supabase.from('products').select('stocks').eq('id', item.id).single();
    if (currentProduct && currentProduct.stocks >= item.quantity) {
      await supabase.from('products').update({ 
        stocks: currentProduct.stocks - item.quantity,
        availability: (currentProduct.stocks - item.quantity) <= 0 ? 'Sold Out' : 'Available'
      }).eq('id', item.id);
    }
  }

  return NextResponse.json({ success: true, orderId: data.id });
}

export async function GET(req: NextRequest) {
  // Normally we'd filter by user if not admin. For admin, return all.
  // We'll use this for the admin dashboard.
  const { searchParams } = new URL(req.url);
  const status = searchParams.get('status');

  let query = supabase.from('orders').select('*').order('created_at', { ascending: false });
  if (status) query = query.eq('status', status);

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}
