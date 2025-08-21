
import { useRouter } from 'next/navigation';
import { healdata } from './healdata';
import { useState } from 'react';
import Imagecom from '@/components/Homepagecomp/Consultations/Concompo/Imagecom';
import Healdetail from './Healdetail';
import toast from 'react-hot-toast';
import CustomButton from '@/components/Custom/CustomButton';
import Forminp from '@/components/Homepagecomp/Consultations/Concompo/Forminp';

const Heal = ({ pageName }) => {
  const router = useRouter();
  const pageContent = healdata[pageName] || null;
  const [pkgId, setPkgId] = useState(null);
  const [formInput, setFormInput] = useState(false);
  const [healData, setHealData] = useState(true);


    const [formData, setFormData] = useState({
    namee: '',
    dob: '',
    tob: '',
    pob: '',
    mail: '',
    num: '',
    gender: '',
    npb: '',
    cc: '',
    txt: '',
  });

  if (!pageContent) {
    return <div >Page not found</div>;
  }
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleBooking = () => {
    if (!pkgId) {
      toast.error('Please select a session package before booking.');
      return;
    }
    setFormInput(true);
    setHealData(false);

    toast.success('Session selected. Proceeding to booking...');
  };

   const goToPay = () => {
    router.push({
      pathname: `/inHealing/${pageName}/paynow/`,
    }, undefined, { state: formData });
  };

  return (
    <div className="flex w-full  items-start justify-center px-2 sm:px-4  py-5 md:py-10">
      <div className="bg-white shadow-2xl rounded-3xl overflow-hidden max-w-7xl w-[85%]  flex flex-col sm:flex-row items-start">
        <div className="md:w-1/2  flex items-center flex-col justify-center p-4">
          <Imagecom data={pageContent.firstSection} />
          {formInput &&
            <div className="name-price bg-purple-200 border w-full flex flex-col items-center justify-center border-purple-300 shadow-lg rounded-lg px-5 py-3 mt-8">
              <h1 className="mb-0 text-xl font-bold text-purple-700 sm:text-3xl">{pageContent.secondSection.hnm}</h1>
              <div className="flex items-center mt-0 space-x-2">
                <span className="text-base font-semibold text-purple-600 sm:text-xl">Starting From: ₹ {pageContent.secondSection.startprice}</span>
                <span className="text-sm text-gray-500">(Per Session)</span>
              </div>
            </div>
          }

        </div>

        <div className="md:w-1/2 w-full py-4 px-3  sm:pr-8 flex flex-col justify-between">
          {healData &&
            <Healdetail data={pageContent.secondSection} pkgId={pkgId} setPkgId={setPkgId} />}
          {formInput &&
            <>
              <Forminp formData={formData} setFormData={setFormData} />

              <CustomButton variant={"purple"}
                className="mt-5  rounded-xl  duration-300 place-self-center w-[50%]"
                onClick={goToPay}>
                Proceed to Payment
              </CustomButton> </>
          }
          {healData &&
            <CustomButton variant={"purple"}
              className="mt-5  rounded-xl  duration-300 place-self-center w-[50%]"
              onClick={handleBooking}>
              Book Now
            </CustomButton>
          }
        </div>
      </div>
    </div>
  );
};

export default Heal;
