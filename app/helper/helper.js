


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
export{
    gst,totalAmount,addTwoValues
}