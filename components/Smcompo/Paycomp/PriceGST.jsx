'use client';


export default function PriceGST() {
  return (
    <div className=" rounded-xl sm:p-4 p-2 text-white shadow-2xl ">
      <h3 className=" bg-[linear-gradient(to_right,_#a65ed677_54%,_#ba38cb67_100%)] py-1 px-2 place-self-center w-full rounded-lg text-sm sm:text-lg font-bold mb-2">Per Session</h3>
      <div className="bg-white text-black rounded-xl sm:p-4 p-2 space-y-2">
        <div className="flex justify-between">
          <span className="text-sm font-medium">Amount</span>
          <span className="text-sm"> 5100</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm font-medium">GST @18%</span>
          <span className="text-sm"> 918</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm font-medium">SGST @9%</span>
          <span className="text-sm"> 918</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm font-medium">Talking Amount</span>
          <span className="text-sm"> 918</span>
        </div>
        <hr />
        <div className="flex justify-between font-bold text-lg">
          <span className="text-sm font-medium">Total Payable Amount</span>
          <span className="text-sm"> 6018</span>
        </div>
      </div>
    </div>
  );
}


