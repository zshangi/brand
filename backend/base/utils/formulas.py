# utils/formulas.py

def get_answers_for_dataseries(dataseries):
    from base.models import Questionnaire_Answer
    answers = {}
    for ans in Questionnaire_Answer.objects.filter(dataseries=dataseries):
        question_id = ans.questionnaireItems.QuestionID if ans.questionnaireItems else None
        if question_id:
            try:
                answers[question_id] = float(ans.answer) if ans.answer else 0
            except ValueError:
                answers[question_id] = 0
    print(answers)            
    return answers


def QB_01_17(answers):
    try:
        qa_keys = [
            "QB.01", "QB.07", "QB.08", "QB.09", "QB.10",
            "QB.11", "QB.12", "QB.13", "QB.14", "QB.15",
            "QB.16", "QB.17"
        ]
        return sum(answers.get(key, 0) for key in qa_keys)
    except Exception as e:
        print(f"Error calculating QB_01_17: {e}")
        return 0


def I1(answers):
    try:
        return answers.get("QA.01", 0) / answers.get("QA.07", 0)
    except Exception:
        return 0


def I2(answers):
    try:
        QA01 = answers.get("QA.01", 0)
        I1_value = I1(answers)
        return (365 / QA01) * I1_value if QA01 != 0 else 0
    except Exception:
        return 0


def I3(answers):
    try:
        term1 = QB_01_17(answers)
        I1_value = I1(answers)
        return term1 / I1_value if I1_value != 0 else 0
    except Exception:
        return 0


def I4(answers):
    try:
        term1 = QB_01_17(answers)
        QA04 = answers.get("QA.04", 0)
        return round((term1 / QA04) * 100, 2) if QA04 != 0 else 0
    except Exception:
        return 0


def I5(answers):
    try:
        return I6(answers) / I1(answers)
    except Exception:
        return 0


def I6(answers):
    try:
        return QB_01_17(answers) + answers.get("QB.18", 0) + answers.get("QB.19", 0) + answers.get("QB.20", 0)
    except Exception:
        return 0


def I7(answers):
    try:
        I5_value = I5(answers)
        I1_value = I1(answers)
        QC02 = answers.get("QC.02", 0)
        return I5_value / (I1_value * QC02) if I1_value * QC02 != 0 else 0
    except Exception:
        return 0


def I8(answers):
    try:
        return answers.get("QC.05", 0) - (answers.get("QC.04", 0) + answers.get("QE.10", 0))
    except Exception:
        return 0
         
def I9(answers):
    try:
        QE19 = answers.get("QE.19", 0)
        QE14 = answers.get("QE.14", 0)
        I5_value = I5(answers)
        return (QE19 + QE14) / I5_value
    except:
        return 0 
    
def I10(answers):
    try:
        QE14 = answers.get("QE.14", 0)
        I5_value = I5(answers)
        I10 =  QE14  / I5_value if QE14 != 0 else 0
        return round(I10 * 100) / 100

    except:
        return 0  

def I11(answers):
    try:
        QC05 = answers.get("QC.05", 0)
        QC02 = answers.get("QC.02", 0)

        I11 =  QC05 / QC02   if QC02 != 0 else 0
        return round(I11 * 100) 

    except:
        return 0 
    
def I12(answers):
    try:
        QA04 = answers.get("QA.04", 0)
        QE03 = answers.get("QE.03", 0)
        QE12 = answers.get("QE.12", 0)
        I1_value = I1(answers)
        term1 = (QA04 / I1_value) - (QE12 + QE03)
        return round((term1 / QE12) * 100) if QE12 != 0 else 0
    except Exception:
        return 0


def I13(answers):
    try:
        QC05 = answers.get("QC.05", 0)
        QE11 = answers.get("QE.11", 0)
        return round(((QC05 - QE11) / QE11) * 100)
    except Exception:
        return 0 
    
def I14(answers):
    try:
        QC02  = answers.get("QC.02")
        QC01  = answers.get("QC.01")
        I14 = (QC02 / QC01) 
        return round(I14 * 100)
    except:
        return 0       

def I15(answers):
    try:
        term1 = QB_01_17(answers)
        term2 =  term1 + answers.get("QB.18", 0) + answers.get("QB.19", 0) + answers.get("QB.20", 0) + answers.get("QB.22", 0) + answers.get("QB.23", 0) + answers.get("QB.24", 0)
        QE05  = answers.get("QE.05")
        return term2 / QE05
    except:
        return 0

