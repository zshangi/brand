import React, { useState, useEffect } from 'react';

const ProgressBar = (props) => {
    const { currentStep, setCurrentStep, previousStep, setPreviousStep } = props;
    const steps = [1, 2, 3];

    const handleStepClick = (step) => {
        setPreviousStep(currentStep); // Update previous step
        setCurrentStep(step);
    };

    const [screenWidth, setScreenWidth] = useState(window.innerWidth); // Store screen width in state

    useEffect(() => {
        const handleResize = () => {
            setScreenWidth(window.innerWidth); // Update screen width on resize
        };

        // Add event listener for window resize
        window.addEventListener('resize', handleResize);

        // Cleanup event listener on component unmount
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    const stepWidth = screenWidth / steps.length; // Adjust step width based on screen width
    const line = stepWidth + (screenWidth / steps.length) - 500; // Adjust line width based on screen width

    const isRTL = document.documentElement.dir === 'rtl'; // Check if the layout is RTL

    return (
        <div className='flex w-[100%] justify-center items-center h-[24px]'>
            <div className="flex w-[100%] h-[24px] justify-start items-center relative">
                <img 
                    src={'/images/icons/more-square.svg'} 
                    className={`icon absolute transition-transform duration-500 ease-in-out`} 
                    style={{ 
                        transform: `translateX(${(isRTL ? -1 : 1) * (currentStep - 1) * (stepWidth + (screenWidth / steps.length) - 495)}px)` 
                    }} 
                />
                {steps.map(step => (
                    <div key={step} className='flex space-x-[20px] rtl:space-x-reverse justify-start items-center w-[100%] text-[14px] font-[400] text-[#4d4d4d]'>
                        <div 
                            onClick={() => handleStepClick(step)}
                            className={`icon flex w-[25px] h-[25px] rounded-full justify-center items-center text-white text-[12px] font-[700] 
                            ${currentStep === step ? null : 'bg-[#4d4d4d]'}`}
                        >
                            <span className='text-[12px] font-[500]'>{step}</span>
                        </div>
                        <span className='text-[12px] font-[500]'>Step{step}</span>
                        {step !== 3 && (
                            <div className="h-[1px] bg-[#DCD9FF] top-[50%]" style={{ width: line }}></div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProgressBar;
