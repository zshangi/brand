# utils/formulas.py
def get_answers_for_dataseries(dataseries):
    from base.models import Questionnaire_Answer  # Import here to avoid circular imports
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
        
        total = 0
        for i, key in enumerate(qa_keys):
            default_value = 0 if i == 1 else 0
            total += answers.get(key, default_value)
        
        return total
    
    except Exception as e:
        print(f"Error calculating QB_01_17: {e}")
        return 0
        
def I1(answers):
    try:
        QA01 = answers.get("QA.01", 0)
        QA07 = answers.get("QA.07", 1)
        return QA01 / QA07 if QA07 != 0 else 0
    except:
        return 0

def I2(answers):
    try:
        QA01 = answers.get("QA.01", 0)
        QA07 = answers.get("QA.07", 1)
        I1 = QA01 / QA07
        return (365 / QA01) * I1
    except:
        return 0

def I3(answers):
    try:
        term1 = QB_01_17(answers)
        QA01 = answers.get("QA.01", 0)
        QA07 = answers.get("QA.07", 1)
        I1 = QA01 / QA07
        return term1 / I1  if term1 != 0 else 0
    except:
        return 0

def I4(answers):
    try:
        term1 = QB_01_17(answers)
        QA04 = answers.get("QA.04", 0)
        I4 = (term1 / QA04) * 100 if QA04 != 0 else 0
        return round(I4 * 100) / 100
    except:
        return 0

def I6(answers):
    try:
        term1 = QB_01_17(answers)
        print(term1)
        return term1 + answers.get("QB.18", 0) + answers.get("QB.19", 0) + answers.get("QB.20", 0)
    except:
        return 0
    
def I5(answers):
    try:
        I6_value = I6(answers)
        I1_value = I1(answers)
        return I6_value / I1_value
    except:
        return 0
    
def I7(answers):
    try:
        I5_value = I5(answers)
        I1_value = I1(answers)
        QC02 = answers.get("QC.02", 0)
        return I5_value / (I1_value * QC02)
    except:
        return 0  
    
def I8(answers):
    try:
        QC04 = answers.get("QC.04", 0)
        QC05 = answers.get("QC.05", 0)
        QE10 = answers.get("QE.10", 0)
        return QC05 -  (QC04 + QE10)
    except:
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
                 
FORMULA_FUNCTIONS = {
    'I1': I1,
    'I2': I2,
    'I3': I3,
    'I4': I4,
    'I5' : I5,
    'I6' : I6

}

def compute_all_indicators(answers):
    results = {}
    for indicator_name, compute_func in FORMULA_FUNCTIONS.items():
        try:
            results[indicator_name] = compute_func(answers)
        except Exception as e:
            print(f"Error computing {indicator_name}: {e}")
            results[indicator_name] = 0
    return results