def I16(answers):
    try:
        I1_value = I1(answers)
        term1 = QB_01_17(answers)
        term2 =  term1 + answers.get("QB.18", 0) + answers.get("QB.19", 0) + answers.get("QB.20", 0) + answers.get("QB.22", 0) + answers.get("QB.23", 0) + answers.get("QB.24", 0)
       
        QA10 = answers.get("QA.10",0)
        term3 = QA10 / I1_value
        return term2 / term3
    except:
        return 0
    
def I17(answers):
    try:
        QE01  = answers.get("QE01")
        QE10  = answers.get("QE10")
        QE11  = answers.get("QE11")
        return (QE10+QE01)/QE11
    except:
        return 0    

def I18(answers):
    try:
        QC02  = answers.get("QC.02")
        QC05  = answers.get("QC.05")
        return (QC02 - QC05)
    except:
        return 0   

def I19(answers):
    try:
        QE10  = answers.get("QE.10")
        if QE10:
            return QE10
        else:
            return 0
    except:
        return 0  
    
def I20(answers):
    try:
        QE10  = answers.get("QE.10")
        QC04  = answers.get("QC.04")
        I7_value  = I7(answers)
        return I7_value * (QE10 + QC04)
    except:
        return 0      
def I21(answers):
    try:
        I51_value = I51(answers)
        QB18 = answers.get("QB.18")
        QB19 = answers.get("QB.19")
        QB24 = answers.get("QB.24")
        term1 = QB_01_17(answers)
        term2 = QB18 + QB19 + QB24 + I51_value
        return term1  / term2
    except:
        return 0

def I22(answers):
    try:
        QB29 = answers.get("QB.29")
        QB30 = answers.get("QB.30")
        QB31 = answers.get("QB.31")
        QB36 = answers.get("QA.36")
        QB37 = answers.get("QB.37")
        QB38 = answers.get("QB.38")
        QB43 = answers.get("QA.43")
        QB44 = answers.get("QA.44")
        QB45 = answers.get("QA.45")
        QB18 = answers.get("QB.18")
        QB19 = answers.get("QB.19")
        QB24 = answers.get("QB.24")
        I51_value = I51(answers)
        term1 = QB29 + QB30 + QB31 + QB36 + QB37 + QB38 + QB43 + QB44 + QB45
        term2 = QB18 + QB19 + QB24 + I51_value
        return term1  / term2
    except:
        return 0  


def I23(answers):
    try:
        QB29a = answers.get("QB.29a")
        QB30a = answers.get("QB.30a")
        QB31a = answers.get("QB.31a")
        QB36a = answers.get("QA.36a")
        QB37a = answers.get("QB.37a")
        QB38a = answers.get("QB.38a")
        QB18 = answers.get("QB.18")
        QB19 = answers.get("QB.19")
        QB24 = answers.get("QB.24")
        I51_value = I51(answers)
        term1 = QB29a + QB30a + QB31a + QB36a + QB37a + QB38a 
        term2 = QB18 + QB19 + QB24 + I51_value
        return term1  / term2
    except:
        return 0  
    
def I24(answers):
    try:
        QB10 = answers.get("QB.10")
        QB11 = answers.get("QB.11")
        QB12 = answers.get("QB.12")
        QB13 = answers.get("QA.13")
        QB18 = answers.get("QB.18")
        QB19 = answers.get("QB.19")
        QB24 = answers.get("QB.24")
        I51_value = I51(answers)
        term1 = QB10 + QB11 + QB12 + QB13
        term2 = QB18 + QB19 + QB24 + I51_value
        return term1  / term2
    except:
        return 0  
    
def I25(answers):
    try:
        QB01 = answers.get("QB.01")
        QB02 = answers.get("QB.02")
        QB03 = answers.get("QB.03")
        QB16 = answers.get("QA.16")
        QB18 = answers.get("QB.18")
        QB19 = answers.get("QB.19")
        QB24 = answers.get("QB.24")
        I51_value = I51(answers)
        term1 = QB01 + QB02 + QB03 + QB16  
        term2 = QB18 + QB19 + QB24 + I51_value
        return term1  / term2
    except:
        return 0  

def I26(answers):
    try:
        QB21 = answers.get("QB.29a")
        QB22 = answers.get("QB.30a")
        QB23 = answers.get("QB.31a")
        QB18 = answers.get("QB.18")
        QB19 = answers.get("QB.19")
        QB24 = answers.get("QB.24")
        I51_value = I51(answers)
        term1 = QB21 + QB22 + QB23 + QB24  
        term2 = QB18 + QB19 + QB24 + I51_value
        return term1  / term2
    except:
        return 0                  

