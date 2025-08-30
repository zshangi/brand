import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import Spinner from 'react-bootstrap/Spinner';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';
import ResultModal from './components/ResultModal';

const AdminDashboard = () => {
  const { t } = useTranslation(['public', 'analysis', 'overview']);
  const [dataseries, setDataseries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openAccordion, setOpenAccordion] = useState(null);
  const [question, setQuestion] = useState(1)
  const [showQuestion, setShowQuestion] = useState(false)
  const [showEditBox, setShowEditBox] = useState(false)
  const [datasey, setDatasery] = useState(0)
  // Report
  const [resultModalShow, setResultModalShow] = useState(false)

  useEffect(() => {
    axios
      .get('/api/v1/analysis/admin/data-series/')
      .then((response) => {
        setLoading(false);
        setDataseries(response.data);
        console.log(dataseries)
      })
      .catch((error) => {
        console.error('Error fetching data series:', error);
      });
  }, []);

  const toggleAccordion = (id) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  return (
    // <div className='flex justify-center p-[50px]'>
    //   {loading ? (
    //     <Spinner animation="border" />
    //   ) : (
    //     <div className='w-[70%]'>
    //       {/* Table header */}
    //       <div className='flex justify-between border-b-[1px] border-b-[#8E55E9] font-[700]   text-[#8E55E9]'>
    //         <div className='text-right w-1/4'> دسته اطلاعات</div>
    //         <div className='text-right w-1/4'>شرکت</div>
    //         <div className='text-right w-1/4'>برند</div>
    //         <div className='text-center w-1/4'>تاریخ درخواست گزارش </div>
    //       </div>

    //       {/* Table rows */}
    //       {dataseries.map((item, index) => (
    //         <>
    //           <div key={item._id}>
    //             <div

    //               className={`flex justify-between items-center h-[50px] p-2 text-[#4d4d4d] cursor-pointer ${index % 2 === 1 ? 'bg-[#f5f4ff]' : ''
    //                 }`}
    //             >
    //               <div className='w-1/5'>
    //                 <Link to={`/admin-questionlist/${item._id}`}>{item.name}</Link>
    //               </div>
    //               <div className='w-1/5'>{item.brandprofile.company.name}</div>
    //               <div className='w-1/5'>{item.brandprofile.name}</div>
    //               <div className='text-center w-1/5'>{format(new Date(item.dateReportRequest), 'yyyy-MM-dd')}</div>
    //               {/* <div className='flex justify-center w-1/5'> 
    //                 {item.reportSubmit ?
    //                   <a href={item?.report?.file} download={'file'} className="text-blue-500">
    //                    download
    //                 </a>
    //                   :
    //                   <button onClick={() => [setResultModalShow(true), setDatasery(item._id)]}>Report</button>

    //                 }
    //               </div> */}

    //             </div>


    //           </div>


    //           {resultModalShow &&
    //             <ResultModal datasery={datasey} onclick={() => setResultModalShow(!resultModalShow)} />
    //           }
    //         </>
    //       ))}
    //     </div>
    //   )}
    // </div>
    <></>
  );
};

export default AdminDashboard;
