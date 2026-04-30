import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

console.log('[Stripe ENV] STRIPE_SECRET_KEY:', process.env.STRIPE_SECRET_KEY ? `${process.env.STRIPE_SECRET_KEY.substring(0, 8)}...${process.env.STRIPE_SECRET_KEY.substring(process.env.STRIPE_SECRET_KEY.length - 4)}` : 'NOT SET');
console.log('[Stripe ENV] NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY:', process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ? `${process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY.substring(0, 8)}...${process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY.substring(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY.length - 4)}` : 'NOT SET');
console.log('[Stripe ENV] STRIPE_WEBHOOK_SECRET:', process.env.STRIPE_WEBHOOK_SECRET ? 'SET (hidden)' : 'NOT SET (optional)');

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: NextRequest) {
  try {
    const { amount, metadata } = await req.json();

    console.log('[Stripe] Creating payment intent for amount:', amount);
    console.log('[Stripe] Using STRIPE_SECRET_KEY:', process.env.STRIPE_SECRET_KEY ? `${process.env.STRIPE_SECRET_KEY.substring(0, 8)}...` : 'NOT SET');

    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: 'Invalid amount' },
        { status: 400 }
      );
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency: 'usd',
      automatic_payment_methods: { enabled: true },
      metadata: metadata || {},
    });

    console.log('[Stripe] Payment intent created successfully:', paymentIntent.id);

    return NextResponse.json({ clientSecret: paymentIntent.client_secret });
  } catch (error: unknown) {
    console.error('[Stripe] Error creating payment intent:', error);
    const message = error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
