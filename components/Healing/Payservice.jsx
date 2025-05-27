import Image from 'next/image';

export default function CartPage({ cartProducts, currency = 'INR', language_code = 'en' }) {
  if (!cartProducts || cartProducts.length === 0) {
    return (
      <div className="container mx-auto py-10">
        <div className="bg-red-100 text-red-700 p-4 rounded-lg text-center">
          There are no items in the cart.
        </div>
      </div>
    );
  }

  const sign = currency === 'INR' ? '₹' : '$';

  let grandTotal = 0;
  let totalQty = 0;

  const calculatePrice = (product) => {
    let price = currency === 'INR' ? product.price_inr : product.price_usd;
    let disc_price = currency === 'INR' ? product.discount_price_inr : product.discount_price_usd;

    const variablePro = JSON.parse(product.form_data);
    if (variablePro.idVariantPro === 'Yes') {
      const vtDataArray = atob(variablePro.variantData).split('|');
      price = parseFloat(vtDataArray[2]);
      disc_price = parseFloat(vtDataArray[3]);
    }

    const finalPrice = disc_price > 0 ? disc_price : price;
    const tot_price = finalPrice * product.cart_quantity;
    grandTotal += tot_price;
    totalQty++;
    return { finalPrice, tot_price };
  };

  const gstPercentage = 18;
  const gstAmount = (grandTotal * gstPercentage) / 100;
  const totalPayable = grandTotal + gstAmount;

  return (
    <div className="container mx-auto p-4">
      <div className="bg-white shadow-lg rounded-xl overflow-hidden">
        <div className="p-6 border-b">
          <h3 className="text-2xl font-bold text-center">Shopping Cart Information</h3>
        </div>

        {cartProducts.map((product, index) => {
          const { finalPrice, tot_price } = calculatePrice(product);
          const imageUrl = product.image_path ? `${product.image_path}${product.image}` : '/default-image.png';
          const productName = language_code === 'hi' ? product.name_hindi : product.name;

          return (
            <div key={index} className="flex flex-col md:flex-row items-center border-b p-4">
              <div className="w-24 h-24 relative">
                <Image src={imageUrl} alt={productName} layout="fill" objectFit="cover" />
              </div>
              <div className="flex-1 px-4">
                <h4 className="font-semibold">{productName}</h4>
                <p className="text-sm">Selected Astrologer: {product.astro_name || 'N/A'}</p>
              </div>
              <div className="flex items-center space-x-2">
                <button className="px-2 text-lg" onClick={() => minusqty(index)}>-</button>
                <span className="border px-4 py-1">{product.cart_quantity}</span>
                <button className="px-2 text-lg" onClick={() => plusqty(index)}>+</button>
              </div>
              <div className="text-right px-4">
                <p>{sign} {tot_price.toFixed(2)}</p>
                <button onClick={() => deleteCartProducts(product.cart_id)} className="text-red-500">Remove</button>
              </div>
            </div>
          );
        })}

        <div className="p-6">
          <h3 className="text-xl font-semibold text-center mb-4">Payment Details</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{sign} {grandTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>GST @18%</span>
              <span>{sign} {gstAmount.toFixed(2)}</span>
            </div>
            <hr />
            <div className="flex justify-between font-bold">
              <span>Total Payable Amount</span>
              <span>{sign} {totalPayable.toFixed(2)}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            {["Paytm", "Freecharge", "MobiKwik", "GooglePay", "PhonePay", "Bhim UPI", "Credit/Debit Card", "Net Banking"].map((method, i) => (
              <button
                key={i}
                onClick={() => rayzorPayGateway(method.toLowerCase().replace(/ /g, ''))}
                className="flex flex-col items-center justify-center p-4 bg-gray-100 rounded-xl hover:bg-gray-200"
              >
                <Image src={`/web/payimg/${method.toLowerCase().replace(/ /g, '-')}.png`} width={40} height={40} alt={method} />
                <span className="text-sm mt-2">{method}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function plusqty(index) {
}

function minusqty(index) {
}

function deleteCartProducts(cartId) {
}

function rayzorPayGateway(method) {
}
