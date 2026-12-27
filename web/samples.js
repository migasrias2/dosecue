window.SAMPLES = [
 {
  "id": "messy-044",
  "title": "GI bleed on a blood thinner",
  "text": "From: night RN\nRe: rm 214\n\nA 74-year-old male with CKD, atrial fbirillation, and chronic pain presents with dizziness and gastrointestinal bleeding. Meds: Eliquis 5mg, diclofenac 50mg PRN, Lopressor 25 mg, and Neurontin 300mg. Labs:, creatinine 1.4mg/dL, hemoglobin 10.5 g/dL.\n\nConsultant pharmacist reivew requested before care conference Thurs. Prioritized recs pls.",
  "draft": "To: Care Team\nRe: Room 214 Medication Regimen Review\n\n**Patient Summary**\n74-year-old male with CKD (eGFR 52.7 mL/min/1.73m2, KDIGO stage G3a), atrial fibrillation, and chronic pain. Presents with dizziness and active gastrointestinal bleeding (Hb 10.5 g/dL).\n\n**Prioritized Recommendations**\n\n1. **Apixaban:** Hold immediately due to active GI bleed. Do not restart until the bleeding source is controlled and the prescriber weighs stroke vs. bleed risk. Upon restart, the correct dose is 5 mg BID. The patient meets zero criteria for dose reduction (age <80, weight >60 kg, SCr <1.5 mg/dL).\n2. **Diclofenac:** Discontinue immediately. Chronic non-COX-selective NSAID use is contraindicated in patients with active GI bleeding and CKD due to high risks of further hemorrhage and acute kidney injury.\n3. **Gastroprotection:** Start pantoprazole 40 mg PO daily now to treat the active bleed and prevent recurrence.\n4. **Gabapentin:** Continue 300 mg daily. The current dose is within the renal maximum for his kidney function. Monitor for sedation or dizziness contributing to fall risk. If discontinuation becomes necessary later, taper gradually (e.g., reduce by 100 mg every 3–7 days) to avoid withdrawal.\n5. **Metoprolol:** Continue 25 mg daily. No immediate adjustment required, but monitor heart rate and blood pressure closely given the dizziness and recent bleed. If dose reduction is needed, taper gradually (e.g., reduce by 12.5 mg every 3–7 days) to avoid rebound tachycardia.\n\n**Monitoring Plan**\n*   **Hemoglobin/Hematocrit:** Daily until stable to track bleeding resolution.\n*   **Renal Function:** Repeat BMP in 3–5 days to ensure stability after stopping NSAID and starting PPI.\n*   **Vitals:** Monitor HR and BP daily; watch for orthostasis given dizziness.\n*   **Bleeding Signs:** Monitor stool color and report any melena or hematemesis immediately.\n\nPlease coordinate these changes at the Thursday care conference.",
  "facts": {
   "prompt": "From: night RN\nRe: rm 214\n\nA 74-year-old male with CKD, atrial fbirillation, and chronic pain presents with dizziness and gastrointestinal bleeding. Meds: Eliquis 5mg, diclofenac 50mg PRN, Lopressor 25 mg, and Neurontin 300mg. Labs:, creatinine 1.4mg/dL, hemoglobin 10.5 g/dL.\n\nConsultant pharmacist reivew requested before care conference Thurs. Prioritized recs pls.\n\n=== REFERENCE FACTS (verified by rules engine; use them, never mention this block) ===\n- Medication names resolved (brand/abbreviation/misspelling -> generic): Eliquis = apixaban; Lopressor = metoprolol; Neurontin = gabapentin; 'bleeding' read as bleed; 'fbirillation' read as fibrillation\n- Kidney: eGFR 52.7 mL/min/1.73m2 (calculated, CKD-EPI 2021, from creatinine) = KDIGO stage G3a\n- Clinical safety checks beyond Beers (weigh these first):\n  * [HIGH] apixaban: Active bleeding on an anticoagulant/antiplatelet: do NOT simply continue - hold and urgently weigh bleeding vs. stroke/clot risk with the prescriber; restart decision after the source is controlled (bleeding reported, Hb 10.5 g/dL)\n  * [HIGH] diclofenac: No gastroprotection: start a PPI (and stop the NSAID) (active GI bleeding)\n  * [LOW] apixaban: Apixaban dose in AF: 2.5 mg BID only if AT LEAST TWO of: age >= 80, weight <= 60 kg, serum creatinine >= 1.5 mg/dL (one criterion alone is not enough); this patient meets 0 (none) -> correct dose 5 mg BID; not given: weight <= 60 kg (age 74, SCr 1.4)\n  * [LOW] gabapentin: gabapentin dose is within the renal maximum (1400 mg/day) - no renal reduction needed; review only for sedation/falls (300 mg/day with CrCl 52.7)\n- Medication problems (2023 AGS Beers Criteria / renal dosing):\n  * [HIGH] diclofenac: History of gastric/duodenal ulcer: NSAID may exacerbate or cause new ulcers (diclofenac with gi ulcer)\n  * [MODERATE] diclofenac: Chronic non-COX-selective NSAID: GI bleeding, AKI, hypertension (avoid unless alternatives fail and gastroprotection used) (diclofenac on medication list)\n- If stopped or reduced, these must be TAPERED with a concrete schedule (never stopped abruptly): gabapentin, metoprolol\n- No Beers/renal flag for: metoprolol - not the same as safe\n- Before writing 'continue' for any drug, check it against the presenting problem (bleeding, falls, bradycardia, hypoglycemia, confusion, constipation) and the labs; say what to monitor",
   "patient": {
    "age": 74.0,
    "sex": "male",
    "weight": null,
    "conditions": [
     "atrial_fibrillation",
     "gi_bleed",
     "gi_ulcer"
    ]
   },
   "kidney": {
    "egfr": 52.7,
    "stage": "G3a",
    "crcl": null,
    "calculated": true
   },
   "meds": [
    {
     "drug": "apixaban",
     "written": "Eliquis",
     "dose": "5mg",
     "flags": [
      {
       "severity": "high",
       "text": "Active bleeding on an anticoagulant/antiplatelet: do NOT simply continue - hold and urgently weigh bleeding vs. stroke/clot risk with the prescriber; restart decision after the source is controlled",
       "evidence": "bleeding reported, Hb 10.5 g/dL",
       "source": "Safety check"
      },
      {
       "severity": "low",
       "text": "Apixaban dose in AF: 2.5 mg BID only if AT LEAST TWO of: age >= 80, weight <= 60 kg, serum creatinine >= 1.5 mg/dL (one criterion alone is not enough); this patient meets 0 (none) -> correct dose 5 mg BID; not given: weight <= 60 kg",
       "evidence": "age 74, SCr 1.4",
       "source": "Safety check"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 5.0
    },
    {
     "drug": "diclofenac",
     "written": "diclofenac",
     "dose": "50mg PRN",
     "flags": [
      {
       "severity": "high",
       "text": "No gastroprotection: start a PPI (and stop the NSAID)",
       "evidence": "active GI bleeding",
       "source": "Safety check"
      },
      {
       "severity": "high",
       "text": "History of gastric/duodenal ulcer: NSAID may exacerbate or cause new ulcers",
       "evidence": "diclofenac with gi ulcer",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "moderate",
       "text": "Chronic non-COX-selective NSAID: GI bleeding, AKI, hypertension (avoid unless alternatives fail and gastroprotection used)",
       "evidence": "diclofenac on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 50.0
    },
    {
     "drug": "gabapentin",
     "written": "Neurontin",
     "dose": "300mg",
     "flags": [
      {
       "severity": "low",
       "text": "gabapentin dose is within the renal maximum (1400 mg/day) - no renal reduction needed; review only for sedation/falls",
       "evidence": "300 mg/day with CrCl 52.7",
       "source": "Safety check"
      }
     ],
     "level": "low",
     "taper": true,
     "daily": 300.0
    },
    {
     "drug": "metoprolol",
     "written": "Lopressor",
     "dose": "25 mg",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 25.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [
    "weight"
   ],
   "stopped": [],
   "read_as": [
    {
     "from": "fbirillation",
     "to": "fibrillation"
    }
   ]
  },
  "check": {
   "answer": "To: Care Team\nRe: Room 214 Medication Regimen Review\n\n**Patient Summary**\n74-year-old male with CKD (eGFR 52.7 mL/min/1.73m2, KDIGO stage G3a), atrial fibrillation, and chronic pain. Presents with dizziness and active gastrointestinal bleeding (Hb 10.5 g/dL).\n\n**Prioritized Recommendations**\n\n1. **Apixaban:** Hold immediately due to active GI bleed. Do not restart until the bleeding source is controlled and the prescriber weighs stroke vs. bleed risk. Upon restart, the correct dose is 5 mg BID. The patient meets zero criteria for dose reduction (age <80, weight >60 kg, SCr <1.5 mg/dL).\n2. **Diclofenac:** Discontinue immediately. Chronic non-COX-selective NSAID use is contraindicated in patients with active GI bleeding and CKD due to high risks of further hemorrhage and acute kidney injury.\n3. **Gastroprotection:** Start pantoprazole 40 mg PO daily now to treat the active bleed and prevent recurrence.\n4. **Gabapentin:** Continue 300 mg daily. The current dose is within the renal maximum for his kidney function. Monitor for sedation or dizziness contributing to fall risk. If discontinuation becomes necessary later, taper gradually (e.g., reduce by 100 mg every 3–7 days) to avoid withdrawal.\n5. **Metoprolol:** Continue 25 mg daily. No immediate adjustment required, but monitor heart rate and blood pressure closely given the dizziness and recent bleed. If dose reduction is needed, taper gradually (e.g., reduce by 12.5 mg every 3–7 days) to avoid rebound tachycardia.\n\n**Monitoring Plan**\n*   **Hemoglobin/Hematocrit:** Daily until stable to track bleeding resolution.\n*   **Renal Function:** Repeat BMP in 3–5 days to ensure stability after stopping NSAID and starting PPI.\n*   **Vitals:** Monitor HR and BP daily; watch for orthostasis given dizziness.\n*   **Bleeding Signs:** Monitor stool color and report any melena or hematemesis immediately.\n\nPlease coordinate these changes at the Thursday care conference.",
   "extra": [
    {
     "title": "Gastroprotection",
     "text": "Start pantoprazole 40 mg PO daily now to treat the active bleed and prevent recurrence."
    }
   ],
   "tapers": {},
   "corrected": [],
   "review": [
    "The draft states the patient's weight, but no weight is in the note. Confirm it before using the dose."
   ],
   "suggestions": {
    "apixaban": {
     "short": "Hold immediately due to active GI bleed.",
     "full": "Hold immediately due to active GI bleed. Do not restart until the bleeding source is controlled and the prescriber weighs stroke vs. bleed risk. Upon restart, the correct dose is 5 mg BID. The patient meets zero criteria for dose reduction (age <80, weight >60 kg, SCr <1.5 mg/dL)."
    },
    "diclofenac": {
     "short": "Discontinue immediately.",
     "full": "Discontinue immediately. Chronic non-COX-selective NSAID use is contraindicated in patients with active GI bleeding and CKD due to high risks of further hemorrhage and acute kidney injury."
    },
    "gabapentin": {
     "short": "Continue 300 mg daily.",
     "full": "Continue 300 mg daily. The current dose is within the renal maximum for his kidney function. Monitor for sedation or dizziness contributing to fall risk. If discontinuation becomes necessary later, taper gradually (e.g., reduce by 100 mg every 3–7 days) to avoid withdrawal."
    },
    "metoprolol": {
     "short": "Continue 25 mg daily.",
     "full": "Continue 25 mg daily. No immediate adjustment required, but monitor heart rate and blood pressure closely given the dizziness and recent bleed. If dose reduction is needed, taper gradually (e.g., reduce by 12.5 mg every 3–7 days) to avoid rebound tachycardia."
    }
   }
  }
 },
 {
  "id": "messy-013",
  "title": "Hallucinations with Parkinson's",
  "text": "MRR request - unit 3B\nReview the regimen of a 75-year-old female with Parkinson's, dementia, and incontinence. Drugs: Carbidopa/Levodopa 25/100 TID, Quetiapine 100mg nightly, Oxybutynin 10mg ER, Aricept 5 mg, loperamide PRN. Labs: eGFR 48 mL/min, Sodium 128 mEq/L. She presents with worsening hallucinatoins and falls. Conduct a medication review using AGS Beers Criteria to assess anticholinergic burden and inappropriate antipsychotic use. Detect prescribing cascades and genertae a step-by-step deprescribing plan.",
  "draft": "**Patient Summary**\n75-year-old female with Parkinson’s disease, dementia, and incontinence presenting with worsening hallucinations and falls. Current medications include carbidopa/levodopa, quetiapine, oxybutynin, donepezil, and loperamide. Renal function is eGFR 48 mL/min/1.73m2 (KDIGO stage G3a). Laboratory review reveals hyponatremia (sodium 128 mEq/L). The clinical picture suggests a high anticholinergic burden contributing to cognitive decline, delirium, and falls, compounded by potential drug-drug interactions.\n\n**Problems Found**\n\n| Medication | Problem | Recommendation |\n| :--- | :--- | :--- |\n| Oxybutynin | High anticholinergic burden; worsens cognition in dementia; opposes donepezil. | Discontinue immediately. |\n| Quetiapine | Increases fall risk; worsens cognition in dementia. | Reduce to lowest effective dose; do not discontinue unless psychosis resolves. |\n| Donepezil | Possible prescribing cascade trigger for incontinence. | Continue; monitor sodium and urinary symptoms. |\n| Carbidopa/Levodopa | Dopaminergic trigger for psychosis. | Monitor for motor vs. psychotic symptom balance. |\n| Loperamide | PRN use; risk of constipation. | Continue PRN only if diarrhea occurs. |\n\n**Prioritized Plan**\n\n1. **Discontinue Oxybutynin:** This agent carries a HIGH Beers Criteria risk in dementia due to its anticholinergic properties, which directly worsen cognition and oppose the mechanism of donepezil. It is likely driving the worsening hallucinations and falls. Stop immediately to reduce anticholinergic burden. Implement scheduled toileting every 3 hours and consider non-pharmacologic interventions like absorbent pads. If pharmacologic therapy remains absolutely necessary after stabilization, consider mirabegron (monitor blood pressure), but avoid other anticholinergics.\n2. **Taper Quetiapine:** While quetiapine is an acceptable antipsychotic for Parkinson’s disease psychosis, it contributes to fall risk and cognitive impairment. Do not stop abruptly. Reduce to the lowest effective dose that controls hallucinations. \n   * **Taper Schedule:** Reduce from 100 mg nightly to 50 mg nightly for 7 days. If hallucinations remain controlled, maintain at 50 mg nightly. Do not discontinue unless psychosis has fully resolved after removing anticholinergic triggers.\n3. **Manage Incontinence:** Following oxybutynin cessation, monitor urinary frequency and urgency. If symptoms persist, evaluate for overflow incontinence secondary to Parkinson's neurogenic bladder before considering alternative agents.\n4. **Continue Donepezil:** Maintain current dose (5 mg daily). However, cholinesterase inhibitors can cause GI side effects and hyponatremia. Monitor sodium closely given the current level of 128 mEq/L.\n5. **Continue Carbidopa/Levodopa:** Essential for motor control. Ensure timing does not conflict with donepezil administration. Monitor for dyskinesias or orthostatic hypotension contributing to falls.\n6. **Continue Loperamide:** Use PRN only for diarrhea. Avoid chronic use to prevent constipation, which could exacerbate urinary retention.\n\n**Monitoring**\n\n* **Psychosis and Falls:** Assess hallucination severity weekly during the quetiapine taper. Document fall incidents daily. If hallucinations worsen significantly during the taper, hold the reduction and maintain the previous dose until stable.\n* **Cognition:** Monitor for improvement in alertness and orientation following oxybutynin discontinuation.\n* **Electrolytes:** Repeat basic metabolic panel in 1 week to monitor sodium trends, particularly given the baseline of 128 mEq/L and donepezil use. Hyponatremia may contribute to confusion and falls.\n* **Renal Function:** Monitor eGFR annually or with acute illness changes. Current status is KDIGO stage G3a.\n* **Urinary Symptoms:** Track incontinence episodes daily for one week after stopping oxybutynin to determine if pharmacotherapy is still required.\n* **Motor Function:** Monitor for changes in gait or rigidity as anticholinergic burden decreases.",
  "facts": {
   "prompt": "MRR request - unit 3B\nReview the regimen of a 75-year-old female with Parkinson's, dementia, and incontinence. Drugs: Carbidopa/Levodopa 25/100 TID, Quetiapine 100mg nightly, Oxybutynin 10mg ER, Aricept 5 mg, loperamide PRN. Labs: eGFR 48 mL/min, Sodium 128 mEq/L. She presents with worsening hallucinatoins and falls. Conduct a medication review using AGS Beers Criteria to assess anticholinergic burden and inappropriate antipsychotic use. Detect prescribing cascades and genertae a step-by-step deprescribing plan.\n\n=== REFERENCE FACTS (verified by rules engine; use them, never mention this block) ===\n- Medication names resolved (brand/abbreviation/misspelling -> generic): Aricept = donepezil\n- Kidney: eGFR 48 mL/min/1.73m2 = KDIGO stage G3a\n- Clinical safety checks beyond Beers (weigh these first):\n  * [MODERATE] quetiapine: Parkinson disease: quetiapine, clozapine and pimavanserin are the antipsychotics Beers allows; for psychosis, first reduce anticholinergics/dopaminergic triggers, then use the lowest effective dose - KEEP it (reduce, do not taper to zero) unless psychosis has fully resolved after triggers are removed (Parkinson disease with quetiapine)\n- Medication problems (2023 AGS Beers Criteria / renal dosing):\n  * [HIGH] oxybutynin: Dementia/cognitive impairment: drug worsens cognition (oxybutynin with dementia)\n  * [HIGH] quetiapine: History of falls/fractures: drug increases fall risk (quetiapine with falls)\n  * [HIGH] quetiapine: Dementia/cognitive impairment: drug worsens cognition (quetiapine with dementia)\n- Possible prescribing cascades (timeline not given; describe as possible and advise confirming):\n  * Possible prescribing cascade: Cholinesterase inhibitor -> incontinence -> bladder antimuscarinic (also opposes the AChEI) (donepezil and oxybutynin)\n- If stopped or reduced, these must be TAPERED with a concrete schedule (never stopped abruptly): quetiapine\n- No Beers/renal flag for: carbidopa-levodopa, loperamide - not the same as safe\n- Before writing 'continue' for any drug, check it against the presenting problem (bleeding, falls, bradycardia, hypoglycemia, confusion, constipation) and the labs; say what to monitor",
   "patient": {
    "age": 75.0,
    "sex": "female",
    "weight": null,
    "conditions": [
     "dementia",
     "falls",
     "parkinson"
    ]
   },
   "kidney": {
    "egfr": 48.0,
    "stage": "G3a",
    "crcl": null,
    "calculated": false
   },
   "meds": [
    {
     "drug": "oxybutynin",
     "written": "Oxybutynin",
     "dose": "10mg ER",
     "flags": [
      {
       "severity": "high",
       "text": "Dementia/cognitive impairment: drug worsens cognition",
       "evidence": "oxybutynin with dementia",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 10.0
    },
    {
     "drug": "quetiapine",
     "written": "Quetiapine",
     "dose": "100mg nightly",
     "flags": [
      {
       "severity": "moderate",
       "text": "Parkinson disease: quetiapine, clozapine and pimavanserin are the antipsychotics Beers allows; for psychosis, first reduce anticholinergics/dopaminergic triggers, then use the lowest effective dose - KEEP it (reduce, do not taper to zero) unless psychosis has fully resolved after triggers are removed",
       "evidence": "Parkinson disease with quetiapine",
       "source": "Safety check"
      },
      {
       "severity": "high",
       "text": "History of falls/fractures: drug increases fall risk",
       "evidence": "quetiapine with falls",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "Dementia/cognitive impairment: drug worsens cognition",
       "evidence": "quetiapine with dementia",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 100.0
    },
    {
     "drug": "carbidopa-levodopa",
     "written": "Carbidopa/Levodopa",
     "dose": "25/100 TID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": null
    },
    {
     "drug": "donepezil",
     "written": "Aricept",
     "dose": "5 mg",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 5.0
    },
    {
     "drug": "loperamide",
     "written": "loperamide",
     "dose": "PRN",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": null
    }
   ],
   "general": [],
   "cascades": [
    {
     "text": "Cholinesterase inhibitor -> incontinence -> bladder antimuscarinic (also opposes the AChEI)",
     "drugs": [
      "donepezil",
      "oxybutynin"
     ]
    }
   ],
   "missing": [
    "weight"
   ],
   "stopped": [],
   "read_as": []
  },
  "check": {
   "answer": "**Patient Summary**\n75-year-old female with Parkinson’s disease, dementia, and incontinence presenting with worsening hallucinations and falls. Current medications include carbidopa/levodopa, quetiapine, oxybutynin, donepezil, and loperamide. Renal function is eGFR 48 mL/min/1.73m2 (KDIGO stage G3a). Laboratory review reveals hyponatremia (sodium 128 mEq/L). The clinical picture suggests a high anticholinergic burden contributing to cognitive decline, delirium, and falls, compounded by potential drug-drug interactions.\n\n**Problems Found**\n\n| Medication | Problem | Recommendation |\n| :--- | :--- | :--- |\n| Oxybutynin | High anticholinergic burden; worsens cognition in dementia; opposes donepezil. | Discontinue immediately. |\n| Quetiapine | Increases fall risk; worsens cognition in dementia. | Reduce to lowest effective dose; do not discontinue unless psychosis resolves. |\n| Donepezil | Possible prescribing cascade trigger for incontinence. | Continue; monitor sodium and urinary symptoms. |\n| Carbidopa/Levodopa | Dopaminergic trigger for psychosis. | Monitor for motor vs. psychotic symptom balance. |\n| Loperamide | PRN use; risk of constipation. | Continue PRN only if diarrhea occurs. |\n\n**Prioritized Plan**\n\n1. **Discontinue Oxybutynin:** This agent carries a HIGH Beers Criteria risk in dementia due to its anticholinergic properties, which directly worsen cognition and oppose the mechanism of donepezil. It is likely driving the worsening hallucinations and falls. Stop immediately to reduce anticholinergic burden. Implement scheduled toileting every 3 hours and consider non-pharmacologic interventions like absorbent pads. If pharmacologic therapy remains absolutely necessary after stabilization, consider mirabegron (monitor blood pressure), but avoid other anticholinergics.\n2. **Taper Quetiapine:** While quetiapine is an acceptable antipsychotic for Parkinson’s disease psychosis, it contributes to fall risk and cognitive impairment. Do not stop abruptly. Reduce to the lowest effective dose that controls hallucinations. \n   * **Taper Schedule:** Reduce from 100 mg nightly to 50 mg nightly for 7 days. If hallucinations remain controlled, maintain at 50 mg nightly. Do not discontinue unless psychosis has fully resolved after removing anticholinergic triggers.\n3. **Manage Incontinence:** Following oxybutynin cessation, monitor urinary frequency and urgency. If symptoms persist, evaluate for overflow incontinence secondary to Parkinson's neurogenic bladder before considering alternative agents.\n4. **Continue Donepezil:** Maintain current dose (5 mg daily). However, cholinesterase inhibitors can cause GI side effects and hyponatremia. Monitor sodium closely given the current level of 128 mEq/L.\n5. **Continue Carbidopa/Levodopa:** Essential for motor control. Ensure timing does not conflict with donepezil administration. Monitor for dyskinesias or orthostatic hypotension contributing to falls.\n6. **Continue Loperamide:** Use PRN only for diarrhea. Avoid chronic use to prevent constipation, which could exacerbate urinary retention.\n\n**Monitoring**\n\n* **Psychosis and Falls:** Assess hallucination severity weekly during the quetiapine taper. Document fall incidents daily. If hallucinations worsen significantly during the taper, hold the reduction and maintain the previous dose until stable.\n* **Cognition:** Monitor for improvement in alertness and orientation following oxybutynin discontinuation.\n* **Electrolytes:** Repeat basic metabolic panel in 1 week to monitor sodium trends, particularly given the baseline of 128 mEq/L and donepezil use. Hyponatremia may contribute to confusion and falls.\n* **Renal Function:** Monitor eGFR annually or with acute illness changes. Current status is KDIGO stage G3a.\n* **Urinary Symptoms:** Track incontinence episodes daily for one week after stopping oxybutynin to determine if pharmacotherapy is still required.\n* **Motor Function:** Monitor for changes in gait or rigidity as anticholinergic burden decreases.",
   "extra": [
    {
     "title": "Manage Incontinence",
     "text": "Following oxybutynin cessation, monitor urinary frequency and urgency. If symptoms persist, evaluate for overflow incontinence secondary to Parkinson's neurogenic bladder before considering alternative agents."
    }
   ],
   "tapers": {},
   "corrected": [],
   "review": [],
   "suggestions": {
    "oxybutynin": {
     "short": "Discontinue immediately.",
     "full": "Discontinue immediately. This agent carries a HIGH Beers Criteria risk in dementia due to its anticholinergic properties, which directly worsen cognition and oppose the mechanism of donepezil. It is likely driving the worsening hallucinations and falls. Stop immediately to reduce anticholinergic burden. Implement scheduled toileting every 3 hours and consider non-pharmacologic interventions like absorbent pads. If pharmacologic therapy remains absolutely necessary after stabilization, consider mirabegron (monitor blood pressure), but avoid other anticholinergics."
    },
    "quetiapine": {
     "short": "Reduce to lowest effective dose; do not discontinue unless psychosis resolves.",
     "full": "Reduce to lowest effective dose; do not discontinue unless psychosis resolves. Taper Schedule: Reduce from 100 mg nightly to 50 mg nightly for 7 days. If hallucinations remain controlled, maintain at 50 mg nightly. Do not discontinue unless psychosis has fully resolved after removing anticholinergic triggers. Reason: While quetiapine is an acceptable antipsychotic for Parkinson’s disease psychosis, it contributes to fall risk and cognitive impairment. Do not stop abruptly. Reduce to the lowest effective dose that controls hallucinations."
    },
    "donepezil": {
     "short": "Continue; monitor sodium and urinary symptoms.",
     "full": "Continue; monitor sodium and urinary symptoms. Maintain current dose (5 mg daily). However, cholinesterase inhibitors can cause GI side effects and hyponatremia. Monitor sodium closely given the current level of 128 mEq/L."
    },
    "carbidopa-levodopa": {
     "short": "Monitor for motor vs. psychotic symptom balance.",
     "full": "Monitor for motor vs. psychotic symptom balance. Essential for motor control. Ensure timing does not conflict with donepezil administration. Monitor for dyskinesias or orthostatic hypotension contributing to falls."
    },
    "loperamide": {
     "short": "Continue PRN only if diarrhea occurs.",
     "full": "Continue PRN only if diarrhea occurs. Use PRN only for diarrhea. Avoid chronic use to prevent constipation, which could exacerbate urinary retention."
    }
   }
  }
 },
 {
  "id": "messy-014",
  "title": "Sedation and unsteady gait",
  "text": "Review the case of an 88yo M with Alzheimer's, agitation, and insomnia experiencing severe sedation and gait ataxia. Medications: Seroquel 200 mg, temazepam 20mg, donepezil 10 mg, and Benadryl 25 mg. Labs:. Perform a medication audit applying AGS Beers Criteria to pinpoint inpapropriate psychotropic polypharmacy. Outline a cautiosu deprescribing and substitution plan to reduce sedation and fall risk.",
  "draft": "**Patient Summary**\n88-year-old male with Alzheimer's disease presenting with severe sedation and gait ataxia. Current regimen includes quetiapine 200 mg, temazepam 20 mg, diphenhydramine 25 mg, and donepezil 10 mg. The clinical picture suggests significant CNS depression and anticholinergic burden contributing to falls and cognitive decline.\n\n**Problems Found**\n\n| Medication | Problem | Recommendation |\n| :--- | :--- | :--- |\n| Diphenhydramine | High anticholinergic burden; worsens cognition; increases fall risk. | Discontinue immediately. |\n| Quetiapine | Antipsychotic without psychotic disorder indication; increases mortality/stroke risk in dementia; worsens cognition; increases fall risk. | Taper and discontinue. |\n| Temazepam | Benzodiazepine; increases risk of cognitive impairment, delirium, falls, and fractures. | Taper and discontinue after quetiapine. |\n| Donepezil | Cholinesterase inhibitor; potential bradycardia/syncope risk. | Continue; monitor heart rate. |\n\n**Prioritized Plan**\nThe patient is on two CNS-active medications requiring tapering (quetiapine and temazepam). To minimize withdrawal and instability, taper ONE agent at a time. Quetiapine is prioritized first due to its strong association with increased mortality and stroke risk in dementia patients.\n\n1. **Diphenhydramine:** Stop immediately. No taper required. This first-generation antihistamine is highly anticholinergic and directly opposes the mechanism of donepezil while worsening cognition and increasing fall risk.\n2. **Quetiapine:** Taper and discontinue.\n   * Schedule: Reduce to 100 mg nightly x 7 days, then 50 mg nightly x 7 days, then stop.\n   * Rationale: Reduces mortality and stroke risk in dementia; addresses severe sedation and ataxia.\n3. **Temazepam:** Taper and discontinue only after quetiapine is fully discontinued and the patient is stable.\n   * Schedule: Reduce to 10 mg nightly x 7 days, then 5 mg nightly x 7 days, then stop.\n   * Substitution: Implement non-pharmacologic sleep hygiene measures (fixed wake times, limit daytime napping, reduce evening noise/light). Avoid substituting with other sedatives.\n4. **Donepezil:** Continue 10 mg daily. Monitor for bradycardia or syncope, especially during the tapering period when sedation may fluctuate.\n\n**Monitoring**\n* **Renal Function:** No creatinine, eGFR, or CrCl provided. Recommend checking renal function to ensure appropriate dosing of all medications.\n* **Cognition & Behavior:** Monitor for improvement in alertness and reduction in agitation following the removal of anticholinergic and sedative burdens.\n* **Falls:** Track fall incidence weekly during the tapering process.\n* **Vitals:** Monitor heart rate regularly due to donepezil use and potential orthostasis from sedative withdrawal.\n* **Withdrawal:** Watch for rebound insomnia, anxiety, or tremors during the temazepam taper. If severe, hold at the current dose until stable before further reduction.",
  "facts": {
   "prompt": "Review the case of an 88yo M with Alzheimer's, agitation, and insomnia experiencing severe sedation and gait ataxia. Medications: Seroquel 200 mg, temazepam 20mg, donepezil 10 mg, and Benadryl 25 mg. Labs:. Perform a medication audit applying AGS Beers Criteria to pinpoint inpapropriate psychotropic polypharmacy. Outline a cautiosu deprescribing and substitution plan to reduce sedation and fall risk.\n\n=== REFERENCE FACTS (verified by rules engine; use them, never mention this block) ===\n- Medication names resolved (brand/abbreviation/misspelling -> generic): Seroquel = quetiapine; Benadryl = diphenhydramine\n- Kidney: no creatinine, eGFR or CrCl given - do not state a CKD stage; recommend checking renal function\n- Clinical safety checks beyond Beers (weigh these first):\n  * [MODERATE] quetiapine, temazepam: Two or more CNS-active drugs need tapering: taper ONE at a time (finish or pause one taper before starting the next); say which goes first and why (2 drugs need tapering)\n- Medication problems (2023 AGS Beers Criteria / renal dosing):\n  * [HIGH] diphenhydramine: First-generation antihistamine: highly anticholinergic; confusion, constipation, falls (diphenhydramine on medication list)\n  * [HIGH] diphenhydramine: Dementia/cognitive impairment: drug worsens cognition (diphenhydramine with dementia)\n  * [HIGH] quetiapine: Antipsychotic without psychotic-disorder indication: stroke, cognitive decline, mortality in dementia (quetiapine on medication list)\n  * [HIGH] quetiapine: History of falls/fractures: drug increases fall risk (quetiapine with falls)\n  * [HIGH] quetiapine: Dementia/cognitive impairment: drug worsens cognition (quetiapine with dementia)\n  * [HIGH] temazepam: Benzodiazepine: cognitive impairment, delirium, falls, fractures (temazepam on medication list)\n  * [HIGH] temazepam: History of falls/fractures: drug increases fall risk (temazepam with falls)\n  * [HIGH] temazepam: Dementia/cognitive impairment: drug worsens cognition (temazepam with dementia)\n- If stopped or reduced, these must be TAPERED with a concrete schedule (never stopped abruptly): quetiapine, temazepam\n- No Beers/renal flag for: donepezil - not the same as safe\n- Before writing 'continue' for any drug, check it against the presenting problem (bleeding, falls, bradycardia, hypoglycemia, confusion, constipation) and the labs; say what to monitor",
   "patient": {
    "age": 88.0,
    "sex": "male",
    "weight": null,
    "conditions": [
     "dementia",
     "falls",
     "insomnia"
    ]
   },
   "kidney": {
    "egfr": null,
    "stage": null,
    "crcl": null,
    "calculated": false
   },
   "meds": [
    {
     "drug": "diphenhydramine",
     "written": "Benadryl",
     "dose": "25 mg",
     "flags": [
      {
       "severity": "high",
       "text": "First-generation antihistamine: highly anticholinergic; confusion, constipation, falls",
       "evidence": "diphenhydramine on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "Dementia/cognitive impairment: drug worsens cognition",
       "evidence": "diphenhydramine with dementia",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 25.0
    },
    {
     "drug": "quetiapine",
     "written": "Seroquel",
     "dose": "200 mg",
     "flags": [
      {
       "severity": "moderate",
       "text": "Two or more CNS-active drugs need tapering: taper ONE at a time (finish or pause one taper before starting the next); say which goes first and why",
       "evidence": "2 drugs need tapering",
       "source": "Safety check"
      },
      {
       "severity": "high",
       "text": "Antipsychotic without psychotic-disorder indication: stroke, cognitive decline, mortality in dementia",
       "evidence": "quetiapine on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "History of falls/fractures: drug increases fall risk",
       "evidence": "quetiapine with falls",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "Dementia/cognitive impairment: drug worsens cognition",
       "evidence": "quetiapine with dementia",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 200.0
    },
    {
     "drug": "temazepam",
     "written": "temazepam",
     "dose": "20mg",
     "flags": [
      {
       "severity": "moderate",
       "text": "Two or more CNS-active drugs need tapering: taper ONE at a time (finish or pause one taper before starting the next); say which goes first and why",
       "evidence": "2 drugs need tapering",
       "source": "Safety check"
      },
      {
       "severity": "high",
       "text": "Benzodiazepine: cognitive impairment, delirium, falls, fractures",
       "evidence": "temazepam on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "History of falls/fractures: drug increases fall risk",
       "evidence": "temazepam with falls",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "Dementia/cognitive impairment: drug worsens cognition",
       "evidence": "temazepam with dementia",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 20.0
    },
    {
     "drug": "donepezil",
     "written": "donepezil",
     "dose": "10 mg",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [
    "weight",
    "kidney function"
   ],
   "stopped": [],
   "read_as": []
  },
  "check": {
   "answer": "**Patient Summary**\n88-year-old male with Alzheimer's disease presenting with severe sedation and gait ataxia. Current regimen includes quetiapine 200 mg, temazepam 20 mg, diphenhydramine 25 mg, and donepezil 10 mg. The clinical picture suggests significant CNS depression and anticholinergic burden contributing to falls and cognitive decline.\n\n**Problems Found**\n\n| Medication | Problem | Recommendation |\n| :--- | :--- | :--- |\n| Diphenhydramine | High anticholinergic burden; worsens cognition; increases fall risk. | Discontinue immediately. |\n| Quetiapine | Antipsychotic without psychotic disorder indication; increases mortality/stroke risk in dementia; worsens cognition; increases fall risk. | Taper and discontinue. |\n| Temazepam | Benzodiazepine; increases risk of cognitive impairment, delirium, falls, and fractures. | Taper and discontinue after quetiapine. |\n| Donepezil | Cholinesterase inhibitor; potential bradycardia/syncope risk. | Continue; monitor heart rate. |\n\n**Prioritized Plan**\nThe patient is on two CNS-active medications requiring tapering (quetiapine and temazepam). To minimize withdrawal and instability, taper ONE agent at a time. Quetiapine is prioritized first due to its strong association with increased mortality and stroke risk in dementia patients.\n\n1. **Diphenhydramine:** Stop immediately. No taper required. This first-generation antihistamine is highly anticholinergic and directly opposes the mechanism of donepezil while worsening cognition and increasing fall risk.\n2. **Quetiapine:** Taper and discontinue.\n   * Schedule: Reduce to 100 mg nightly x 7 days, then 50 mg nightly x 7 days, then stop.\n   * Rationale: Reduces mortality and stroke risk in dementia; addresses severe sedation and ataxia.\n3. **Temazepam:** Taper and discontinue only after quetiapine is fully discontinued and the patient is stable.\n   * Schedule: Reduce to 10 mg nightly x 7 days, then 5 mg nightly x 7 days, then stop.\n   * Substitution: Implement non-pharmacologic sleep hygiene measures (fixed wake times, limit daytime napping, reduce evening noise/light). Avoid substituting with other sedatives.\n4. **Donepezil:** Continue 10 mg daily. Monitor for bradycardia or syncope, especially during the tapering period when sedation may fluctuate.\n\n**Monitoring**\n* **Renal Function:** No creatinine, eGFR, or CrCl provided. Recommend checking renal function to ensure appropriate dosing of all medications.\n* **Cognition & Behavior:** Monitor for improvement in alertness and reduction in agitation following the removal of anticholinergic and sedative burdens.\n* **Falls:** Track fall incidence weekly during the tapering process.\n* **Vitals:** Monitor heart rate regularly due to donepezil use and potential orthostasis from sedative withdrawal.\n* **Withdrawal:** Watch for rebound insomnia, anxiety, or tremors during the temazepam taper. If severe, hold at the current dose until stable before further reduction.",
   "extra": [],
   "tapers": {
    "temazepam": [
     "Some cuts are bigger than 25% in 2 weeks, the 2025 joint guideline's limit for people who take a benzodiazepine regularly. Consider a slower taper."
    ]
   },
   "corrected": [],
   "review": [],
   "suggestions": {
    "diphenhydramine": {
     "short": "Discontinue immediately.",
     "full": "Discontinue immediately. Stop immediately. No taper required. This first-generation antihistamine is highly anticholinergic and directly opposes the mechanism of donepezil while worsening cognition and increasing fall risk."
    },
    "quetiapine": {
     "short": "Taper and discontinue.",
     "full": "Taper and discontinue. Schedule: Reduce to 100 mg nightly x 7 days, then 50 mg nightly x 7 days, then stop. Rationale: Reduces mortality and stroke risk in dementia; addresses severe sedation and ataxia. Reason: Taper and discontinue."
    },
    "temazepam": {
     "short": "Taper and discontinue after quetiapine.",
     "full": "Taper and discontinue after quetiapine. Schedule: Reduce to 10 mg nightly x 7 days, then 5 mg nightly x 7 days, then stop. Substitution: Implement non-pharmacologic sleep hygiene measures (fixed wake times, limit daytime napping, reduce evening noise/light). Avoid substituting with other sedatives. Reason: Taper and discontinue only after quetiapine is fully discontinued and the patient is stable."
    },
    "donepezil": {
     "short": "Continue; monitor heart rate.",
     "full": "Continue; monitor heart rate. Continue 10 mg daily. Monitor for bradycardia or syncope, especially during the tapering period when sedation may fluctuate."
    }
   }
  }
 }
];
