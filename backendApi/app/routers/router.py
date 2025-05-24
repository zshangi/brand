from fastapi import APIRouter
from app.schemas.Survey1 import Survey1
from app.schemas.Survey2 import Survey2
from app.schemas.Survey3 import Survey3
from app.schemas.Survey4 import Survey4
from app.schemas.Survey5 import Survey5
from fastapi import Request
# from app.database.survey import surveyMongo
# from pymongo import MongoClient
router = APIRouter()
# s1mongo = surveyMongo(MongoClient("mongodb://localhost:27017"))


# ######################################################################################################################

@router.post("/survey/speedSalesCycle")
def I1_speedSalesCycle(survey1: Survey1):
    # data1 = s1mongo.read(id1)
    data1 = survey1.model_dump()
    QA01 = data1.get("QA01")
    QA07 = data1.get("QA07")
    I1 = QA01/QA07
    typeplot ="" 
    return {"I1": I1, "typeplot":typeplot}

@router.post("/survey/leadSalesCycle")
def I2_leadSalesCycle(survey1: Survey1, survey2: Survey2):
    # data1 = s1mongo.read(id1)
    # data2 = s1mongo.read(id2)
    data1 = survey1.model_dump()
    data2 = survey2.model_dump()
    QA01 = data1.get("QA01")
    QA07 = data1.get("QA07")
    I1 = QA01/QA07
    s  = 0
    for n in range(18):
        if n!=0:
            if n<10:
                s = s+data2.get("QB0"+str(n))
            else:
                s = s+data2.get("QB"+str(n))
    I2 = s/I1
    typeplot =""
    return {"I2": I2, "typeplot":typeplot}



@router.post("/survey/salesEffectCoefficient")
def I3_salesEffectCoefficient(survey1: Survey1, survey2: Survey2, survey5: Survey5):
    # data1 = s1mongo.read(id1)
    # data2 = s1mongo.read(id2)
    # data5 = s1mongo.read(id5)
    data1 = survey1.model_dump()
    data2 = survey2.model_dump()
    data5 = survey5.model_dump()
    print(data2)
    QA01  = data1.get("QA01")
    QA07  = data1.get("QA07")
    I1 = QA01/QA07
    s  = 0
    for n in range(18):
        if n!=0:
            if n<10:
                s = s+data2.get("QB0"+str(n))
            else:
                s = s+data2.get("QB" + str(n))
    print(s)           
    I2 = s/I1
    QE11 = data5.get("QE11")
    print(QE11)
    I3 = (QE11/I2)*100
    I3 = round(I3)
    typeplot =""
    return {"I3": I3, "typeplot":typeplot}



@router.post("/survey/SalesCostCapita")
def I4_SalesCostCapita(survey1:Survey1,survey2: Survey2, survey3: Survey3):
    # data2 = s1mongo.read(id2)
    # data3 = s1mongo.read(id3)
    data2 = survey2.model_dump()
    data3 = survey3.model_dump()
    data1 = survey1.model_dump()
    QA01  = data1.get("QA01")
    QA07  = data1.get("QA07")
    I1 = QA01/QA07
    QB22 = data2.get("QB22")
    QB23 = data2.get("QB23")
    QB24 = data2.get("QB24")
    s    = 0
    for n in range(21):
        if n!=0:
            if n<10:
                s = s+data2.get("QB0"+str(n))
            else:
                s = s+data2.get("QB"+str(n))
    QC05 = data3.get("QC05")
    I4 = (s+QB22+QB23+QB24)/QC05*I1
    typeplot =""
    return {"I4": I4, "typeplot":typeplot}



@router.post("/survey/customerChurnRate")
def I5_customerChurnRate(survey5: Survey5):
    # data5 = s1mongo.read(id5)
    data5 = survey5.model_dump()
    QE01  = data5.get("QE01")
    QE10  = data5.get("QE10")
    QE11  = data5.get("QE11")
    I5    = (QE10+QE01)/QE11
    typeplot =""
    return {"I5": I5, "typeplot":typeplot}




