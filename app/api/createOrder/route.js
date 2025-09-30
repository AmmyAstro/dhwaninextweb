import { GstAmount } from '@/app/helper/helper';
import Razorpay from 'razorpay';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,   // server-side key
  key_secret: process.env.RAZORPAY_SECRET,
});

export async function POST(request) {
  try {
    const { amount } = await request.json();

    if (!amount) {
      return new Response(
        JSON.stringify({ error: 'Amount is required' }),
        { status: 400 }
      );
    }

    const finalamount = GstAmount(amount);

    const order = await razorpay.orders.create({
      amount: finalamount * 100,  // convert to paise
      currency: 'INR',
      receipt: `receipt#${Math.floor(Math.random() * 1000)}`,
    });

    return new Response(JSON.stringify(order), { status: 200 });

  } catch (error) {
    console.error('Error in POST handler:', error);

    return new Response(
      JSON.stringify({ error: error?.message || 'Internal Server Error' }),
      { status: 500 }
    );
  }
}
