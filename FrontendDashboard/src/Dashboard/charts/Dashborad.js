
import React, { useEffect, useState, useRef } from 'react';
import Breadcrumb from '../components/Breadcrumb';
import BarHorizental from './components/charts/BarHorizental';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import axios from 'axios';
import { formatNumber } from '../../utils/numberUtils';
import Spinner from 'react-bootstrap/Spinner';
import { Trans } from 'react-i18next';
import { useLanguage } from '../../context/LanguageContext';
import { sampleChartData } from '../../utils/sampleChartData';
import { useLocation } from 'react-router-dom';

// import charts********************************************
import LineHorizental from './components/charts/LineHorizental';
import AreaChart from './components/charts/AreaChart';
import GuideModal from './components/GuideModal';
import GaugeChart from './components/charts/Gauge';
import GaugeGradiant from './components/charts/GaugeGradiant';
import GaugeColor from './components/charts/GaugeColor';
import BarSimpel from './components/charts/BarSimpel';
import AlertModal from '../components/AlertModal';
import DefinitionModal from './components/DefinitionModal';
import BarVerticalTwoLine from './components/charts/I33'
import ComposedCh from './components/charts/Composed';
import Pie_rounded from './components/charts/Pie_rounded'
import FunnelCh from './components/charts/Funnel_Ch';
import CustomShapeBarChart from './components/charts/CustomShapeBarChart'
import CartChart from './components/CartChart';
// **********************************************************

const Dashborad = (props) => {
    const { t, i18n } = useTranslation(['public', 'chart']);
    const lang = i18n.language === 'fa' ? 'fa' : 'en';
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
    const [exampleChart_shown, setExampleChart_shown] = useState(true)
    const [addDataseriesModal, setAddDataseriesModal] = useState(false)
    const [commiunication, setCommiunication] = useState();
    const [saleProcess, setSaleProcess] = useState();
    const [QA01, setQAO1] = useState(90);
    const [QA07, setQAO7] = useState(180);


    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    console.log("print", userInfo)


    useEffect(() => {
        if (!userInfo?.id) {
            return;
        }

        axios.get(`/api/v1/brands/user/${userInfo?.id}/`)
            .then((response) => {
                const fetchedBrands = response.data;
                setBrands(fetchedBrands);
                console.log('brands',brands)
                const activeBrand = fetchedBrands.find(brand => brand.activeBrand);
                setSelectedBrand(activeBrand._id);
                setSelectedBrandName(activeBrand.name);
                setPercentComplete(activeBrand?.percentComplete);
                setQAO1(activeBrand.initialsettingbrand?.QA01 || 180);
                setQAO7(activeBrand.initialsettingbrand?.QA07 || 30);

                if (activeBrand.has_dataseries) {
                    setExampleChart_shown(false);
                    axios.post(`api/v1/questionnaire/get-chart-data/${activeBrand._id}/`)
                        .then(response => {
                            setData(response.data);
                        })
                        .catch(error => {
                            console.error('Error Get data of Charts:', error);
                        });
                } else {
                    setData('');
                    setExampleChart_shown(true);
                    setHas_dataseries(true);
                }
            })
            .catch((error) => {
                console.error('Error fetching brands:', error);
            });
    }, [selectedBrand, exampleChart_shown]);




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


    return (
        
         
           <></>

             
       
        
    );
};

export default Dashborad;