@router.post("/survey/growthDeclineInSP")
def I6_growthDeclineInSP(survey1: Survey1, survey5: Survey5):
    # data1 = s1mongo.read(id1)
    # data5 = s1mongo.read(id5)
    data1 = survey1.model_dump()
    data5 = survey5.model_dump()
    QA01  = data1.get("QA01")
    QA07  = data1.get("QA07")
    QA04  = data1.get("QA04")
    QE03  = data5.get("QE03")
    QE11  = data5.get("QE11")
    QE12  = data5.get("QE12")
    I1    = QA01/QA07
    term1 = (QA04/I1)-(QE12+QE03)
    I6    = term1/QE12*100
    I6    = round(I6*100)/100

    typeplot =""
    return {"I6": I6, "typeplot":typeplot}




@router.post("/survey/effectiveSalesSystem")
def I7_effectiveSalesSystem(survey3: Survey3):
    # data3 = s1mongo.read(id3)
    data3 = survey3.model_dump()
    QC02  = data3.get("QC02")
    QC05  = data3.get("QC05")
    I7 = QC05/QC02*100
    I7 = round(I7*100)/100
    typeplot =""
    return {"I7": I7, "typeplot":typeplot}

# @router.get("/survey/{id3}/{id5}/salesInefficiency")

@router.post("/survey/salesInefficiency")
def I8_salesInefficiency(survey3: Survey3, survey5: Survey5):
    # data3 = s1mongo.read(id3)
    # data5 = s1mongo.read(id5)
    data3 = survey3.model_dump()
    data5 = survey5.model_dump()
    QC04  = data3.get("QC04")
    QC05  = data3.get("QC05")
    QE10  = data5.get("QE10")
    I8 = (QC04+QE10)/QC05
    # I8 = round(I8*100)/100
    I8 = round(I8*10)

    typeplot =""
    return {"I8": I8, "typeplot":typeplot}


@router.post("/survey/leadGenerationCost")
def I9_leadGenerationCost(survey2: Survey2):
    # data2 = s1mongo.read(id2)
    data2 = survey2.model_dump()
    QB22 = data2.get("QB22")
    QB23 = data2.get("QB23")
    QB24 = data2.get("QB24")
    s  = 0
    for n in range(21):
        if n!=0:

            if n<10:
                s = s+data2.get("QB0"+str(n))
            else:
                s = s+data2.get("QB"+str(n))
    I9 = (s+QB22+QB23+QB24)
    typeplot =""
    return {"I9": I9, "typeplot":typeplot}



@router.post("/survey/clueCapital")
def I10_clueCapital(survey2: Survey2, survey3: Survey3,survey1:Survey1):
    # data2 = s1mongo.read(id2)
    # data3 = s1mongo.read(id3)
    data1 = survey1.model_dump()
    QA01  = data1.get("QA01")
    QA07  = data1.get("QA07")
    I1    = QA01/QA07
    data2 = survey2.model_dump()
    data3 = survey3.model_dump()
    QB22  = data2.get("QB22")
    QB23  = data2.get("QB23")
    QB24 = data2.get("QB24")

    s  = 0
    for n in range(21):
        if n!=0:
            if n<10:
                s = s+data2.get("QB0"+str(n))
            else:
                s = s+data2.get("QB"+str(n))
    I9 = (s+QB22+QB23+QB24)
    QC01  = data3.get("QC01")
    I10 = I9/(I1 * QC01)
    typeplot =""
    return {"I10": I10, "typeplot":typeplot}



@router.post("/survey/potentialCustomersLost")
def I11_potentialCustomersLost(survey3: Survey3):
    # data3 = s1mongo.read(id3)
    data3 = survey3.model_dump()
    QC02  = data3.get("QC02")
    QC05  = data3.get("QC05")
    I11   = QC02-QC05
    typeplot =""
    return {"I11": I11, "typeplot":typeplot}



