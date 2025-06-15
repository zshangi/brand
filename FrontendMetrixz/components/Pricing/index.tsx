



"use client";
import { useState, useEffect } from "react";
import SectionTitle from "../Common/SectionTitle";
import OfferList from "./OfferList";
import PricingBox from "./PricingBox";
import PricingBoxMulti from "./PricingBoxMulti";
import pricingBoxDataEn from "./pricingBoxDataEn";
import pricingBoxDataFa from "././pricingBoxDataFa";
import pricingBoxDataEnMulti from "./pricingBoxDataEnMulti";
import pricingBoxDataFaMulti from "./pricingBoxDataFaMulti";
import { useLanguage } from "../LanguageContext";
import Image from "next/image";
import { IoArrowForward } from "react-icons/io5";
import { MdRadioButtonUnchecked } from "react-icons/md";
import { MdRadioButtonChecked } from "react-icons/md";
import Link from "next/link";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import { MdClose } from "react-icons/md";

import Modal from './components/modal'
const Pricing: React.FC = () => {
  const { t } = useLanguage();
  const { locale } = useLanguage();
  const mainBoxData = locale === "fa" ? pricingBoxDataFa : pricingBoxDataEn;
  const mainBoxDataMulti = locale === "fa" ? pricingBoxDataFaMulti : pricingBoxDataEnMulti;

  // Group pricing data by `typePaln`
  const groupedByTypePlan = mainBoxDataMulti.reduce((acc: any, item) => {
    acc[item.typePaln] = acc[item.typePaln] || [];
    acc[item.typePaln].push(item);
    return acc;
  }, {});

  const durations = [t('3 months'), t('6 months'), t('12 months')];
  const [selectedTab, setSelectedTab] = useState("oneBusiness");
  const [withConsultant, setWithConsultant] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(mainBoxDataMulti[0] || null);
  const [showModal, setShowModal] = useState(false); // Modal state
  const [showModalConfirm, setShowModalConfirm] = useState(false); // Modal state

  const [showModalMore, setShowModalMore] = useState(false); // Modal state

  useEffect(() => {
    // Reset selected plan to the first item when language changes
    setSelectedPlan(mainBoxDataMulti[0] || null);
  }, [locale, mainBoxDataMulti]);

  useEffect(() => {
    setWithConsultant(false); // Reset consultant option when switching tabs
    setSelectedPlan(
      selectedTab === "multiBusiness" ? mainBoxDataMulti[0] : mainBoxData[0]
    );
  }, [selectedTab, mainBoxData, mainBoxDataMulti]);

  useEffect(() => {
    // Find the first available plan with the selected consultant option
    const newPlan =
      selectedTab === "multiBusiness"
        ? mainBoxDataMulti.find((plan) => plan.withConsultant === withConsultant)
        : mainBoxData.find((plan) => plan.withConsultant === withConsultant);

    if (newPlan) {
      setSelectedPlan(newPlan);
    }
  }, [withConsultant, selectedTab, mainBoxData, mainBoxDataMulti]);


  return (

    <>
      <div className="flex flex-col xl:flex-row ltr:md:space-x-[50px] rtl:md:space-x-reverse   w-full h-fit fa-font  ">
        {/* Image Section */}
        <div className="flex flex-col items-center sm:w-full md:w-full lg:w-full xl:w-1/3 md:items-start mt-[150px] md:p-0 space-y-[32px] text-left  rtl:text-right ">

          <div className="flex  h-[40px] w-[130px] items-center justify-center rounded-[18px]  bg-[#01017b] text-[15px] text-[#fff]">
            {t("pricingboxTitle")}
          </div>
          <h2 className="h2-dark flex flex-col text-center md:text-start ">
            <span>{t('pricingtitle1')}</span>
            <span >{t('pricingtitle3')}</span>
          </h2>



          <h3 className="flex flex-col  text-center md:text-justify text-[15px] leading-[30px] text-[#6c6c6c]">
            <span>{t('pricingdesc1')} <span className="text-[#7777fc] font-semibold">{t('pricingdesc11')} </span>{t('pricingdesc12')} <span className="text-[#7777fc] font-semibold"> {t('pricingdesc13')} </span>{t('pricingdesc14')}</span>
          </h3>

          <h3 className="flex flex-col text-[15px] md:text-justify leading-[30px] text-[#6c6c6c]">
            <span>{t('pricingdesc3')} <span className="text-[#7777fc] font-semibold">{t('pricingdesc31')} </span><span>{t('pricingdesc4')}</span>
            </span>
          </h3>

          <button onClick={() => setShowModalMore(true)} className="flex  p-[16px] text-[#7777fc] h-[40px] border border-[#7777fc] hover:bg-[#7777fc] hover:text-[#fff] w-fit rounded-[8px] space-x-[8px] rtl:space-x-reverse items-center">
            <span>{t('7andmore')}</span>

            {locale === "en" ? (
              <FaArrowRightLong size={20} />
            ) : (
              <FaArrowLeftLong size={20} />
            )}
          </button>
        </div>


        <div className={`flex flex-col  items-start sm:w-full md:w-full lg:w-full  mt-[50px]  xl:w-2/3 justify-start   h-[700px]`}>
          <div
            className="flex flex-col fadeInUp justify-center items-center w-full mx-auto  text-center "
            data-wow-delay=".15s"
          >
            <div className="flex w-full justify-center text-[#6c6c6c] text-[15px]">
              {t('Howwouldyoulikeyourbusinesstobeanalised')}

            </div>
            <div className="mt-8 flex w-full justify-center space-x-4 rtl:space-x-reverse">
              <button
                onClick={() => setSelectedTab("oneBusiness")}
                className={`px-4 py-2 text-[15px] rounded-lg transition ${selectedTab === "oneBusiness" ? "bg-[#7777fc] text-white" : "text-[#7777fc]  border  border-[#7777fc]"
                  }`}
              >
                {t('oneBusiness')}
              </button>
              <button
                onClick={() => setSelectedTab("multiBusiness")}
                // onClick={() => setShowModal(true)}
                className={`px-4 py-2 text-[15px] rounded-lg transition ${selectedTab === "multiBusiness" ? "bg-[#7777fc] text-white" : "text-[#7777fc]  border  border-[#7777fc]"
                  }`}
              >
                {t('multiBusiness')}
              </button>
            </div>

            {/* Toggle Switch */}
            <div className="mt-6 flex justify-center items-center space-x-[8px] rtl:space-x-reverse text-[15px] text-[#6c6c6c] " >
              {/* {!withConsultant ?
                <>
                  <MdRadioButtonUnchecked onClick={() => setWithConsultant(true)} size={20} color={'#7777fc'} />
                  <span>{t('Iwouldliketohaveextrainpersonconsultancy')}</span>
                </>
                :
                <>
                  <MdRadioButtonChecked onClick={() => setWithConsultant(false)} size={20} color={'#7777fc'} />
                  <span>{t('Iwouldliketohaveextrainpersonconsultancy')}</span>
                </>
              } */}



            </div>

            {/* Animated Tabs */}
            <div className="relative mt-8 w-full ">
              {selectedTab === "oneBusiness" ?
                <div

                >
                  <div className="flex w-full justify-center items-center space-x-[16px] relative  ">


                    {mainBoxData
                      .filter((box) => box.withConsultant === withConsultant)
                      .map((box) => (
                        <PricingBox
                          key={box.id}
                          pricingBox={box} />
                      ))}
                  </div>
                </div>
                :
                <div>



                  <div className="flex justify-center ">
                    <div className=" w-[550px]   rounded-[8px] ">
                      <div className="flex items-center h-[50px] mb-1 p-[8px] text-[15px] bg-[#f5f5ff] rounded-[16px] space-x-[20px]">
                        <div className="flex w-[220px]  text-center justify-center text-[12px] text-[#212529]">{t('numberbusiness')}</div>
                        {durations.map((duration) => (
                          <div key={duration} className="flex justify-center w-[100px]  text-center   ">
                            {locale === 'en' &&
                              <span>{duration}</span>
                            }
                            {(duration === '3 months' && locale === 'fa') &&
                              <span>سه ماهه</span>

                            }

                            {(duration === '6 months' && locale === 'fa') &&
                              <span>شش ماهه</span>

                            }

                            {(duration === '12 months' && locale === 'fa') &&
                              <span>یک ساله </span>

                            }

                          </div>
                        ))}
                      </div>
                      <table className="rounded-[8px] w-[550px]  ">

                        {Object.entries(groupedByTypePlan).map(([typePaln, plans]) => (
                          <tr className=" " key={typePaln}>
                            <td className="w-[220px]  h-[40px] border border-slate-300 ...  ">{typePaln}</td>
                            {durations.map((duration) => {
                              const matchingPlan = (plans as any[])
                                .filter((plan) => plan.withConsultant === withConsultant)
                                .find((plan) => plan.period === duration);
                              return (
                                <td key={duration} className=" border border-slate-300 ...">
                                  {matchingPlan ? (
                                    <PricingBoxMulti
                                      pricingBox={matchingPlan}
                                      isActive={selectedPlan === matchingPlan} // Check if active
                                      onClick={() => setSelectedPlan(matchingPlan)} // Set active plan
                                    />
                                  ) : (
                                    "N/A"
                                  )}
                                </td>
                              );
                            })}
                          </tr>
                        ))}

                      </table>
                      {/* Details Section */}
                      {selectedPlan && (
                        <div className="flex justify-start mt-[8px] w-full bg-[#f5f5ff] h-[230px] rounded-[16px] p-[16px]">
                          <div className="pb-[30px]">
                            <ul className="flex w-[275px] flex-col items-start text-[15px] space-y-[10px]  text-[#868686]">
                              {selectedPlan.attributes.map((attr: string, index: number) => (
                                <li key={index} className="flex justify-center items-center mt-1">
                                  <IoArrowForward color="#7777fc" />
                                  <span>{attr}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="flex w-[175px] justify-center items-center flex-col text-[25px] text-[#545a6a] font-extrabold">
                            <span>{selectedPlan.price}</span>

                            <div className="flex w-[170px] h-[50px] text-[#fff]  text-[15px] font-normal justify-center items-center rounded-[8px] bg-[#6666ff] hover:bg-[#f5f5ff] hover:text-[#6666ff] border border-[#6666ff] ">
                              <Link href="https://dashboard.metrixz.com/?redirect=pricing">{t('createaccount')}</Link>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>






                </div>
              }

            </div>
          </div>
        </div>





      </div>
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}

        title={t("multiBusinessAlertTitle")}
        text={t("multiBusinessAlertText")}

      />

<Modal
        isOpen={showModalConfirm}
        onClose={() => setShowModalConfirm(false)}
        title={t("confrimTitle")}
        text={t("confrimText")}
      />



      {showModalMore && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70">
          <div className="relative w-[90%] rounded-lg bg-[#fff] p-4 md:w-[80%] lg:w-[40%]">
            <button
              onClick={() => setShowModalMore(false)}
              className="absolute ltr:right-2 rtl:left-2 top-2 m-[20px] text-gray-600 hover:text-black"
            >
              <MdClose size={20} color="#7777fc" />
            </button>
            <div className="flex w-full p-[32px] ">
              <div className='flex flex-col  w-[100%]  items-center justify-center space-y-[16px] text-[12px]  '>
              
                <div className="flex w-full justify-center items-center p-[32px]">
                  <Image
                    src={"/images/logo/logo-2.svg"}
                    alt="logo"
                    width={80}
                    height={100}
                  />
                </div>
               
                <div className="flex flex-col space-y-[8px] w-full">
                  <div className="text-[13px] text-[#4d4d4d] fontBold">
                    {t('namecompay')}
                    <span className="text-[#8E54E9] pl-[4px] rtl:pr-[4px]">*</span>
                  </div>
                  <div className="relative items-center w-[100%]">

                    <input
                      type="text"
                      placeholder={t('namecompay')}
                      className="w-[100%]  pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder"
                    />
                  </div>
                </div>

                <div className="flex flex-col space-y-[8px] w-full" >
                  <div className="text-[13px] text-[#4d4d4d] fontBold">
                    {t('email')}
                    <span className="text-[#8E54E9] ltr:pl-[4px] rtl:pr-[4px]">*</span>
                  </div>
                  <div className="relative items-center">

                    <input
                      type={"text"}
                      placeholder={t('email')}
                      className="w-[100%]  pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder"
                    />
                  </div>
                </div>

                <div className="flex flex-col space-y-[8px] w-full" >
                  <div className="text-[13px] text-[#4d4d4d] fontBold">
                    {t('numberofbrand')}
                    <span className="text-[#8E54E9] ltr:pl-[4px] rtl:pr-[4px]">*</span>
                  </div>
                  <div className="relative items-center">

                    <input
                      type={"text"}
                      placeholder={t('numberofbrand')}
                      className="w-[100%] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder"
                    />
                  </div>
        
                </div>

                <div className="flex flex-col space-y-[8px] w-full" >
                  <div className="text-[13px] text-[#4d4d4d] fontBold">
                    {t('desc')}
                    <span className="text-[#8E54E9] ltr:pl-[4px] rtl:pr-[4px]">*</span>
                  </div>
                  <div className="relative items-center">

                    <input
                      type={"textarea"}
                      placeholder={t('desc')}
                      className="w-[100%] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[67px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder"
                    />
                  </div>
        
                </div>

                <div className="w-full h-[40px] flex items-center">
                  <button   onClick={() => [setShowModalMore(false),setShowModalConfirm(true)]}
                        className=' w-[100%] h-[37px] mt-[32px] text-white rounded-[4px] text-[14px] fontBold bg-[#8E54E9] hover:bg-[#6C1CE8]  '>
                        {t('sendmore')}
                    </button>
                    </div>




              </div>


            </div>

          </div>
        </div>
      )}
    </>

  );
};

export default Pricing;
