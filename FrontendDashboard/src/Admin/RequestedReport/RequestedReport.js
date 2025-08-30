import React, { useState, useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';
import dayjs from 'dayjs';
import ReportTable from './components/ReportTable';
// import TopBrand from './components/TopBrand'
import * as XLSX from 'xlsx'; // Import xlsx for Excel export
// import ReviewAnswers from './components/ReviewAnswers';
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

    const [report, setReport] = useState()
    const [dataLoaded, setDataLoaded] = useState(false)


    const [openAccordion, setOpenAccordion] = useState(null);
    const [question, setQuestion] = useState(1)
    const [showQuestion, setShowQuestion] = useState(true)
    const [showEditBox, setShowEditBox] = useState(false)


    const toggleAccordion = (id) => {
        setOpenAccordion(openAccordion === id ? null : id);
    };

    const { id } = useParams();

    useEffect(() => {


        axios.get(`/api/v1/report/requested-report/`)
            .then(response => {
                setReport(response.data);
                setDataLoaded(true)

            })
            .catch(error => {
                console.error('Error fetching DataSery:', error);

            });


    }, []);



    // const exportToExcel = () => {
    //     const workbook = XLSX.utils.book_new();

    //     const sheets = [
    //         { data: datasery?.questionoverview, name: "Overview", translationKey: 'overview' },
    //         { data: datasery?.questioncommiunications, name: "Communications", translationKey: 'communications' },
    //         { data: datasery?.questionsalesprocess, name: "Sales Process", translationKey: 'salesProcess' },
    //         { data: datasery?.questionsystemcapacity, name: "System Capacity", translationKey: 'systemCapacity' },
    //         { data: datasery?.questionfeedback, name: "Feedback", translationKey: 'feedback' },
    //     ];

    //     sheets.forEach(sheet => {
    //         if (sheet.data) {
    //             const dataArray = Object.entries(sheet.data).map(([key, value]) => [
    //                 t(`${sheet.translationKey}:${key}`), // Use translated text
    //                 value
    //             ]);
    //             const worksheet = XLSX.utils.aoa_to_sheet([["Question", "Answer"], ...dataArray]);
    //             XLSX.utils.book_append_sheet(workbook, worksheet, sheet.name);
    //         }
    //     });

    //     XLSX.writeFile(workbook, `Questions_${id}.xlsx`);
    // };


    return (
        <>
            {dataLoaded ?

                <div className='flex flex-col   items-center space-y-[16px] overflow-hidden' style={{ width: '100%', height: '100%' }} >

                    {/* <TopBrand brand={datasery} /> */}




                    {/* <button onClick={exportToExcel} className="bg-blue-500 text-white p-2 rounded">Export to Excel</button> */}




<ReportTable reports={report}/>



           








                </div>

                :
                <div>Loading</div>
            }
        </>
    )
}

export default Questionlist
