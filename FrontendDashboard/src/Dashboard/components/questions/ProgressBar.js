import React, { useState, useEffect } from "react";
import "../../../style/StepBar.css"; // External CSS for styling
import { useTranslation } from "react-i18next";
import { formatNumber } from '../../../utils/numberUtils';

const StepBar = ({ steps, currentStep, onStepChange, setCurrentStep, previousStep, setPreviousStep,validateFields,setvalidateFields,setIsAlertModalVisible,isAlertModalVisible }) => {
  const { t } = useTranslation(['public', 'analysis', 'overview']);

  const { i18n } = useTranslation();
  const isRTL = i18n.language === 'fa';
  const [activeStep, setActiveStep] = useState(currentStep);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleClick = (step) => {
    if (validateFields){
    if (!isTransitioning && step !== activeStep) {
      setIsTransitioning(true);
      setActiveStep(step);
      setCurrentStep(step)
      onStepChange(step);
    }
  }else{
    setIsAlertModalVisible(true)
  }
  };

  useEffect(() => {
    if (isTransitioning) {
      const timer = setTimeout(() => {
        setIsTransitioning(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isTransitioning]);

  const calculateLeftPosition = (stepIndex) => {
    const totalSteps = steps.length;
    const stepWidth = 80;
    const stepSpacing = (95 / (totalSteps - 1));
    const iconAdjustment = stepWidth / 2;
    return `calc(${stepSpacing * stepIndex}% - ${iconAdjustment - 20}px )`;
  };
  useEffect(() => {
    setActiveStep(currentStep);
  }, [currentStep]);

  return (
    <div className="step-bar-container mt-[10px] mb-[10px] pt-[10px]">
      {steps.map((step, index) => (
        <React.Fragment key={index} className="flex space-x-[16px] rtl:space-x-reverse">
          <div
            className={`step ${activeStep === index ? "active" : ""}`}
            onClick={() => handleClick(index)}
          >
            {activeStep === index && !isTransitioning ? (
              null
            ) : (
              formatNumber(index + 1, i18n.language)
            )}
          </div>
            <span className="pl-[5px] pr-[5px] text-[11px] text-[#8e54e9]">{t('public:step')} {formatNumber(index + 1, i18n.language)}</span>
          {/* Step connector */}
          {index < steps.length - 1 && (
            <div
              className={`step-connector  mr-[25px] ml-[25px] ${activeStep > index ? "completed" : ""
                }`}
            />
          )}
        </React.Fragment>
      ))}

      {/* The moving image that transitions from one step to another */}
      <img
        src="/images/icons/more-square.svg"
        alt="transitioning-step"
        className={`transitioning-icon ${isTransitioning ? "moving" : ""} `}
        style={{
          ...(isRTL ? { right: calculateLeftPosition(activeStep) } : { left: calculateLeftPosition(activeStep) }),
        }}
      />
    </div>
  );
};

export default StepBar;
