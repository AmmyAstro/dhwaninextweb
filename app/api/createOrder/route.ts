import { GstAmount } from '@/app/helper/helper';
import Razorpay from 'razorpay';



const razorpay = new Razorpay({
  key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,  
  key_secret: process.env.RAZORPAY_SECRET,  
});
export async function POST(request: Request) {
  try {

    
  const { amount } = await request.json();
  const finalamount=GstAmount(amount);







  
if (!amount) {
      return new Response(
        JSON.stringify({ error: 'Amount is required' }),
        { status: 400 } 
      );
    }
const order = await razorpay.orders.create({
      amount: finalamount * 100,  
      currency: 'INR',
      
      receipt: `receipt#${Math.floor(Math.random() * 1000)}`
    });
 return new Response(JSON.stringify(order), {
      status: 200,
    
    });

  } catch (error) {
    console.error('Error in POST handler:', error);


    return new Response(
      JSON.stringify({ error: error }),
      { status: 500 }
    );
  }
}