@router.post("/survey/costLostCustomers")
def I12_costLostCustomers(survey2: Survey2, survey3: Survey3):
    # data2 = s1mongo.read(id2)
    # data3 = s1mongo.read(id3)
    data2 = survey2.model_dump()
    data3 = survey3.model_dump()
    QB22  = data2.get("QB22")
    QB23  = data2.get("QB23")
    s  = 0
    for n in range(20):
        if n!=0:
            if n<10:
                s = s+data2.get("QB0"+str(n))
            else:
                s = s+data2.get("QB"+str(n))
    I9 = (s+QB22+QB23)
    QC01  = data3.get("QC01")
    QC04  = data3.get("QC04")
    I10 = I9/QC01
    I12 = I10*QC04
    typeplot =""
    return {"I12": I12, "typeplot":typeplot}



@router.post("/survey/advertisingPromotionIndex")
def I13_advertisingPromotionIndex(survey2: Survey2):
    # data2 = s1mongo.read(id2)
    data2 = survey2.model_dump()
    QB18 = data2.get("QB18")
    QB19 = data2.get("QB19")
    QB24 = data2.get("QB24")
    s  = 0
    for n in range(18):
        if n!=0:
            if n<10:
                s = s+data2.get("QB0"+str(n))
            else:
                s = s+data2.get("QB"+str(n))
    I13 = s/(QB18+QB19+QB24)
    typeplot =""
    return {"I13": I13, "typeplot":typeplot}


@router.post("/survey/storePromotionIndex")
def I14_storePromotionIndex(survey2: Survey2):
    # data2 = s1mongo.read(id2)
    data2 = survey2.model_dump()
    QB18 = data2.get("QB18")
    QB19 = data2.get("QB19")
    QB24 = data2.get("QB24")
    QB29 = data2.get("QB29")
    QB30 = data2.get("QB30")
    QB31 = data2.get("QB31")
    QB36 = data2.get("QB36")
    QB37 = data2.get("QB37")
    QB38 = data2.get("QB38")
    QB43 = data2.get("QB43")
    QB44 = data2.get("QB44")
    QB45 = data2.get("QB45")
    I14 = (QB29+QB30+QB31+QB36+QB37+QB38+QB43+QB44+QB45)/(QB18+QB19+QB24)
    typeplot =""
    return {"I14": I14, "typeplot":typeplot}





# @router.post("/survey/{id2}/eventPromotionIndex")
@router.post("/survey/eventPromotionIndex")
def I15_eventPromotionIndex(survey2: Survey2):
    # data2 = s1mongo.read(id2)
    data2 = survey2.model_dump()
    QB10 = data2.get("QB10")
    QB11 = data2.get("QB11")
    QB12 = data2.get("QB12")
    QB13 = data2.get("QB13")

    QB18 = data2.get("QB18")
    QB19 = data2.get("QB19")
    QB24 = data2.get("QB24")

    I15 = (QB10+QB11+QB12+QB13)/(QB18+QB19+QB24)
    typeplot =""
    return {"I15": I15, "typeplot":typeplot}



@router.post("/survey/virtualPromotionIndex")
def I16_virtualPromotionIndex(survey2: Survey2):
    # data2 = s1mongo.read(id2)
    data2 = survey2.model_dump()
    QB01 = data2.get("QB01")
    QB02 = data2.get("QB02")
    QB03 = data2.get("QB03")
    QB16 = data2.get("QB16")
    QB18 = data2.get("QB18")
    QB19 = data2.get("QB19")
    QB24 = data2.get("QB24")
    I16  = (QB01+QB02+QB03+QB16)/(QB18+QB19+QB24)
    typeplot =""
    return {"I16": I16, "typeplot":typeplot}



@router.post("/survey/personnelPromotionIndex")
def I17_personnelPromotionIndex(survey2: Survey2):
    # data2 = s1mongo.read(id2)
    data2 = survey2.model_dump()
    QB18 = data2.get("QB18")
    QB19 = data2.get("QB19")
    QB21 = data2.get("QB21")
    QB22 = data2.get("QB22")
    QB23 = data2.get("QB23")
    QB24 = data2.get("QB24")
    I17  = (QB21+QB22+QB23+QB24)/(QB18+QB19+QB24)
    typeplot =""
    return {"I17": I17, "typeplot":typeplot}




