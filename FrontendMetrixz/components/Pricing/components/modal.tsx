import React from "react";
import { IoClose } from "react-icons/io5";
import { useLanguage } from "../../LanguageContext";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    message: string;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, message }) => {
    const { t, locale } = useLanguage(); // ✅ Move this outside of any condition

    if (!isOpen) return null; // ✅ Keep this condition AFTER hooks

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-opacity-50 bg-black">
            <div className="bg-[#f5f4ff] w-[90%] max-w-[400px] p-6 rounded-lg shadow-lg text-center relative">
                <div className="flex w-full justify-end">
                    <img onClick={onClose} src={'images/icons/close-square.svg'} className="w-[17px] h-auto" />
                </div>
                <button className="mt-4 px-4 py-2 text-[#000] rounded-md">
                    {locale === 'fa' ? (
                        <div className="flex flex-col items-center px-[16px] space-y-[16px]">
                            <img src={'images/icons/danger.svg'} className="w-[17px] h-auto" />
                            <span className="font-bold text-[#4d4d4d]">
                                شما تنها میتوانید یک کسب و کار را تحلیل کنید
                            </span>
                            <span>تازمانی که یک کسب و کار در داشبورد متریکس تحلیل نکرده اید امکان خرید چندین کسب و کار را نخواهید داشت</span>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center space-y-[16px] text-[#4d4d4d] px-[16px]">
                            <img src={'images/icons/danger.svg'} className="w-[17px] h-auto" />
                            <span className="font-bold">
                                You can only analyze one business.
                            </span>
                            <span>You will not be able to purchase multiple businesses until you have analyzed a business in the Metrics dashboard</span>
                        </div>
                    )}
                </button>
      
            </div>
        </div>
    );
};

export default Modal;
