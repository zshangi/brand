import React, { useRef, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Form, Dropdown, FormControl, Button } from 'react-bootstrap';
import MultiSelectDropdown from '../../components/MultiSelectDropdown'
import axios from 'axios';


const AlertModal = (props) => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const { t } = useTranslation(['public', 'addBusiness']);
  const modalRef = useRef(null);
  const onClick = props.onClick
  const [users, setusers] = useState()
  const [dropdownOpen, setDropdownOpen] = useState(false);
   const [email, setEmail] = useState()
    const[sendMessage,setSendMessage] = useState(false)
  useEffect(() => {
      axios.get(`/api/v1/users/`)
        .then((response) => {
          setusers(response.data);
        })
        .catch((error) => {
          console.error('Error fetching inbox:', error);
        });

    
  }, []);
  const handleSend = () =>{
    setSendMessage(true)

  }

  return (
    <>
      <div className="flex justify-center items-center overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none text-[#4D4D4D]">
        <div ref={modalRef} className="relative w-[445px] h-[344px]">
          <div className="border-0 rounded-[20px] shadow-lg relative flex flex-col w-[446px] bg-[#fff] outline-none focus:outline-none p-[15px]">
            <div className="flex ltr:justify-end rtl:justify-start w-full h-[20px] cursor-pointer">
              <img onClick={onClick} src={'/images/icons/close-square.svg'} />
            </div>

            <div className="flex flex-col w-full justify-center items-start p-[30px] text-center space-y-[25px]">
                {sendMessage ?
                <>پیام شما با موفقیت ارسال شد</>
                :

              <Form className={`flex flex-col  w-[100%] max-w-[490px] items-start justify-center space-y-[32px] text-[12px] `}>

                <div className='flex w-full  space-x-[20px] rtl:space-x-reverse'>
                  <Form.Group className="flex flex-col space-y-[8px] w-full" controlId="exampleForm.ControlInput1">
                    <Form.Label className="flex text-start text-[13px] text-[#4d4d4d]  ">
                      دریافت کننده
                      <span className="text-[#8E54E9] pl-[4px] rtl:pr-[4px]">*</span>
                    </Form.Label>
                    <div className="relative items-center w-[100%]">
                      <img src={'/images/icons/sms.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" />
                {users &&
                 
                             <MultiSelectDropdown
              list={users}
              displayKey="email"
              selectedItems={email}
              setSelectedItems={setEmail}
              searchable={true}
            />
                }
                    </div>
                  </Form.Group>


                </div>


                <div className='flex w-full  space-x-[20px] rtl:space-x-reverse'>
                  <Form.Group className="flex flex-col space-y-[8px] w-full" controlId="exampleForm.ControlInput1">
                    <Form.Label className="flex text-start  text-[13px] text-[#4d4d4d]  ">
                      موضوع پیام
                      <span className="text-[#8E54E9] pl-[4px] rtl:pr-[4px]">*</span>
                    </Form.Label>
                    <div className="relative items-center w-[100%]">
                      <img src={'/images/icons/sms.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" />

                      <Form.Control
                        type="text"
                        className="w-[100%] max-w-[490px] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[37px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder"
                      />
                    </div>
                  </Form.Group>


                </div>
                <Form.Group className="flex flex-col space-y-[8px] w-full" controlId="exampleForm.ControlInput1">
                  <Form.Label className="flex text-start  text-[13px] text-[#4d4d4d]  ">
                    متن پیام
                  </Form.Label>
                  <div className="relative items-center">
                    <img src={'/images/icons/lock.svg'} className="absolute ltr:left-[16px] rtl:right-[16px] top-[8px]" />

                    <Form.Control
                      as="textarea" rows={3}

                      className="flex items-start w-[100%] max-w-[490px] pt-2 pb-2 ltr:pl-[48px] rtl:pr-[48px] h-[107px] bg-[#F5F4FF] rounded-[4px] focus:outline-none focus:ring-0 custom-placeholder"
                    />
                  </div>
                </Form.Group>



                <Button onClick = {handleSend}
                  className=' w-[100%] max-w-[500px] h-[37px] text-white rounded-[4px] text-[14px]   bg-[#8E54E9] hover:bg-[#6C1CE8]  '>
                  ارسال پیام

                </Button>




              </Form>
              }
            </div>
          </div>
        </div>
      </div>
      <div className="opacity-60 fixed inset-0 z-40 bg-black"></div>
    </>
  );
};

export default AlertModal;
