import React, { useEffect, useState } from "react";
import { useTranslation } from 'react-i18next';
import Pie from './Pie';

const LineHorizental = (props) => {
    const { t, i18n } = useTranslation(['public', 'chart']);
    const data = props.data;
    const QA01 = props.QA01
    const [dataLoaded, setDataLoaded] = useState(false);

    const [filteredData, setFilteredData] = useState({}); // Initialize with an empty object
    const colors = ['#6C1CE8', '#B441CA', '#C8C8C8', '#FF9800', '#26A69A', '#D81B60', '#A9A1FF', '#4d4d4d', '#EE6002', '#9E9E9E', '#75AAFF', '#FFC701', '#8E54E9', '#04D826', '#A6218C', '#61C4D4', '#1300DF'];
    useEffect(() => {
        if (data){
            setDataLoaded(true)
        }
        const qbFields = Object.keys(data).reduce(
            (result, key) => {
                if (key.startsWith("QB")) {
                    result[key] = parseFloat(data[key]) || 0;
                }
                return result;
            },
            {}
        );
        setFilteredData(qbFields);
    
    }, [data]);

    const totalCost = Object.values(filteredData).reduce((acc, value) => acc + value, 0);

    const convertNumberToPersian = (number) => {
        const persianDigits = '۰۱۲۳۴۵۶۷۸۹';
        return number.toString().replace(/\d/g, (digit) => persianDigits[digit]);
    };

    const formatNumber = (number) => {
        return i18n.language === 'fa'
            ? convertNumberToPersian(number.toLocaleString('fa-IR'))
            : number.toLocaleString();
    };

    return (
        <>
                <div className='flex flex-col w-[100%] h-[1060px] bg-[#F5F4FF] rounded-[20px] p-[24px] text-[#4d4d4d]'>
                    <div className="w-full justify-end">
                        {/* <img src={'/images/icons/menu.svg'} className="float-right rtl:float-left w-[17px] h-[17px]"/> */}
                    </div>

                    <div className="w-[100%] h-[167px]">
                        <div className="flex flex-col float-left w-[60%]    h-[167px] ">
                            <Pie data={filteredData} colors={colors} />
                        </div>

                        <div className="flex flex-col justify-center px-[15px] space-y-[8px] float-right w-[40%]  h-[167px]">
                            <span className='text-[10px] font-[700]'>{t('chart:communicationCost')}</span>
                            <span className='text-[11px] font-[400] text-[#7F8184]'>{t('chart:I1_text', { AP: `${QA01}` })}</span>
                            <span className='text-[12px] font-[700]'>{formatNumber(totalCost)} <span className='text-[11px] font-[400]'>{t('public:currency')}</span></span>
                        </div>
                    </div>

                    <div className='flex flex-col w-[100%]'>
                        <div className="w-full">
                        {Object.entries(filteredData)
                                .slice(0, 17) // Limit to the first 18 entries
                                ?.map(([key, value], index) => {
                                    const percentage = totalCost > 0 ? (value / totalCost) * 100 : 0;
                                    const color = colors[index % colors.length];
                                    return (
                                    <div
                                        key={key}
                                        className="flex flex-col w-[100%] h-[49px] text-[14px] font-[400]"
                                    >
                                        <div className="flex w-[100%] h-[20px] text-[14px] font-[400] text-[#4d4d4d]">
                                            <div className="float-left w-[70%] text-[11px] font-[400]">{t(`chart:${key}`)}</div>
                                            <div className="float-right w-[30%] ltr:text-right rtl:text-left text-[11px] font-[400]">
                                                {formatNumber(value)} {t('public:currency')}
                                            </div>
                                        </div>
                                        <div className="flex w-[100%] h-[12px] items-end">
                                            <div className="w-full bg-gray-200 rounded-full h-1 ">
                                                <div
                                                    className="h-1 rounded-full"
                                                    style={{ width: `${percentage}%`, backgroundColor: color }}
                                                ></div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            
        </>
    );
};

export default LineHorizental;