@router.post("/survey/storeExtroversionList")
def I18_storeExtroversionList(survey2: Survey2):
    # data2 = s1mongo.read(id2)
    data2 = survey2.model_dump()
    s  = 0
    for n in range(18):
        if n!=0:
            if n<10:
                s = s+data2.get("QB0"+str(n))
            else:
                s = s+data2.get("QB"+str(n))
    QB29 = data2.get("QB29")
    QB30 = data2.get("QB30")
    QB31 = data2.get("QB31")
    QB36 = data2.get("QB36")
    QB37 = data2.get("QB37")
    QB38 = data2.get("QB38")
    QB43 = data2.get("QB43")
    QB44 = data2.get("QB44")
    QB45 = data2.get("QB45")
    if QB29 == 0 and QB30 == 0 and QB31 == 0 and QB36 == 0 and QB37 == 0 and QB38 == 0 and QB43 == 0 and QB44 == 0 and QB45 == 0 :
        I18 = 0
    else:    
        I18  = s/(QB29+QB30+QB31+QB36+QB37+QB38+QB43+QB44+QB45)
    typeplot =""
    return {"I18": I18, "typeplot":typeplot}



@router.post("/survey/extraversionIndexResearcher")
def I19_extraversionIndexResearcher(survey2: Survey2):
    # data2 = s1mongo.read(id2)
    data2 = survey2.model_dump()

    s  = 0
    for n in range(18):
        if n!=0:
            if n<10:
                s = s+data2.get("QB0"+str(n))
            else:
                s = s+data2.get("QB"+str(n))
    QB21 = data2.get("QB21")
    QB47 = data2.get("QB47")
    I19  = s/(QB21+QB47)
    typeplot =""
    return {"I19": I19, "typeplot":typeplot}



@router.post("/survey/consumptionIndexPromote")
def I20_consumptionIndexPromote(survey2: Survey2):
    # data2 = s1mongo.read(id2)
    data2 = survey2.model_dump()
    s  = 0
    for n in range(18):
        if n!=0:
            if n<10:
                s = s+data2.get("QB0"+str(n))
            else:
                s = s+data2.get("QB"+str(n))
    QB22 = data2.get("QB22")
    QB23 = data2.get("QB23")
    QB24 = data2.get("QB24")
    I20  = (s/s+(QB22+QB23+QB24)) * 100
    typeplot =""
    return {"I20": I20, "typeplot":typeplot}



@router.post("/survey/productivityIndexSalesResources")
def I21_productivityIndexSalesResources(survey1: Survey1, survey2: Survey2):
    # data1 = s1mongo.read(id1)
    # data2 = s1mongo.read(id2)
    data1 = survey1.model_dump()
    data2 = survey2.model_dump()
    QA04  = data1.get("QA04")
    QB18  = data2.get("QB18")
    QB19  = data2.get("QB19")
    QB24  = data2.get("QB24")
    I21   = QA04/(QB18+QB19+QB24)
    typeplot =""
    return {"I21": I21, "typeplot":typeplot}




@router.post("/survey/advertisingCostPercentage")
def I22_advertisingCostPercentage(survey1: Survey1, survey2: Survey2):
    # data1 = s1mongo.read(id1)
    # data2 = s1mongo.read(id2)
    data1 = survey1.model_dump() 
    data2 = survey2.model_dump()
    s  = 0
    for n in range(18):
        if n!=0:
            if n<10:
                s = s+data2.get("QB0"+str(n))
            else:
                s = s+data2.get("QB"+str(n))
    QA04 = data1.get("QA04")
    I22  = (s/QA04)*100
    # I22  = round(I22)
    typeplot = ""
    return {"I22": I22, "typeplot":typeplot}



@router.post("/survey/researchPercentage")
def I23_researchPercentage(survey1: Survey1, survey2: Survey2):
    # data1 = s1mongo.read(id1)
    # data2 = s1mongo.read(id2)
    data1 = survey1.model_dump()
    data2 = survey2.model_dump()
    QA04  = data1.get("QA04")
    QB21  = data2.get("QB21")
    QB47  = data2.get("QB47")
    I23   = ((QB21+QB47)/QA04)*100
    # I23   = round(I23)
    typeplot =""
    return {"I23": I23, "typeplot":typeplot}



