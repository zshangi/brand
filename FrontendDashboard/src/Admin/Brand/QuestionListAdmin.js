import React, { useState, useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import dayjs from 'dayjs';
import TopBrand from './components/TopBrand'
import * as XLSX from 'xlsx'; // Import xlsx for Excel export
import ReviewAnswers from './components/ReviewAnswers';
const Questionlist = (props) => {

    const { t } = useTranslation(['public', 'analysis', 'overview']);
    // Inside your component

  const [activeTab, setActiveTab] = useState(1); // Default: "چشم انداز" is active

  // Optional: Sync question and showQuestion when tab changes
  const handleTabClick = (q) => {
    setQuestion(q);
    setShowQuestion(true);
    setActiveTab(q); // Update active tab
  };
    const brands = props.brands
    const setSelectedBrand = props.setSelectedBrand
    const selectedBrand = props.selectedBrand
    const selectedBrandName = props.selectedBrandName
    const setSelectedBrandName = props.setSelectedBrandName

    const [datasery, setDatasery] = useState()
    const [dataLoaded, setDataLoaded] = useState(false)


    const [openAccordion, setOpenAccordion] = useState(null);
    const [question, setQuestion] = useState(1)
    const [showQuestion, setShowQuestion] = useState(true)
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




                    {/* <button onClick={exportToExcel} className="bg-blue-500 text-white p-2 rounded">Export to Excel</button> */}





 <div className='flex w-full justify-center space-x-1 text-[#4d4d4d] px-[50px]'>
      {/* چشم انداز */}
      <button
        className={`flex w-1/5 p-2 justify-center m-1 rounded ${
          activeTab === 1
            ? 'bg-[#DCD9FF]'
            : 'bg-[#F4F5FF] hover:bg-[#DCD9FF]'
        }`}
        onClick={() => handleTabClick(1)}
      >
        چشم انداز
      </button>

      {/* ارتباطات و نقاط تماس */}
      <button
        className={`flex w-1/5 p-2 justify-center m-1 rounded ${
          activeTab === 2
            ? 'bg-[#DCD9FF]'
            : 'bg-[#F4F5FF] hover:bg-[#DCD9FF]'
        }`}
        onClick={() => handleTabClick(2)}
      >
        ارتباطات و نقاط تماس
      </button>

      {/* نقاط فروش */}
      <button
        className={`flex w-1/5 p-2 justify-center m-1 rounded ${
          activeTab === 3
            ? 'bg-[#DCD9FF]'
            : 'bg-[#F4F5FF] hover:bg-[#DCD9FF]'
        }`}
        onClick={() => handleTabClick(3)}
      >
        نقاط فروش
      </button>

      {/* ظرفیت سیستمی */}
      <button
        className={`flex w-1/5 p-2 justify-center m-1 rounded ${
          activeTab === 4
            ? 'bg-[#DCD9FF]'
            : 'bg-[#F4F5FF] hover:bg-[#DCD9FF]'
        }`}
        onClick={() => handleTabClick(4)}
      >
        ظرفیت سیستمی
      </button>

      {/* فرآیند فروش */}
      <button
        className={`flex w-1/5 p-2 justify-center m-1 rounded ${
          activeTab === 5
            ? 'bg-[#DCD9FF]'
            : 'bg-[#F4F5FF] hover:bg-[#DCD9FF]'
        }`}
        onClick={() => handleTabClick(5)}
      >
        فرآیند فروش
      </button>

      {/* بازخوردها */}
      <button
        className={`flex w-1/5 p-2 justify-center m-1 rounded ${
          activeTab === 6
            ? 'bg-[#DCD9FF]'
            : 'bg-[#F4F5FF] hover:bg-[#DCD9FF]'
        }`}
        onClick={() => handleTabClick(6)}
      >
        بازخوردها
      </button>
    </div>




                    <div className='flex flex-col w-full items-start  px-[40px] '>
                        {showQuestion &&

                            <ReviewAnswers dataseriesId={id} questionnaireId={question} />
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
