
'use client';
import Image from "next/image";
import Script from 'next/script'; 
import { useState } from "react";
import toast from "react-hot-toast";
import { AlertLoading } from "../../../app/common";
import {  useRouter } from "next/navigation";




export default function PayOPT() {

  const route=useRouter();

  const[loading,setLoading]=useState(false);
  const handleCheckout = async () => {
try {
       setLoading(true);
      const res = await fetch('/api/createOrder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: 500 }), 
      });

      const order = await res.json();

      if (order.error) {
        alert('Error creating order');
        
        return;
      }
        const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID, 
        amount: order.amount,
        currency: order.currency,
        name: "Dhwani Astro LLp",
        description: "Recharge Payment",
        order_id: order.id,
        handler: function (response) {
        alert(response);
        toast.success("Payment Add successfully!");
        route.push('/homepage/chatAstro');
        
        },
        prefill: {
          name: "Your Name",
          email: "email@example.com",
          contact: "9999999999"
        },
        theme: {
          color: "#fff49e"
        }
      };

      setLoading(false);

      const razor = new window.Razorpay(options);
      razor.open();
    } catch (error) {
      alert('Error processing payment: ' + error.message);
    } finally {
      
    }
  };
  return (
   <div className="col-span-2">
    <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
      />
          <h3 className="mb-4 text-base font-bold text-center sm:text-lg">Payment Options</h3>
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {[
              { name: 'Paytm', icon: '/prblm/pa-1.png' },
              { name: 'Freecharge', icon: '/prblm/pa-2.png' },
              { name: 'MobiKwik', icon: '/prblm/pa-4n.png' },
              { name: 'Credit/Debit Card', icon: '/prblm/pc-a.png' },
              { name: 'Net Banking', icon: '/prblm/pa-5.png' },
              { name: 'Rupay UPI', icon: '/prblm/pa-6.png' },
              { name: 'GooglePay', icon: '/prblm/pg-a.png' },
              { name: 'PhonePay', icon: '/prblm/ph-a.png' },
              { name: 'Bhim UPI', icon: '/prblm/bh-a.png' },
            ].map((method, idx) => (
              <button
              onClick={handleCheckout}
                key={idx}
                className="bg-[linear-gradient(to_right,_#a65ed677_54%,_#ba38cb67_100%)] rounded-lg p-2  flex flex-col gap-1 items-center hover:scale-105 transition-transform shadow">
                <Image src={method.icon} alt={method.name} width={100} height={100} className="sm:h-8 sm:w-10.5  h-5.7 w-7" />
                <span className="text-xs font-semibold text-center text-white sn:font-bold">{method.name}</span>
              </button>
            ))}

<AlertLoading show={loading} title="Please Waiting..." />
          </div>
        </div>
  );
}