@router.post("/survey/ratioResearchAnalysis")
def I24_ratioResearchAnalysis(survey2: Survey2):
    # data2 = s1mongo.read(id2)
    data2 = survey2.model_dump()
    s  = 0
    for n in range(18):
        if n!=0:
            if n<10:
                s = s+data2.get("QB0"+str(n))
            else:
                s = s+data2.get("QB"+str(n))
    QB21 = data2.get("QB21")
    QB47 = data2.get("QB47")
    QB22 = data2.get("QB22")
    QB24 = data2.get("QB24")

    I24  = ((QB21+QB47+QB22)/(s+QB24))*100
    I24  = round(I24*100)/100
    typeplot =""
    return {"I24": I24, "typeplot":typeplot}



@router.post("/survey/costCustomerAcquisition")
def I25_costCustomerAcquisition(survey1: Survey1, survey2: Survey2, survey5: Survey5):
    # data1 = s1mongo.read(id1)
    # data2 = s1mongo.read(id2)
    # data5 = s1mongo.read(id5)
    data1 = survey1.model_dump()
    data2 = survey2.model_dump()
    data5 = survey5.model_dump()
    QA01 = data1.get("QA01")
    QA07 = data1.get("QA07")
    I1 = QA01 / QA07
    s  = 0
    for n in range(18):
        if n!=0:
            if n<10:
                s = s+data2.get("QB0"+str(n))
            else:
                s = s+data2.get("QB"+str(n))
    I2 = s/I1
    QE13 = data5.get("QE13")
    I26 = I2/QE13
    typeplot =""
    return {"I26": I26, "typeplot":typeplot}




@router.post("/survey/brandNetworkInMarket")
def I26_brandNetworkInMarket(survey1: Survey1, survey3: Survey3, survey5: Survey5):
    # data1 = s1mongo.read(id1)
    # data3 = s1mongo.read(id3)
    # data5 = s1mongo.read(id5)
    data1 = survey1.model_dump()
    print(data1)
    data3 = survey3.model_dump()
    data5 = survey5.model_dump()
    QC01  = data3.get("QC01")
    QE13  = data5.get("QE13")
    I29   = (QE13/QC01)*100
    QC02  = data3.get("QC02")
    QC05  = data3.get("QC05")
    I7    = (QC05/QC02)*100

    # data1 = s1mongo.read(id1)
    QA01  = data1.get("QA01")
    QA07  = data1.get("QA07")
    I1    = QA01/QA07

    QA04 = data1.get("QA04")
    QA05 = data1.get("QA05")
    term = (QA04/QA05)/I1;
    I27  = QC01*term*(I29/100)*(I7/100)
    typeplot =""
    return {"I27": I27, "typeplot":typeplot}


@router.post("/survey/averageSales")
def I28_averageSales(survey1: Survey1, survey3: Survey3):
    # data1 = s1mongo.read(id1)
    # data3 = s1mongo.read(id3)
    data1 = survey1.model_dump()
    data3 = survey3.model_dump()
    QA01  = data1.get("QA01")
    QA04  = data1.get("QA04")
    QA07  = data1.get("QA07")
    QC05  = data3.get("QC05")
    I1    = QA01/QA07
    I28   = (QA04/I1)/QC05
    typeplot =""
    return {"I28": I28, "typeplot":typeplot}




@router.post("/survey/probabilitySelling2Potential")
def I29_probabilitySelling2Potential(survey3: Survey3, survey5: Survey5):
    # data3 = s1mongo.read(id3)
    # data5 = s1mongo.read(id5)
    data3 = survey3.model_dump()
    data5 = survey5.model_dump()
    QC01  = data3.get("QC01")
    QE13  = data5.get("QE13")
    I29   = QE13/QC01*100
    I29   = round(I29*100)/100
    typeplot =""
    return {"I29": I29, "typeplot":typeplot}



