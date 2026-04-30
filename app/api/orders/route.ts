import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(req: NextRequest) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      // If Supabase is not configured, just return success without saving
      console.warn('Supabase not configured — order not saved to database');
      return NextResponse.json({ success: true, message: 'Order processed but not saved (Supabase not configured)' });
    }

    const supabase = createClient(supabaseUrl, supabaseAnonKey);
    const orderData = await req.json();

    const { data, error } = await supabase
      .from('orders')
      .insert({
        stripe_payment_intent_id: orderData.stripe_payment_intent_id,
        customer_email: orderData.customer_email,
        customer_name: orderData.customer_name,
        items: orderData.items,
        subtotal: orderData.subtotal,
        shipping: orderData.shipping,
        tax: orderData.tax,
        total: orderData.total,
        status: orderData.status || 'completed',
      })
      .select()
      .single();

    if (error) {
      console.error('Error saving order:', error);
      return NextResponse.json({ error: 'Failed to save order', details: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, order: data });
  } catch (error: unknown) {
    console.error('Error in orders API:', error);
    const message = error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
