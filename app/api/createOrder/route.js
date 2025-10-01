import { GstAmount } from '@/app/helper/helper';
import Razorpay from 'razorpay';

const razorpay = new Razorpay({
  key_id:"rzp_test_ebBR45yhSsuP7K", 
  key_secret: "nkdPt8OpyM5qj33oBqEPi4qo",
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
    // console.error('Error in POST handler:', error);

    return new Response(
      JSON.stringify({ error: error?.message || 'Internal Server Error' }),
      { status: 500 }
    );
  }
}
