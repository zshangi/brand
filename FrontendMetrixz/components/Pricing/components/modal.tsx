import React from "react";
import { IoClose } from "react-icons/io5";
import { useLanguage } from "../../LanguageContext";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    text: string
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title,text }) => {
    const { t, locale } = useLanguage(); // ✅ Move this outside of any condition

    if (!isOpen) return null; // ✅ Keep this condition AFTER hooks

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-opacity-50 bg-black">
            <div className="bg-[#f5f4ff] w-[90%] max-w-[450px] h-[300px] p-6 rounded-lg shadow-lg text-center relative">
                <div className="flex w-full justify-end">
                    <img onClick={onClose} src={'/images/icons/close-square.svg'} className="w-[17px] h-auto" />
                </div>
                <div className="mt-4 px-4 py-2 text-[#000] rounded-md">
                        <div className="flex flex-col items-center px-[16px] space-y-[32px]">
                            <img src={'/images/icons/danger.svg'} className="w-[17px] h-auto" />
                            <span className="font-bold text-[#4d4d4d]">
                               {title}
                            </span>
                            <span>{text}</span>
                        </div>
                 
                </div>
      
            </div>
        </div>
    );
};

export default Modal;





