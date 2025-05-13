import React, { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import dayjs from 'dayjs';
import TopBrand from './components/TopBrand'
import * as XLSX from 'xlsx'; // Import xlsx for Excel export

const Questionlist = (props) => {

    const { t } = useTranslation(['public', 'analysis', 'overview']);

    const brands = props.brands
    const setSelectedBrand = props.setSelectedBrand
    const selectedBrand = props.selectedBrand
    const selectedBrandName = props.selectedBrandName
    const setSelectedBrandName = props.setSelectedBrandName

    const [datasery, setDatasery] = useState()
    const [dataLoaded, setDataLoaded] = useState(false)


    const [openAccordion, setOpenAccordion] = useState(null);
    const [question, setQuestion] = useState(1)
    const [showQuestion, setShowQuestion] = useState(false)
    const [showEditBox, setShowEditBox] = useState(false)


    const toggleAccordion = (id) => {
        setOpenAccordion(openAccordion === id ? null : id);
    };

    const { id } = useParams();
    const [questionItems, setquestionItems] = useState([])

    useEffect(() => {


        axios.get(`/api/v1/analysis/data-series/byid/${id}/`)
            .then(response => {
                setDatasery(response.data);

                setquestionItems([
                    { id: 1, title: `1:  ${t('analysis:questlist_1_title')}`, desc: `${t('analysis:questlist_1_text')}`, color: '#75AAFF', link: `/overview/${id}`, percentComplete: `${datasery?.questionoverview?.percentComplete}` },
                    { id: 2, title: `2:  ${t('analysis:questlist_2_title')}`, desc: `${t('analysis:questlist_2_text')}`, color: '#FFC701', link: `/commiunications/${id}`, percentComplete: `${datasery?.questioncommiunications?.percentComplete}` },
                    { id: 3, title: `3:  ${t('analysis:questlist_3_title')}`, desc: `${t('analysis:questlist_3_text')}`, color: '#8E54E9', link: `/salesProcess/${id}`, percentComplete: `${datasery?.questionsalesprocess?.percentComplete}` },
                    { id: 4, title: `4:  ${t('analysis:questlist_4_title')}`, desc: `${t('analysis:questlist_4_text')}`, color: '#04D826', link: `/systemCapacity/${id}`, percentComplete: `${datasery?.questionsystemcapacity?.percentComplete}` },
                    { id: 5, title: `5:  ${t('analysis:questlist_5_title')}`, desc: `${t('analysis:questlist_5_text')}`, color: '#75AAFF', link: `/feedback/${id}`, percentComplete: `${datasery?.questionfeedback?.percentComplete}` },
                ]);
                console.log(datasery)
                setDataLoaded(true)

            })
            .catch(error => {
                console.error('Error fetching DataSery:', error);
                console.log('test')

            });


    }, [selectedBrand, id, datasery]);



    const exportToExcel = () => {
        const workbook = XLSX.utils.book_new();
    
        const sheets = [
            { data: datasery?.questionoverview, name: "Overview", translationKey: 'overview' },
            { data: datasery?.questioncommiunications, name: "Communications", translationKey: 'communications' },
            { data: datasery?.questionsalesprocess, name: "Sales Process", translationKey: 'salesProcess' },
            { data: datasery?.questionsystemcapacity, name: "System Capacity", translationKey: 'systemCapacity' },
            { data: datasery?.questionfeedback, name: "Feedback", translationKey: 'feedback' },
        ];
    
        sheets.forEach(sheet => {
            if (sheet.data) {
                const dataArray = Object.entries(sheet.data).map(([key, value]) => [
                    t(`${sheet.translationKey}:${key}`), // Use translated text
                    value
                ]);
                const worksheet = XLSX.utils.aoa_to_sheet([["Question", "Answer"], ...dataArray]);
                XLSX.utils.book_append_sheet(workbook, worksheet, sheet.name);
            }
        });
    
        XLSX.writeFile(workbook, `Questions_${id}.xlsx`);
    };
    

    return (
        <>
            {dataLoaded ?

                <div className='flex flex-col   items-center space-y-[16px] overflow-hidden' style={{ width: '100%', height: '100%' }} >

                    <TopBrand brand={datasery} />




                    <button onClick={exportToExcel} className="bg-blue-500 text-white p-2 rounded">Export to Excel</button>





                    <>
                        <div className='flex w-full justify-center space-x-1 text-[#4d4d4d]'>
                            <button className='flex w-1/5 p-2 justify-center bg-[#F4F5FF]  m-1 hover:bg-[#DCD9FF]  focus:bg-[#DCD9FF]'
                                onClick={() => {
                                    setShowQuestion(true);
                                    setQuestion(1);
                                }}>Over view</button>

                            <button className='flex w-1/5 p-2 justify-center bg-[#F4F5FF]  m-1 hover:bg-[#DCD9FF]  focus:bg-[#DCD9FF]'
                                onClick={() => {
                                    setShowQuestion(true);
                                    setQuestion(2);
                                }}>Communications</button>

                            <button className='flex w-1/5 p-2 justify-center bg-[#F4F5FF]  m-1 hover:bg-[#DCD9FF]  focus:bg-[#DCD9FF]'
                                onClick={() => {
                                    setShowQuestion(true);
                                    setQuestion(3);
                                }}>Sales process</button>

                            <button className='flex w-1/5 p-2 justify-center bg-[#F4F5FF]  m-1 hover:bg-[#DCD9FF]  focus:bg-[#DCD9FF]'
                                onClick={() => {
                                    setShowQuestion(true);
                                    setQuestion(4);
                                }}>System Capacity</button>

                            <button className='flex w-1/5 p-2 justify-center bg-[#F4F5FF]  m-1 hover:bg-[#DCD9FF]  focus:bg-[#DCD9FF]'
                                onClick={() => {
                                    setShowQuestion(true);
                                    setQuestion(5);
                                }}>Feedback</button>




                        </div>

                    </>

                    <div className='flex flex-col w-full items-start  pb-[56px] pr-[36px] pl-[36px]'>
                        {showQuestion && question == 1 &&

                            <div className='flex flex-col w-full bg-[#f5f4ff] p-3 mb-[8px] space-y-[16px] rounded-[20px] text-[#4d4d4d]'>
                                {Object.entries(datasery.questionoverview || {})
                                    .filter(([key]) => key.startsWith('QA')) // Filter keys that start with 'QA'
                                    .map(([key, value]) => (
                                        <div key={key}>
                                            {t(`overview:${key}`, { QA01: datasery?.brandprofile?.initialsettingbrand?.QA01 })}: {value}
                                        </div>
                                    ))}
                            </div>
                        }
                        {showQuestion && question == 2 &&
                            <div className='flex flex-col w-full bg-[#f5f4ff] p-3 mb-[8px] space-y-[16px] rounded-[20px] text-[#4d4d4d]'>

                                {Object.entries(datasery?.questioncommiunications || {})
                                    .filter(([key]) => key.startsWith('Q')) // Filter keys that start with 'Q'
                                    .map(([key, value]) => (
                                        <div key={key}>
                                            {t(`commiunications:${key}`, { QA01: `${datasery?.brandprofile?.initialsettingbrand?.QA01}` })} {value}
                                        </div>
                                    ))}
                            </div>
                        }
                        {showQuestion && question == 3 &&

                            <div className='flex flex-col w-full bg-[#f5f4ff] p-3 mb-[8px] space-y-[16px] rounded-[20px] text-[#4d4d4d]'>

                                {Object.entries(datasery.questionsalesprocess || {})
                                    .filter(([key]) => key.startsWith('Q')) // Filter keys that start with 'Q'
                                    .map(([key, value]) => (
                                        <div key={key}>
                                            {t(`salesProcess:${key}`, { QA07: `${datasery?.brandprofile?.initialsettingbrand?.QA07}` })} {value}
                                        </div>
                                    ))}
                            </div>
                        }
                        {showQuestion && question == 4 &&

                            <div className='flex flex-col w-full bg-[#f5f4ff] p-3 mb-[8px] space-y-[16px] rounded-[20px] text-[#4d4d4d]'>

                                {Object.entries(datasery.questionsystemcapacity || {})
                                    .filter(([key]) => key.startsWith('Q')) // Filter keys that start with 'Q'
                                    .map(([key, value]) => (
                                        <div key={key}>
                                            {t(`systemCapacity:${key}`, { QA07: `${datasery?.brandprofile?.initialsettingbrand?.QA07}` })} {value}
                                        </div>
                                    ))}
                            </div>
                        }
                        {showQuestion && question == 5 &&

                            <div className='flex flex-col w-full bg-[#f5f4ff] p-3 mb-[8px] space-y-[16px] rounded-[20px] text-[#4d4d4d]'>

                                {Object.entries(datasery.questionfeedback || {})
                                    .filter(([key]) => key.startsWith('Q')) // Filter keys that start with 'Q'
                                    .map(([key, value]) => (
                                        <div key={key}>
                                            {t(`feedback:${key}`, { QA07: `${datasery?.brandprofile?.initialsettingbrand?.QA07}` })} {value}
                                        </div>
                                    ))}
                            </div>
                        }



                    </div>




                </div>

                :
                <div>Loading</div>
            }
        </>
    )
}

export default Questionlist
