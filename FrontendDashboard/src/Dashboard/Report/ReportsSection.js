import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Report from './components/Report';
import { Button } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa'; // Importing icons

const ReportSection = ({ brands, selectedBrand, setSelectedBrand }) => {
  const { t } = useTranslation(['public', 'analysis', 'chart']);
  const [report, setReport] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);

  const { id } = useParams();

  useEffect(() => {
    if (selectedBrand) {
      axios
        .get(`/api/v1/report/section-report/${id}/`)
        .then((response) => {
          setReport(response.data);
        })
        .catch((error) => {
          console.error('Error fetching reports:', error);
        });
    }
  }, [selectedBrand]);

  const handleNext = () => {
    setCurrentPage((prevPage) => Math.min(prevPage + 1, report?.length - 1));
  };

  const handlePrevious = () => {
    setCurrentPage((prevPage) => Math.max(prevPage - 1, 0));
  };

  return (
    <div className="flex flex-col items-center space-y-8" style={{ width: '100%' }}>

      
      <div className="flex flex-col w-full justify-center items-center h-[700px] bg-[#F5F4FF] rounded-[12px] p-8">
        {report?.length > 0 && (
          <Report report={report[currentPage]} />
        )}

        <div className="flex justify-center items-center space-x-[24px]  w-full mt-4" style={{ direction: 'ltr' }}>
          <div className='flex space-x-[24px]'>
          <Button onClick={handlePrevious} disabled={currentPage === 0}>
            <img src={'/images/icons/arrow-left.svg'} />
          </Button>
          <Button onClick={handleNext} disabled={currentPage === report?.length - 1}>
            <img src={'/images/icons/arrow-right.svg'} />
          </Button>
          </div>
          <span className="text-[#8E54E9] text-[12px] font-[500]">
            {`${currentPage + 1} of ${report?.length}`}
          </span>


        </div>
      </div>
    </div>
  );
};

export default ReportSection;
