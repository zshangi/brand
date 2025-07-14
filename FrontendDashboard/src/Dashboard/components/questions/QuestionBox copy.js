import React, { useState, useRef, useEffect } from 'react';
import ProgressBar from './ProgressBar';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const QuestionBox = (props) => {
  const { t, i18n } = useTranslation();
  const steps = props.steps;
  const stepPages = props.stepPages;

  const setBrandProfileId = props.setBrandProfileId;
  const getData = props.getData;
  const setGetData = props.setGetData;
  const datasery = props.datasery;
  const setDatasery = props.setDatasery;
  const showModalSubmit = props.showModalSubmit;
  const setShowModalSubmit = props.setShowModalSubmit;

  const [currentStep, setCurrentStep] = useState(0);
  const [previousStep, setPreviousStep] = useState(0);
  const brandProfileId = props.brandProfileId;

  const [data, setData] = useState();
  const [url, setUrl] = useState();

  const containerRef = useRef(null); // 🌟 ADD THIS
  const [validateFields, setvalidateFields] = useState(true)
  const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);

  const getAnimationClass = () => {
    return i18n.language === 'fa' ? 'slide-in-from-left-bounce' : 'slide-out-to-left-bounce';
  };

  const StepComponent = stepPages[currentStep];

  const handleStepChange = (newStep) => {
    setPreviousStep(currentStep);
    setCurrentStep(newStep);
  };

  // 🌟 SCROLL TO TOP ON STEP CHANGE
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentStep]);


  return (
    <>
      <div
        className="flex flex-col w-full items-center space-y-[30px] px-[120px]  justify-start  "
        ref={containerRef}
      >
        <div className="flex justify-start items-start w-full">
          <ProgressBar
            steps={Array.from({ length: steps.length })}
            currentStep={currentStep}
            setCurrentStep={setCurrentStep}
            onStepChange={handleStepChange}
            previousStep={previousStep}
            setPreviousStep={setPreviousStep}
            validateFields={validateFields}
            setvalidateFields={setvalidateFields}
            isAlertModalVisible={isAlertModalVisible}
            setIsAlertModalVisible={setIsAlertModalVisible}
          />
        </div>

        <div className="flex flex-col w-[100%] ltr:pl-[20px] rtl:pr-[20px] items-start justify-start overflow-x-hidden">
          <div className={`flex w-full justify-start items-start ${getAnimationClass()}`}>
            {StepComponent && (
              <StepComponent
                brandProfileId={brandProfileId}
                setBrandProfileId={setBrandProfileId}
                getAnimationClass={getAnimationClass()}
                data={data}
                setData={setData}
                url={url}
                setUrl={setUrl}
                getData={getData}
                setGetData={setGetData}
                steps={steps}
                showModalSubmit={showModalSubmit}
                setShowModalSubmit={setShowModalSubmit}
                datasery={datasery}
                setDatasery={setDatasery}
                currentStep={currentStep}
                setCurrentStep={setCurrentStep}
                previousStep={previousStep}
                setPreviousStep={setPreviousStep}
                validateFields={validateFields}
                setvalidateFields={setvalidateFields}
                isAlertModalVisible={isAlertModalVisible}
                setIsAlertModalVisible={setIsAlertModalVisible}

              />
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default QuestionBox;
