import React from 'react';
import { formatNumber } from '../../../utils/numberUtils';
import { useTranslation } from 'react-i18next'; // Assuming you're using i18n for translations
import i18n from '../../../i18n';

const LineChart = (props) => {
    const { t } = useTranslation();  // Use translation hook

    // Define data_name object with translation for keys
    const data_name = { 
        "I13": t('chart:I13'), 
        "I14": t('chart:I14'), // Use correct key 'I14' instead of 'I13'
        "I15": t('chart:I15'), 
        "I16": t('chart:I16'),
        "I17": t('chart:I17'),
        "I18": t('chart:I18'),
        "I19": t('chart:I19'),
        "I20": t('chart:I20')
        // Add other entries as needed
    };

    const data = props.data;
    const colors = ['#6C1CE8', '#B441CA', '#C8C8C8', '#FF9800', '#26A69A', '#D81B60', '#A9A1FF', '#4d4d4d', '#EE6002', '#9E9E9E', '#75AAFF', '#FFC701', '#8E54E9', '#04D826', '#A6218C', '#61C4D4','#1300DF'];

    return (
        <div className='flex flex-col w-[100%]'>
            <div className='flex flex-col w-[100%]'>
                <div className="flex flex-col  space-y-[32px] w-full">
                    {Object.entries(data)?.map(([key, value], index) => {
                        const color = colors[index % colors.length]; // Cycle through colors
                        const percentage = value * 10; // Directly using the value as percentage from the backend

                        return (
                            <div
                                key={key}
                                className="flex flex-col w-[100%] h-[50px] text-[14px]   font-[400]"
                            >
                                <div className="flex w-[100%] h-[20px] text-[14px] font-[400] text-[#4d4d4d]">
                                    <div className="float-left w-[70%] text-[12px] font-[400]">
                                        {data_name[key] || key} {/* Access data_name using key */}
                                    </div>
                                    <div className="float-right w-[30%] ltr:text-right rtl:text-left text-[11px] font-[400]">
                                        {formatNumber(value, i18n.language)} {t('public:percent')}
                                    </div>
                                </div>
                                <div className="flex w-[100%] h-[15px] items-end">
                                    <div className="w-full bg-gray-200 rounded-full h-1  ">
                                        <div
                                            className="h-1 rounded-[10px]"
                                            style={{ width: `${percentage}%`, backgroundColor: color }} // Use percentage directly from the backend
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default LineChart;
