import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import PayOPT from "../Smcompo/Paycomp/PayOPT";
import { formatDate, gst, rechargepercentage, totalAmount } from "../../app/helper/helper";
import { MdCancel, RiCoupon2Fill } from "../../app/icons/icons";
import { useDispatch, useSelector } from "react-redux";
import { sendRequestCoupon } from "../../app/redux/reducer/coupon/getCouponList";





export default function CartPage({ rechargedata }) {
  const searchParams = useSearchParams();
  const [showProDetail, setShowProDetail] = useState(true);
  const [openCoup, setOpenCoup] = useState(false);

  const [gstamount, setGstAmount] = useState(gst(rechargedata?.package_amount));
  const total = totalAmount(gstamount, rechargedata?.package_amount);
  const { loading, couponlist, error } = useSelector((state) => state.getcoupon);




  const listcoupon = useMemo(() => {
    return couponlist?.data;
  }, [couponlist])







  const dispatch = useDispatch();


  const [coupon, setCoupon] = useState({
    couponname: null,
    couponprice: 0,
    coupon_id: 0,
  });
  useEffect(() => {
    if (searchParams.get("showProDetail") === "false") {
      setShowProDetail(false);
    }
  }, [searchParams]);

  const openCoupPop = () => {
    setOpenCoup(true);
  };
  const closeCoup = () => {
    setOpenCoup(false);
  };

  const apply_coupon = (coupon, price, id) => {

    const percentage = rechargepercentage(rechargedata?.package_amount, price);
    setCoupon({
      couponname: coupon,
      couponprice: percentage || 0,
      coupon_id: id,
    });
    setOpenCoup(false);
  };

  const editCoupon = () => {
    setOpenCoup(true);
  };

  useEffect(() => {
    dispatch(sendRequestCoupon());

  }, [dispatch])

  const coupnclose = () => {
   setCoupon(false);
   setOpenCoup(false);

  };

  return (
    <div className="text-gray-500 lg:w-[80%] w-full   md:p-4 p-2 bg-white rounded-xl shadow-md flex flex-col gap-3 my-2 md:my-8 place-self-center">
      {/* <h5 className="py-2 text-base font-semibold text-white bg-purple-400 rounded-full sm:text-xl px-15 place-self-center">Payment Details</h5> */}
      {/* {showProDetail && <Prodetail />} */}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="p-2 text-white shadow-2xl rounded-xl sm:p-4">
          <h3 className=" bg-[linear-gradient(to_right,#a65ed677_54%,#ba38cb67_100%)] py-1 px-2 place-self-center w-full rounded-lg text-sm sm:text-lg font-bold mb-2">
            Recharge{" "}
          </h3>
          <div className="p-2 space-y-2 text-black bg-white rounded-xl sm:p-4">
            <div className="flex justify-between">
              <span className="text-sm font-medium">Amount</span>
              <span className="text-sm"> {rechargedata?.package_amount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-medium">GST @18%</span>
              <span className="text-sm">{gstamount}</span>
            </div>

            <hr />
            <div className="flex flex-col justify-between ">
              {!coupon?.couponname && (
                <div className="flex justify-between">
                  <span className="text-sm font-medium"> Coupon Discount</span>
                  <button
                    onClick={openCoupPop}
                    className="text-green-500 text-sm cursor-pointer"
                  >
                    Apply Coupon
                  </button>
                </div>
              )}
              {coupon?.couponname && (
                <div className="flex flex-col justify-center text-sm font-semibold bg-purple-100 rounded-lg p-1 px-2">
                  <div className="flex  justify-between text-sm font-semibold bg-purple-100 rounded-lg">
                    <span className="flex items-center gap-1">
                      <RiCoupon2Fill />
                      {coupon.couponname}
                    </span>
                    <span className="text-green-500">
                      + {coupon.couponprice}
                    </span>
                  </div>
                  <button
                    onClick={editCoupon}
                    className="text-red-400 cursor-pointer border border-red-400 self-end rounded-full px-2 py-0 text-[9px] bg-white "
                  >
                    Edit
                  </button>
                </div>
              )}
            </div>
            {openCoup && (
              <div className="inset-0 absolute z-100 backdrop-blur-xs bg-[#00000056] w-full flex justify-center items-center">
                <div className="flex w-2xl gap-3  flex-col border border-gray-300 rounded-2xl bg-white ">
                  <div className="grid grid-cols-3 w-full justify-between items-center rounded-lg p-2 bg-purple-200 px-3">
                    <span className="flex col-span-2 justify-end font-bold self-end mr-8 items-end">
                      Available Coupons
                    </span>{" "}
                    <button
                      onClick={closeCoup}
                      className="flex cursor-pointer  justify-end "
                    >
                      <MdCancel />
                    </button>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-2  p-5">
                    <div className="coup-css flex items-center justify-between w-70">
                      <span className="text-xs"  >Continue without Coupon</span>
                      <button onClick={coupnclose}
                        className="flex px-2 cursor-pointer py-0.5 rounded-full border border-gray-300 bg-purple-400 text-[12px] text-white">
                        Click
                      </button>
                    </div>

                    {
                      listcoupon?.length === 0 ? (
                        <p className="text-gray-500 text-sm">No coupon history found</p>
                      ) : (
                        listcoupon?.map((item, index) => (
                          <div
                            key={index}
                            className="coup-css flex flex-col gap-0 w-70"
                          >
                            <div className="flex items-center justify-between">
                              <span className="CouponsSection_couponCodeTitle">
                                <h6 className="font-bold text-purple-500">
                                  {item?.code}
                                </h6>
                              </span>

                              <button
                                onClick={() => apply_coupon(item?.code, item?.percentage, item?.id)}
                                className="flex px-2 cursor-pointer py-1 rounded-full border border-gray-300 bg-purple-400 text-sm text-white"
                                data-coupon={item?.code}
                              >
                                Apply
                              </button>
                            </div>

                            <div className="text-sm font-semibold">
                              Cashback of ₹ {item?.percentage}
                            </div>

                            <small>Expires on: {formatDate(item?.end_date)}</small>
                          </div>
                        ))
                      )
                    }






                  </div>
                </div>
              </div>
            )}
            <hr />
            <div className="flex justify-between text-lg font-bold">
              <span className="text-sm font-medium">Total Payable Amount</span>
              <span className="text-sm"> ₹ {total}</span>
            </div>
          </div>
        </div>
        <PayOPT
          amount={rechargedata?.package_amount}
          oriamount={rechargedata?.package_amount}
          coupon_id={coupon?.coupon_id || 0}
          couponprice={coupon?.couponprice || 0}

        />
      </div>
    </div>
  );
}