@router.post("/survey/fertilityIndex")
def I30_fertilityIndex(survey1: Survey1, survey3: Survey3, survey5: Survey5):
    # data1 = s1mongo.read(id1)
    # data3 = s1mongo.read(id3)
    # data5 = s1mongo.read(id5)
    data1 = survey1.model_dump()
    data3 = survey3.model_dump()
    data5 = survey5.model_dump()
    QA01  = data1.get("QA01")
    QA04  = data1.get("QA04")
    QA07  = data1.get("QA07")
    QC01  = data3.get("QC01")
    QC05  = data3.get("QC05")
    QC02  = data3.get("QC02")
    QA02  = data1.get("QA02")

    QE13  = data5.get("QE13")
    
    I1    = QA01/QA07
    I28   = (QA04/I1)/QC05
    I29   = QE13/QC01*100
    # I30   = I28*I29
    I30   = round((I28*I29*QC02)/(QA02/I1))
    typeplot =""
    return {"I30": I30, "typeplot":typeplot}



@router.post("/survey/salesGrowth")
def I31_salesGrowth(survey3: Survey3, survey5: Survey5):
    # data3 = s1mongo.read(id3)
    # data5 = s1mongo.read(id5)
    data3 = survey3.model_dump()
    data5 = survey5.model_dump()
    print(data5)
    QC05  = data3.get("QC05")
    QE11  = data5.get("QE11")
    I31   = ((QC05-QE11)/QE11)*100
    typeplot =""

    return {"I31": I31, "typeplot":typeplot}



@router.post("/survey/salesAmountPeriod")
def I32_salesAmountPeriod(survey1: Survey1):
    # data1 = s1mongo.read(id1)
    data1 = survey1.model_dump()
    QA01 = data1.get("QA01")
    QA04 = data1.get("QA04")
    QA07 = data1.get("QA07")
    I1 = QA01/QA07
    I32 = QA04/I1
    typeplot =""
    return {"I32": I32, "typeplot":typeplot}



@router.get("/survey/salesTargetPeriod")
def I33_salesTargetPeriod(survey1: Survey1):
    # data1 = s1mongo.read(id1)
    data1 = survey1.model_dump()
    QA01 = data1.get("QA01")
    QA03 = data1.get("QA03")
    QA07 = data1.get("QA07")
    I1 = QA01/QA07
    I33 = QA03/I1
    typeplot =""
    return {"I33": I33, "typeplot":typeplot}


@router.post("/survey/numberCustomersLost")
def I34_numberCustomersLost(survey3: Survey3, survey5: Survey5):
    # data3 = s1mongo.read(id3)
    # data5 = s1mongo.read(id5)
    data3 = survey3.model_dump()
    data5 = survey5.model_dump()
    QC04  = data3.get("QC04")
    QE10  = data5.get("QE10")
    I34   = QE10+QC04
    typeplot =""
    return {"I34": I34, "typeplot":typeplot}



@router.post("/survey/repurchaseRate")
def I35_repurchaseRate(survey5: Survey5):
    # data5 = s1mongo.read(id5)
    data5 = survey5.model_dump()
    QE08  = data5.get("QE08")
    QE09  = data5.get("QE09")
    I35   = QE08+QE09
    typeplot =""
    return {"I35": I35, "typeplot":typeplot}



@router.post("/survey/conversionRate")
def I36_conversionRate(survey3: Survey3, survey5: Survey5):
    # data3 = s1mongo.read(id3)
    # data5 = s1mongo.read(id5)
    data3 = survey3.model_dump()
    data5 = survey5.model_dump()
    QC01  = data3.get("QC01")
    QE13  = data5.get("QE13")
    I36   = QE13/QC01*100
    typeplot =""
    return {"I36": I36, "typeplot":typeplot}



@router.post("/survey/averageOrderValue")
def I37_averageOrderValue(survey1: Survey1, survey3: Survey3):
    # data1 = s1mongo.read(id1)
    # data3 = s1mongo.read(id3)
    data1 = survey1.model_dump()
    data3 = survey3.model_dump()
    QA01 = data1.get("QA01")
    QA04 = data1.get("QA04")
    QA07 = data1.get("QA07")
    QC05 = data3.get("QC05")
    I1 = QA01/QA07
    I32 = QA04/I1
    I37 = I32/QC05
    typeplot =""
    return {"I37": I37, "typeplot":typeplot}



