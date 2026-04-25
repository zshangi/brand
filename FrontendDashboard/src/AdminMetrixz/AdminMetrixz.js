




import React, { useEffect, useState, useRef, use } from 'react';
import Breadcrumb from './components/Breadcrumb';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import axios from 'axios';
import { formatNumber } from '../utils/numberUtils';
import { sampleChartData } from '../utils/sampleChartData';
import { useLocation } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import AlertModal from '../Dashboard/components/AlertModal';


// import charts********************************************
import LineHorizental from '../Dashboard/charts/components/charts/LineHorizental';
import AreaChart from '../Dashboard/charts/components/charts/AreaChart';
import GaugeChart from '../Dashboard/charts/components/charts/Gauge';
import BarSimpel from '../Dashboard/charts/components/charts/BarSimpel';
import Pie_rounded from '../Dashboard/charts/components/charts/Pie_rounded'
import FunnelCh from '../Dashboard/charts/components/charts/Funnel_Ch';
import CustomShapeBarChart from '../Dashboard/charts/components/charts/CustomShapeBarChart'
import CartChart from '../Dashboard/charts/components/CartChart';
import StackedBarChart from '../Dashboard/charts/components/charts/StackedBarChart';
// **********************************************************

const AdminMetrixz = (props) => {
  const { t, i18n } = useTranslation(['public', 'chart']);
  const lang = i18n.language === 'fa' ? 'fa' : 'en';
  const currentLang = i18n.language;
  const getLocalizedValue = (en, fa) => (currentLang === 'fa' ? fa : en);
  let navigate = useNavigate();

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const [brands, setBrands] = useState([]);
  const [has_dataseries, setHas_dataseries] = useState(false)
  const [selectedBrand, setSelectedBrand] = useState(0);
  const [selectedBrandName, setSelectedBrandName] = useState(null);
  const [percentComplete, setPercentComplete] = useState(0);
  const [data, setData] = useState()
  const [dataLoaded, setDataLoaded] = useState(false);
  const [currentGuide, setCurrentGuide] = useState(20); // Controls which guide is visible
  const [datadefinition, setDatadefinition] = useState()
  const [moreCharts, setMoreCharts] = useState(false)
  const [welcomeModal, setWelcomeModal] = useState(false);
  const [isdefinitionModal, setIsdefinitionModal] = useState(false)
  const [exampleChartModal, setExampleChartModal] = useState(false)
  const [exampleChartModalBrand, setExampleChartModalBrand] = useState(false)
  const [noBrand, setNoBrand] = useState(false)

  const [exampleChart_shown, setExampleChart_shown] = useState(true)
  const [addDataseriesModal, setAddDataseriesModal] = useState(false)
  const [addDataseries, setAddDataseries] = useState(false)

  const [saleProcess, setSaleProcess] = useState();
  const [QA01, setQAO1] = useState(90);
  const [QA07, setQAO7] = useState(180);
  const [dataseries, setDataseries] = useState([])
  const [index, setIndex] = useState([])
  const [realChartModal, setRealChartModal] = useState(false)

  const location = useLocation();


  const welcomeModalShown = useRef(false);

  useEffect(() => {
    if (location.state?.fromLogin && !welcomeModalShown.current) {
      setWelcomeModal(true);
      welcomeModalShown.current = true;

      // This clears the state so modal doesn't show again on refresh
      window.history.replaceState({}, document.title);
    }

  }, [location.state]);


  useEffect(() => {
    if (!userInfo?.id) return;

    axios.get(`/api/v1/admin/brands/`)
      .then((response) => {
        const fetchedBrands = response.data;

        if (fetchedBrands.length === 0) {
          setExampleChartModalBrand(true);

          setNoBrand(true)


        }
        setDataLoaded(true);
        setBrands(fetchedBrands);
        console.log('selectedbrand',brands[0]._id)

        axios.get(`/api/v1/questionnaire/dashboard-data/${selectedBrand}/`)
          .then((res) => {
            const data = res.data;
            console.log("Dashboard data received:", data);
            setData(data);

            const rawDataseries = data.dataseries || [];
            setDataseries(rawDataseries);

            const hasProgress = rawDataseries.some((item) => (item.percentComplete || 0) > 0);

            if (hasProgress) {
              setExampleChart_shown(false);
              setRealChartModal(true)
              setHas_dataseries(rawDataseries.length > 0);
            } else {
                setExampleChartModal(true);
                setExampleChartModalBrand(true)
                 setExampleChart_shown(true);
            }

            setDataLoaded(true);
          })
          .catch((err) => {
            console.error("Error fetching dashboard", err);
            setExampleChart_shown(true);
            setHas_dataseries(false);
            setDataLoaded(true);
          });
      
            })
    .catch((err) => console.error("Error fetching brands:", err));

  axios.get(`/api/v1/index/`)
    .then((res) => {
      const indexMap = res.data.reduce((acc, curr) => {
        acc[curr.name] = curr;
        return acc;
      }, {});
      setIndex(indexMap);
    })
    .catch((err) => console.error("Error fetching index:", err));

}, [userInfo?.id, selectedBrand]); // ✅ safer dependencies

const getTransformedDataByIndicator = (indicatorKey) => {
  return dataseries.map(ds => ({
    datasery: ds.name,
    [indicatorKey]: Number(ds.indicators?.[indicatorKey]).toFixed(0) ?? 0,
  }));
};
const getTransformedDataByTwoIndicator = (indicatorKey1, indicatorKey2) => {
  return dataseries.map(ds => ({
    datasery: ds.name,
    [indicatorKey1]: ds.indicators?.[indicatorKey1] ?? 0,
    [indicatorKey2]: ds.indicators?.[indicatorKey2] ?? 0,

  }));
};

const calculateGrowth = (indicatorKey) => {
  if (dataseries.length < 2) return null; // Not enough data

  // Sort by date if needed
  const sorted = [...dataseries].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

  const prev = sorted[sorted.length - 2]; // second last
  const last = sorted[sorted.length - 1]; // last

  const prevValue = parseFloat(prev.indicators?.[indicatorKey] ?? 0);
  const lastValue = parseFloat(last.indicators?.[indicatorKey] ?? 0);



  if (prevValue === 0 && lastValue === 0) return '0'; // no change
  if (prevValue === 0) return '+100'; // infinite growth from zero
  if (lastValue === 0) return '-100'; // full reduction to zero

  const diff = lastValue - prevValue;
  const change = ((diff / prevValue) * 100);

  // Format to integer or 1 decimal if needed:
  const rounded = Math.round(change);

  // Return with + or - sign
  return `${rounded >= 0 ? '+' : ''}${rounded}`;
};




const handle_definition_modal = (name) => {
  const data = { "name": name }
  axios.post(`/api/v1/index/byname/`, data)
    .then(response => {
      setDatadefinition(response.data)
      setIsdefinitionModal(true)
    })
    .catch(error => {
      console.error('Error creating brand profile:', error);
    });

}


const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);
const [showMoreChart, setShowMoreChart] = useState(false)

const handleMoreCharts = () => {
  if (exampleChart_shown) {
    setIsAlertModalVisible(true);

  } else {
    setShowMoreChart(true);

  }

};
const sortedSeries = [...dataseries].sort(
  (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
);
const lastDataSeries = sortedSeries[0];
const lastQB = lastDataSeries?.indicators?.QB || {};


const newestDataSeries = [...dataseries].sort(
  (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
)[0];

return (

  <div className='flex flex-col   space-y-[16px] p-[100px] overflow-hidden' style={{ width: '100%' }} >
     
        </div>



 
);
};

export default AdminMetrixz;