def I27(answers):
    try:
        QB29 = answers.get("QB.29")
        QB30 = answers.get("QB.30")
        QB31 = answers.get("QB.31")
        QB36 = answers.get("QA.36")
        QB37 = answers.get("QB.37")
        QB38 = answers.get("QB.38")
        QB43 = answers.get("QA.43")
        QB44 = answers.get("QA.44")
        QB45 = answers.get("QA.45")
        term1 = QB_01_17(answers)
        term2 = QB29 + QB30 + QB31 + QB36 + QB37 + QB38 + QB43 + QB44 + QB45
        return term1  / term2
    except:
        return 0

def I28(answers):
    try:
        QB21 = answers.get("QB.21")
        QD07 = answers.get("QD.07")
        term1 = QB_01_17(answers)
        term2 = QB21 + QD07 
        return term1  / term2
    except:
        return 0   
    
def I29(answers):
    try:
        QB18 = answers.get("QB.18")
        QB19 = answers.get("QB.19")
        QB22 = answers.get("QB.22")
        QB23 = answers.get("QB.23")
        QB24 = answers.get("QB.24")

        I51_value = I51(answers)
        term1 = QB_01_17(answers)
        term2 = term1  + QB18 + QB19 + QB22 + QB23 + QB24 +I51_value
        I29 =  term1  / term2
        return round(I29 * 100) 
    except:
        return 0 

def I30(answers):
    try:
        QB18 = answers.get("QB.18")
        QB19 = answers.get("QB.19")
        QB24 = answers.get("QB.24")
        QA04 = answers.get("QA.04")

        I51_value = I51(answers)
        term1 = QB18 + QB19  + QB24 +I51_value
        I30 =  QA04  / term1
        return I30
    except:
        return 0    

def I31(answers):
    try:
        QB21 = answers.get("QB.21")
        QD07 = answers.get("QD.07")
        QA04 = answers.get("QA.04")
        term1 = QB21 + QD07  
        I31 =  term1 / QA04
        return round(I31 * 100) 

    except:
        return 0  

def I32(answers):
    try:
        QB21 = answers.get("QB.21")
        QB22 = answers.get("QB.22")
        QD07 = answers.get("QD.07")
        QB24 = answers.get("QB.24")
        I51_value = I51(answers)
        term1 = QB21 + QB22 + QD07
        term2 =  QB_01_17(answers) + QB24 +I51_value
        I32 =  term1  / term2
        return round(I32 * 100) 
    except:
        return 0 
def I33(answers):
    try:
        QB21 = answers.get("QB.21")
        QB22 = answers.get("QB.22")
        QD07 = answers.get("QD.07")
        QB24 = answers.get("QB.24")
        I51_value = I51(answers)
        term1 = QB21 + QB22 + QD07
        term2 =   QB24 +I51_value
        I33 =  term1  / term2
        return round(I33 * 100) 
    except:
        return 0 

def I35(answers):
    try:
        QC05 = answers.get("QC.05", 0)
        I5_value = I5(answers)
        return I5_value / QC05
    except Exception:
        return 0


def I36(answers):
    try:
        QE18 = answers.get("QE.18", 0)
        I37_value = I37(answers)
        return QE18 * I37_value
    except Exception:
        return 0

def I37(answers):
    try:
        QE16 = answers.get("QE.16")
        QE05 = answers.get("QE.05")
        I37 =  QE16 / QE05
        return I37 
    except:
        return 0 
    
def I38(answers):
    try:
        QA04 = answers.get("QA.04")
        QE05 = answers.get("QE.05")
        I1_value= I1(answers)
        term1  =  QA04 / I1_value
        return term1 / QE05 
    except:
        return 0 
    
def I39(answers):
    try:
        QE05 = answers.get("QE.05")
        I41_value= I41(answers)
        return I41_value / QE05 
    except:
        return 0 
    

def I40(answers):
    try:
        QC01 = answers.get("QC.01", 0)
        QA04 = answers.get("QA.04", 0)
        QA05 = answers.get("QA.05", 0)
        I1_value = I1(answers)
        I42_value = I42(answers)
        I11_value = I11(answers)
        term1 = (QA04 / QA05) / I1_value
        return QC01 * term1 * (I42_value / 100) * (I11_value / 100)
    except Exception:
        return 0

def I41(answers):
    try:
        QA04 = answers.get("QA.04")
        I1_value= I1(answers)
        term1  =  QA04 / I1_value
        return term1 
    except:
        return 0 
    
def I42(answers):
    try:
        QC01 = answers.get("QC.01")
        QC05 = answers.get("QC.05")
        I42_value =  QC05  / QC01
        return round(I42_value * 100) 
    except:
        return 0

def I43(answers):
    try:
        QE08 = answers.get("QE.08")
        QE09 = answers.get("QE.09")
        QE05 = answers.get("QE.05")
        I43_value =  (QE08 + QE09)  / QE05
        return round(I43_value * 100) 
    except:
        return 0

