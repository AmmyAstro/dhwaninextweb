'use client';

export default function PriceGST({ price = 0 }) {
  const gst = price * 0.18;
  const sgst = gst / 2;
  const talkingAmount = price; // Assuming full amount is talktime
  const total = price + gst;

  return (
  <></>
  );
}