@router.post("/survey/repeatPurchaseRate")
def I38_repeatPurchaseRate(survey1:Survey1,survey3: Survey3, survey5: Survey5):
    # data3 = s1mongo.read(id3)
    # data5 = s1mongo.read(id5)
    data3 = survey3.model_dump()
    data1 = survey1.model_dump()

    data5 = survey5.model_dump()
    QA01 = data1.get("QA01")
    QA07 = data1.get("QA07")
    I1 = QA01/QA07
    QE08  = data5.get("QE08")
    QE09  = data5.get("QE09")
    QC05 = data3.get("QC05")
    QA05 = data1.get("QA05")
    
    I35 = QE08+QE09
    I38 = ((I35/QA05)*I1)*100
    typeplot =""
    return {"I38": I38, "typeplot":typeplot}



@router.post("/survey/customerCancellationRate")
def I39_customerCancellationRate(survey1:Survey1,survey3: Survey3, survey5: Survey5):
    # data3 = s1mongo.read(id3)
    # data5 = s1mongo.read(id5)
    data3 = survey3.model_dump()
    data5 = survey5.model_dump()
    data1 = survey1.model_dump()
    QA01 = data1.get("QA01")
    QA07 = data1.get("QA07")
    QA05 = data1.get("QA05")
    I1 = QA01/QA07
    QE01  = data5.get("QE01")
    QE10  = data5.get("QE10")
    QC05 = data3.get("QC05")
    I39 = ((QE10+QE01)/QA05)*I1*100
    typeplot =""
    return {"I39": I39, "typeplot":typeplot}


@router.post("/survey/productivityRatio")
def I40_productivityRatio(survey1: Survey1, survey2: Survey2):
    # data1 = s1mongo.read(id1)
    data1 = survey1.model_dump()
    QA01 = data1.get("QA01")
    QA04 = data1.get("QA04")
    QA07 = data1.get("QA07")
    I1 = QA01/QA07
    I32 = QA04/I1
   
    # data2 = s1mongo.read(id2)
    data2 = survey2.model_dump()
    QB28  = data2.get("QB28")
    QB35  = data2.get("QB35")
    QB42  = data2.get("QB42")
    if QB28 == 0 and QB35 == 0 and QB42 == 0:
        I40 = 0
    else:
        I40 = (I32/(QB28+QB35+QB42))*I1
    typeplot =""
    return {"I40": I40, "typeplot":typeplot}

@router.post("/survey/customerlifetime")
def I41_customerlifetime(survey3: Survey3, survey5: Survey5):
 
    data3 = survey3.model_dump()
    data5 = survey5.model_dump()

    QE16  = data5.get("QE16")
    QC05  = data3.get("QC05")
    I41 = QE16 * QC05
    typeplot =""
    return {"I41": I41, "typeplot":typeplot}
    
@router.post("/survey/marketingactivityefficiency")
def I42_marketingactivityefficiency(survey3: Survey3):
 
    data3 = survey3.model_dump()

    QC02  = data3.get("QC02")
    QC01  = data3.get("QC01")
    I42 = (QC02 / QC01) * 100
    typeplot =""
    return {"I42": I42, "typeplot":typeplot}    
    
    
@router.post("/survey/fertilityIndex")
def I43_salesSecurityIndex(survey1: Survey1, survey3: Survey3, survey5: Survey5,survey4: Survey4):
    # data1 = s1mongo.read(id1)
    # data3 = s1mongo.read(id3)
    # data5 = s1mongo.read(id5)
    data1 = survey1.model_dump()
    data3 = survey3.model_dump()
    data5 = survey5.model_dump()
    data4 = survey4.model_dump()
    QA01  = data1.get("QA01")
    QA04  = data1.get("QA04")
    QA07  = data1.get("QA07")
    QC01  = data3.get("QC01")
    QC05  = data3.get("QC05")
    QC02  = data3.get("QC02")
    QA02  = data1.get("QA02")
    QD06  = data4.get("QD06")

    QE13  = data5.get("QE13")
    
    I1    = QA01/QA07
    I28   = (QA04/I1)/QC05
    I29   = QE13/QC01*100
    # I30   = I28*I29
    I30   = round((I28*I29*QC02)/(QA02/I1))
    I43   = (I30 - QD06)/QD06
    typeplot =""
    return {"I43": I43, "typeplot":typeplot}    