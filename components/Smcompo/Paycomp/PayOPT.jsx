'use client';
import Image from "next/image";
export default function PayOPT() {
  return (
   <div className="col-span-2">
          <h3 className="sm:text-lg text-base font-bold mb-4 text-center">Payment Options</h3>
          <div className="grid grid-cols-3 sm:gap-4 gap-3">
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
                key={idx}
                className="bg-[linear-gradient(to_right,_#a65ed677_54%,_#ba38cb67_100%)] rounded-lg p-2  flex flex-col gap-1 items-center hover:scale-105 transition-transform shadow">
                <Image src={method.icon} alt={method.name} width={100} height={100} className="sm:h-8 sm:w-10.5  h-5.7 w-7" />
                <span className="text-xs sn:font-bold font-semibold text-white text-center">{method.name}</span>
              </button>
            ))}
          </div>
        </div>
  );
}