def I44(answers):
    try:
        QC01 = answers.get("QC.01")
        QC05 = answers.get("QC.05")
        I44_value =  QC05  / QC01
        return round(I44_value * 100)
    except:
        return 0

def I45(answers):
    try:
        QA05 = answers.get("QA.05")
        I1_value = I1(answers)
        I43_value = I43(answers)
        term1 = I43_value / QA05
        I45_value =  term1  / I1_value
        return round(I45_value * 100) 
    except:
        return 0        

def I46(answers):
    try:
        QC02 = answers.get("QC.02",0)
        I38_value = I38(answers)
        I42_value = I43(answers)
        return I42_value * I38_value * QC02
    except:
        return 0  

def I47(answers):
    try:
        QA03 = answers.get("QA.03",0)
        I1_value = I1(answers)
        return  QA03 / I1_value
    except:
        return 0  

def I48(answers):
    try:
        QB28 = answers.get("QB.28")
        QB35 = answers.get("QB.35")
        QB42 = answers.get("QB.42")

        I41_value = I41(answers)
        return  I41_value / (QB28 + QB35 + QB42)
    except:
        return 0 

def I49(answers):
    try:
        QD06 = answers.get("QD.06")
        I46_value = I46(answers)
        return  (I46_value - QD06) / QD06
    except:
        return 0 

def I50(answers):
    try:
        QD06 = answers.get("QD.06")
        QE16 = answers.get("QE.16")
        return round(((QE16 - QD06) / QE16) * 100) / 100

    except:
        return 0 
                                                                        
def I51(answers):
    try:
        QB29 = answers.get("QB.29")
        QB29a = answers.get("QB.29a")
        QB36 = answers.get("QB.36")
        QB36a = answers.get("QA.36a")
        QB43 = answers.get("QB.43")
        QB53 = answers.get("QB.53")
        QB54 = answers.get("QA.54")
        return QB29 + QB29a + QB36 + QB36a + QB43 + QB53 + QB54
    except:
        return 0  

def IQA04(answers):
    try:
        QA04 = answers.get("QA.04", 0)
        return QA04
    except Exception:
        return 0

def IQC01(answers):
    try:
        QC01 = answers.get("QC.01", 0)
        return QC01
    except Exception:
        return 0
    
def IQC02(answers):
    try:
        QC02 = answers.get("QC.02", 0)
        return QC02
    except Exception:
        return 0
def IQC03(answers):
    try:
        QC03 = answers.get("QC.03", 0)
        return QC03
    except Exception:
        return 0
def IQC05(answers):
    try:
        QC05 = answers.get("QC.05", 0)
        return QC05
    except Exception:
        return 0        
            
    
# Full indicator map:
FORMULA_FUNCTIONS = {
    'I1': I1,
    'I2': I2,
    'I3': I3,
    'I4': I4,
    'I5': I5,
    'I6': I6,
    'I7': I7,
    'I8': I8,
    'I9': I9,
    'I10': I10,
    'I11': I11,
    'I12': I12,
    'I13': I13,
    'I14': I14,
    'I15': I15,
    'I16': I16,
    'I17': I17,
    'I18': I18,
    'I19': I19,
    'I20': I20,
    'I21': I21,
    'I22': I22,
    'I23': I23,
    'I24': I24,
    'I25': I25,
    'I26': I26,
    'I27': I27,
    'I28': I28,
    'I29': I29,
    'I30': I30,
    'I31': I31,
    'I32': I32,
    'I33': I33,
    'I35': I35,
    'I36': I36,
    'I37': I37,
    'I38': I38,
    'I39': I39,
    'I40': I40,
    'I41': I41,
    'I42': I42,
    'I43': I43,
    'I44': I44,
    'I45': I45,
    'I46': I46,
    'I47': I47,
    'I48': I48,
    'I49': I49,
    'I50': I50,
    'I51': I51,
    'IQA04' : IQA04,
    'QB_01_17' : QB_01_17,
    'IQC01' : IQC01,
    'IQC02' : IQC02,
    'IQC03' : IQC03,
    'IQC05' : IQC05,

}


def compute_all_indicators(answers):
    results = {}

    # Compute all I1 to I51
    for indicator_name, compute_func in FORMULA_FUNCTIONS.items():
        try:
            results[indicator_name] = compute_func(answers)
        except Exception as e:
            print(f"Error computing {indicator_name}: {e}")
            results[indicator_name] = 0

    # Create a dict of QB.01 to QB.17
    qb_keys = [f"QB.{i:02d}" for i in range(1, 18)]
    qb_dict = {key: answers.get(key, 0) for key in qb_keys}
    results["QB"] = qb_dict

    return results