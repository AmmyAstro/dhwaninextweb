


const gst = (amount) => {
    const gstRate=18;
    const gstAmount = (amount * gstRate) / 100;
    return gstAmount;

}

const totalAmount = (gstAmount, packageAmount) => {
    return gstAmount + (packageAmount || 0);
  };

   function addTwoValues(a, b) {
  return a + b;
}

const GstAmount= (amount) => {

    const amountWithGST = Math.floor(amount  + amount * 18 / 100);
    return amountWithGST;

}
export{
    gst,totalAmount,addTwoValues,GstAmount
}