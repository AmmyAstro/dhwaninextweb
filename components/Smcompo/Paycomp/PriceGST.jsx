'use client';

export default function PriceGST({ price = 0 }) {
  const gst = price * 0.18;
  const sgst = gst / 2;
  const talkingAmount = price; // Assuming full amount is talktime
  const total = price + gst;

  return (
    <div className="rounded-xl sm:p-4 p-2 text-white shadow-2xl">
      <h3 className="bg-[linear-gradient(to_right,_#a65ed677_54%,_#ba38cb67_100%)] py-1 px-2 place-self-center w-full rounded-lg text-sm sm:text-lg font-bold mb-2">
        Per Session
      </h3>
      <div className="bg-white text-black rounded-xl sm:p-4 p-2 space-y-2">
        <div className="flex justify-between">
          <span className="text-sm font-medium">Amount</span>
          <span className="text-sm">₹ {price.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm font-medium">GST @18%</span>
          <span className="text-sm">₹ {gst.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm font-medium">SGST @9%</span>
          <span className="text-sm">₹ {sgst.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm font-medium">Talking Amount</span>
          <span className="text-sm">₹ {talkingAmount.toFixed(2)}</span>
        </div>
        <hr />
        <div className="flex justify-between font-bold text-lg">
          <span className="text-sm font-medium">Total Payable Amount</span>
          <span className="text-sm">₹ {total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
