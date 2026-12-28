window.SAMPLES = [
 {
  "id": "messy-044",
  "title": "GI bleed on a blood thinner",
  "topic": "Bleeding",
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
  "topic": "Parkinson's",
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
  "topic": "Sedation",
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
     "full": "Taper and discontinue. Schedule: Reduce to 100 mg nightly x 7 days, then 50 mg nightly x 7 days, then stop. Rationale: Reduces mortality and stroke risk in dementia; addresses severe sedation and ataxia."
    },
    "temazepam": {
     "short": "Taper and discontinue after quetiapine.",
     "full": "Taper and discontinue only after quetiapine is fully discontinued and the patient is stable. Schedule: Reduce to 10 mg nightly x 7 days, then 5 mg nightly x 7 days, then stop. Substitution: Implement non-pharmacologic sleep hygiene measures (fixed wake times, limit daytime napping, reduce evening noise/light). Avoid substituting with other sedatives."
    },
    "donepezil": {
     "short": "Continue; monitor heart rate.",
     "full": "Continue; monitor heart rate. Continue 10 mg daily. Monitor for bradycardia or syncope, especially during the tapering period when sedation may fluctuate."
    }
   }
  }
 },
 {
  "id": "case-three-falls-in-a-month",
  "topic": "Falls",
  "title": "Three falls in a month",
  "text": "From: day RN, unit 2A\n83yo F, wt 54 kg, HTN, osteoporosis, insomnia. 3 falls this month, last one at 0200 going to the bathroom.\nMeds: Ambien 10 mg qhs, amlodipine 5 mg daily, Fosamax 70 mg weekly, cholecalciferol 1000 IU daily.\nCr 0.9 mg/dL. Anything here making her fall?",
  "draft": null,
  "facts": {
   "patient": {
    "age": 83.0,
    "sex": "female",
    "weight": 54.0,
    "conditions": [
     "falls",
     "hypertension",
     "insomnia"
    ]
   },
   "kidney": {
    "egfr": 63.4,
    "stage": "G2",
    "crcl": 40.4,
    "calculated": true
   },
   "meds": [
    {
     "drug": "zolpidem",
     "written": "Ambien",
     "dose": "10 mg qhs",
     "flags": [
      {
       "severity": "moderate",
       "text": "Zolpidem above the 5 mg geriatric maximum (IR)",
       "evidence": "10 mg/day",
       "source": "Safety check"
      },
      {
       "severity": "high",
       "text": "Z-drug hypnotic: delirium, falls, fractures; minimal sleep benefit",
       "evidence": "zolpidem on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "History of falls/fractures: drug increases fall risk",
       "evidence": "zolpidem with falls",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 10.0
    },
    {
     "drug": "alendronate",
     "written": "Fosamax",
     "dose": "70 mg weekly",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    },
    {
     "drug": "amlodipine",
     "written": "amlodipine",
     "dose": "5 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 5.0
    },
    {
     "drug": "vitamin d",
     "written": "cholecalciferol",
     "dose": "1000 IU daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": null
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-black-stools-for-three-days",
  "topic": "Bleeding",
  "title": "Black stools for three days",
  "text": "ED note\n77yo M, 82 kg, Afib, osteoarthritis. Melena x3 days, tired. Meds: warfarin 5 mg daily, ibuprofen 600 mg TID, metoprolol 25 mg BID. INR 3.8, hemoglobin 8.4 g/dL, creatinine 1.2 mg/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 77.0,
    "sex": "male",
    "weight": 82.0,
    "conditions": [
     "atrial_fibrillation",
     "gi_bleed"
    ]
   },
   "kidney": {
    "egfr": 62.3,
    "stage": "G2",
    "crcl": 59.8,
    "calculated": true
   },
   "meds": [
    {
     "drug": "ibuprofen",
     "written": "ibuprofen",
     "dose": "600 mg TID",
     "flags": [
      {
       "severity": "high",
       "text": "No gastroprotection: start a PPI (and stop the NSAID)",
       "evidence": "active GI bleeding",
       "source": "Safety check"
      },
      {
       "severity": "moderate",
       "text": "Chronic non-COX-selective NSAID: GI bleeding, AKI, hypertension (avoid unless alternatives fail and gastroprotection used)",
       "evidence": "ibuprofen on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 1800.0
    },
    {
     "drug": "warfarin",
     "written": "warfarin",
     "dose": "5 mg daily",
     "flags": [
      {
       "severity": "high",
       "text": "Active bleeding on an anticoagulant/antiplatelet: do NOT simply continue - hold and urgently weigh bleeding vs. stroke/clot risk with the prescriber; restart decision after the source is controlled",
       "evidence": "bleeding reported, Hb 8.4 g/dL",
       "source": "Safety check"
      },
      {
       "severity": "low",
       "text": "Warfarin as initial therapy for AF/VTE unless DOACs contraindicated (do not switch if long-term stable INR without review)",
       "evidence": "warfarin on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 5.0
    },
    {
     "drug": "metoprolol",
     "written": "metoprolol",
     "dose": "25 mg BID",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 50.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-confused-since-the-weekend",
  "topic": "Confusion",
  "title": "Confused since the weekend",
  "text": "From: night RN\n87yo F, 50 kg. Usually sharp, muddled since Saturday. Couldn't sleep so someone gave her a night-time cold and sleep tablet. Meds: Benadryl 50 mg qhs, amlodipine 5 mg daily, levothyroxine 75 mcg daily. Creatinine 1.0 mg/dL, Na 138 mEq/L.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 87.0,
    "sex": "female",
    "weight": 50.0,
    "conditions": []
   },
   "kidney": {
    "egfr": 54.5,
    "stage": "G3a",
    "crcl": 31.3,
    "calculated": true
   },
   "meds": [
    {
     "drug": "diphenhydramine",
     "written": "Benadryl",
     "dose": "50 mg qhs",
     "flags": [
      {
       "severity": "high",
       "text": "First-generation antihistamine: highly anticholinergic; confusion, constipation, falls",
       "evidence": "diphenhydramine on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 50.0
    },
    {
     "drug": "amlodipine",
     "written": "amlodipine",
     "dose": "5 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 5.0
    },
    {
     "drug": "levothyroxine",
     "written": "levothyroxine",
     "dose": "75 mcg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 0.075
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-asleep-at-the-lunch-table",
  "topic": "Sedation",
  "title": "Asleep at the lunch table",
  "text": "Unit 1C\n81yo M, 66 kg, dementia, falls asleep at lunch every day. Meds: Seroquel 100 mg qhs, Ativan 1 mg BID, trazodone 100 mg qhs, memantine 10 mg BID. Creatinine 1.2 mg/dL. Staff say he's \"no trouble now\".",
  "draft": null,
  "facts": {
   "patient": {
    "age": 81.0,
    "sex": "male",
    "weight": 66.0,
    "conditions": [
     "dementia",
     "falls"
    ]
   },
   "kidney": {
    "egfr": 60.8,
    "stage": "G2",
    "crcl": 45.1,
    "calculated": true
   },
   "meds": [
    {
     "drug": "lorazepam",
     "written": "Ativan",
     "dose": "1 mg BID",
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
       "evidence": "lorazepam on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "History of falls/fractures: drug increases fall risk",
       "evidence": "lorazepam with falls",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "Dementia/cognitive impairment: drug worsens cognition",
       "evidence": "lorazepam with dementia",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 2.0
    },
    {
     "drug": "quetiapine",
     "written": "Seroquel",
     "dose": "100 mg qhs",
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
     "daily": 100.0
    },
    {
     "drug": "memantine",
     "written": "memantine",
     "dose": "10 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 20.0
    },
    {
     "drug": "trazodone",
     "written": "trazodone",
     "dose": "100 mg qhs",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 100.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-swollen-legs-and-little-urine",
  "topic": "Kidney",
  "title": "Swollen legs and little urine",
  "text": "81yo M, 78 kg, HTN, HF, arthritis. Hardly passing urine for 2 days. Meds: enalapril 10 mg BID, lasix 40 mg BID, Motrin 600 mg TID. Creatinine 3.1 mg/dL (was 1.3 in Sept), K 5.7 mEq/L.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 81.0,
    "sex": "male",
    "weight": 78.0,
    "conditions": [
     "hypertension"
    ]
   },
   "kidney": {
    "egfr": 19.5,
    "stage": "G4",
    "crcl": 20.6,
    "calculated": true
   },
   "meds": [
    {
     "drug": "ibuprofen",
     "written": "Motrin",
     "dose": "600 mg TID",
     "flags": [
      {
       "severity": "high",
       "text": "NSAID with CrCl <30 (CKD 4+): AKI, further decline",
       "evidence": "ibuprofen with CrCl 20.6",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "moderate",
       "text": "Chronic non-COX-selective NSAID: GI bleeding, AKI, hypertension (avoid unless alternatives fail and gastroprotection used)",
       "evidence": "ibuprofen on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 1800.0
    },
    {
     "drug": "enalapril",
     "written": "enalapril",
     "dose": "10 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 20.0
    },
    {
     "drug": "furosemide",
     "written": "lasix",
     "dose": "40 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 80.0
    }
   ],
   "general": [],
   "cascades": [
    {
     "text": "NSAID -> raised BP -> added antihypertensive (confirm timeline)",
     "drugs": [
      "enalapril",
      "ibuprofen"
     ]
    }
   ],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-sweaty-and-shaking-at-3-am",
  "topic": "Diabetes",
  "title": "Sweaty and shaking at 3 am",
  "text": "80yo F, 51 kg, T2DM, lives alone. Wakes sweaty and shaking around 3 am. Meds: Lantus 30 units qhs, glipizide 10 mg BID, amlodipine 5 mg daily. HbA1c 5.9%, creatinine 1.4 mg/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 80.0,
    "sex": "female",
    "weight": 51.0,
    "conditions": [
     "diabetes"
    ]
   },
   "kidney": {
    "egfr": 38.0,
    "stage": "G3b",
    "crcl": 25.8,
    "calculated": true
   },
   "meds": [
    {
     "drug": "glipizide",
     "written": "glipizide",
     "dose": "10 mg BID",
     "flags": [
      {
       "severity": "high",
       "text": "Over-treated diabetes: stop the sulfonylurea AND reduce insulin (often 10-20%); older-adult A1c target about 7-8%",
       "evidence": "A1c 5.9%",
       "source": "Safety check"
      },
      {
       "severity": "moderate",
       "text": "Sulfonylurea: prolonged hypoglycemia risk; avoid as first- or second-line",
       "evidence": "glipizide on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 20.0
    },
    {
     "drug": "insulin glargine",
     "written": "Lantus",
     "dose": "30 units qhs",
     "flags": [
      {
       "severity": "high",
       "text": "Over-treated diabetes: stop the sulfonylurea AND reduce insulin (often 10-20%); older-adult A1c target about 7-8%",
       "evidence": "A1c 5.9%",
       "source": "Safety check"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 30.0
    },
    {
     "drug": "amlodipine",
     "written": "amlodipine",
     "dose": "5 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 5.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-racing-heart-dry-mouth",
  "topic": "Heart",
  "title": "Racing heart, dry mouth",
  "text": "77yo F, 58 kg, HTN, depression, OAB. Palpitations, dry mouth, can't focus on her book. Meds: Pamelor 75 mg qhs, Detrol 2 mg BID, metoprolol 25 mg BID, atorvastatin 20 mg daily. Creatinine 0.8 mg/dL. ECG: sinus tachycardia 112.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 77.0,
    "sex": "female",
    "weight": 58.0,
    "conditions": [
     "hypertension"
    ]
   },
   "kidney": {
    "egfr": 75.8,
    "stage": "G2",
    "crcl": 53.9,
    "calculated": true
   },
   "meds": [
    {
     "drug": "nortriptyline",
     "written": "Pamelor",
     "dose": "75 mg qhs",
     "flags": [
      {
       "severity": "high",
       "text": "Strongly anticholinergic antidepressant: sedation, orthostatic hypotension, confusion (doxepin <=6 mg/day excepted)",
       "evidence": "nortriptyline on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": ">=2 strongly anticholinergic drugs: cognitive decline",
       "evidence": "2 drugs: nortriptyline, tolterodine",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 75.0
    },
    {
     "drug": "tolterodine",
     "written": "Detrol",
     "dose": "2 mg BID",
     "flags": [
      {
       "severity": "high",
       "text": ">=2 strongly anticholinergic drugs: cognitive decline",
       "evidence": "2 drugs: nortriptyline, tolterodine",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 4.0
    },
    {
     "drug": "atorvastatin",
     "written": "atorvastatin",
     "dose": "20 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 20.0
    },
    {
     "drug": "metoprolol",
     "written": "metoprolol",
     "dose": "25 mg BID",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 50.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-stiffer-after-a-nausea-tablet",
  "topic": "Parkinson's",
  "title": "Stiffer after a nausea tablet",
  "text": "79yo M, 73 kg, Parkinson's disease. Much stiffer this week, was given something for nausea. Meds: carbidopa-levodopa 25/100 mg QID, prochlorperazine 10 mg TID PRN, senna 8.6 mg qhs. Creatinine 1.1 mg/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 79.0,
    "sex": "male",
    "weight": 73.0,
    "conditions": [
     "parkinson"
    ]
   },
   "kidney": {
    "egfr": 68.3,
    "stage": "G2",
    "crcl": 56.2,
    "calculated": true
   },
   "meds": [
    {
     "drug": "prochlorperazine",
     "written": "prochlorperazine",
     "dose": "10 mg TID PRN",
     "flags": [
      {
       "severity": "high",
       "text": "Parkinson disease: dopamine antagonist worsens parkinsonism",
       "evidence": "prochlorperazine with parkinson",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 30.0
    },
    {
     "drug": "carbidopa-levodopa",
     "written": "carbidopa-levodopa",
     "dose": "25/100 mg QID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 400.0
    },
    {
     "drug": "senna",
     "written": "senna",
     "dose": "8.6 mg qhs",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 8.6
    }
   ],
   "general": [],
   "cascades": [
    {
     "text": "Dopamine antagonist -> parkinsonism -> antiparkinson agent",
     "drugs": [
      "carbidopa-levodopa",
      "prochlorperazine"
     ]
    }
   ],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-cant-pass-urine",
  "topic": "Bladder and bowel",
  "title": "Can't pass urine",
  "text": "ED\n78yo M, 83 kg, BPH, bad cold. No urine for 14 hrs, 900 mL drained. Meds: tamsulosin 0.4 mg daily, chlorpheniramine 4 mg q6h, oxybutynin 5 mg BID, losartan 50 mg daily. Creatinine 1.8 mg/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 78.0,
    "sex": "male",
    "weight": 83.0,
    "conditions": [
     "bph"
    ]
   },
   "kidney": {
    "egfr": 38.1,
    "stage": "G3b",
    "crcl": 39.7,
    "calculated": true
   },
   "meds": [
    {
     "drug": "chlorpheniramine",
     "written": "chlorpheniramine",
     "dose": "4 mg q6h",
     "flags": [
      {
       "severity": "high",
       "text": "First-generation antihistamine: highly anticholinergic; confusion, constipation, falls",
       "evidence": "chlorpheniramine on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": ">=2 strongly anticholinergic drugs: cognitive decline",
       "evidence": "2 drugs: chlorpheniramine, oxybutynin",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "moderate",
       "text": "LUTS/BPH: strongly anticholinergic drug may cause urinary retention",
       "evidence": "chlorpheniramine with bph",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 16.0
    },
    {
     "drug": "oxybutynin",
     "written": "oxybutynin",
     "dose": "5 mg BID",
     "flags": [
      {
       "severity": "high",
       "text": ">=2 strongly anticholinergic drugs: cognitive decline",
       "evidence": "2 drugs: chlorpheniramine, oxybutynin",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 10.0
    },
    {
     "drug": "losartan",
     "written": "losartan",
     "dose": "50 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 50.0
    },
    {
     "drug": "tamsulosin",
     "written": "tamsulosin",
     "dose": "0.4 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 0.4
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-blood-too-thin-after-a-chest-antibiotic",
  "topic": "Interactions",
  "title": "Blood too thin after a chest antibiotic",
  "text": "74yo M, 87 kg, Afib, chest infection. INR 5.4 today, was 2.3 last week. Meds: warfarin 5 mg daily, clarithromycin 500 mg BID, metoprolol 50 mg BID. Creatinine 1.1 mg/dL. No bleeding so far.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 74.0,
    "sex": "male",
    "weight": 87.0,
    "conditions": [
     "atrial_fibrillation"
    ]
   },
   "kidney": {
    "egfr": 70.4,
    "stage": "G2",
    "crcl": 72.5,
    "calculated": true
   },
   "meds": [
    {
     "drug": "clarithromycin",
     "written": "clarithromycin",
     "dose": "500 mg BID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Warfarin interaction: increased bleeding risk / INR rise",
       "evidence": "warfarin + clarithromycin",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 1000.0
    },
    {
     "drug": "warfarin",
     "written": "warfarin",
     "dose": "5 mg daily",
     "flags": [
      {
       "severity": "moderate",
       "text": "Warfarin interaction: increased bleeding risk / INR rise",
       "evidence": "warfarin + clarithromycin",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "low",
       "text": "Warfarin as initial therapy for AF/VTE unless DOACs contraindicated (do not switch if long-term stable INR without review)",
       "evidence": "warfarin on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 5.0
    },
    {
     "drug": "metoprolol",
     "written": "metoprolol",
     "dose": "50 mg BID",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 100.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-dizzy-when-standing",
  "topic": "Falls",
  "title": "Dizzy when standing",
  "text": "79-year-old male, 71 kg. BPH, hypertension, gout. Lightheaded every morning when he stands, BP 142/78 lying and 108/60 standing. Meds: Cardura 8 mg qhs, Flomax 0.4 mg daily, HCTZ 25 mg daily, allopurinol 100 mg daily. Creatinine 1.2 mg/dL. Pls review before Thursday.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 79.0,
    "sex": "male",
    "weight": 71.0,
    "conditions": [
     "bph",
     "hypertension"
    ]
   },
   "kidney": {
    "egfr": 61.5,
    "stage": "G2",
    "crcl": 50.1,
    "calculated": true
   },
   "meds": [
    {
     "drug": "doxazosin",
     "written": "Cardura",
     "dose": "8 mg qhs",
     "flags": [
      {
       "severity": "high",
       "text": "Two alpha-1 blockers: duplicate therapy, orthostatic hypotension and falls; keep one (tamsulosin if BPH is the indication)",
       "evidence": "doxazosin + tamsulosin",
       "source": "Safety check"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 8.0
    },
    {
     "drug": "tamsulosin",
     "written": "Flomax",
     "dose": "0.4 mg daily",
     "flags": [
      {
       "severity": "high",
       "text": "Two alpha-1 blockers: duplicate therapy, orthostatic hypotension and falls; keep one (tamsulosin if BPH is the indication)",
       "evidence": "doxazosin + tamsulosin",
       "source": "Safety check"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 0.4
    },
    {
     "drug": "allopurinol",
     "written": "allopurinol",
     "dose": "100 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 100.0
    },
    {
     "drug": "hydrochlorothiazide",
     "written": "HCTZ",
     "dose": "25 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 25.0
    }
   ],
   "general": [],
   "cascades": [
    {
     "text": "Diuretic -> hyperuricemia/gout -> gout therapy",
     "drugs": [
      "allopurinol",
      "hydrochlorothiazide"
     ]
    }
   ],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-nosebleeds-that-wont-stop",
  "topic": "Bleeding",
  "title": "Nosebleeds that won't stop",
  "text": "81yo F, 57 kg. Afib and recurrent UTI. Nosebleeds on and off since Tuesday. Started an antibiotic 5 days ago. Meds: Coumadin 4 mg daily, Bactrim 1 tab BID, amlodipine 5 mg daily, levothyroxine 50 mcg daily. INR 6.1, creatinine 1.1 mg/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 81.0,
    "sex": "female",
    "weight": 57.0,
    "conditions": [
     "atrial_fibrillation"
    ]
   },
   "kidney": {
    "egfr": 50.5,
    "stage": "G3a",
    "crcl": 36.1,
    "calculated": true
   },
   "meds": [
    {
     "drug": "trimethoprim-sulfamethoxazole",
     "written": "Bactrim",
     "dose": "1 tab BID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Warfarin interaction: increased bleeding risk / INR rise",
       "evidence": "warfarin + trimethoprim-sulfamethoxazole",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": null
    },
    {
     "drug": "warfarin",
     "written": "Coumadin",
     "dose": "4 mg daily",
     "flags": [
      {
       "severity": "moderate",
       "text": "Warfarin interaction: increased bleeding risk / INR rise",
       "evidence": "warfarin + trimethoprim-sulfamethoxazole",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "low",
       "text": "Warfarin as initial therapy for AF/VTE unless DOACs contraindicated (do not switch if long-term stable INR without review)",
       "evidence": "warfarin on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 4.0
    },
    {
     "drug": "amlodipine",
     "written": "amlodipine",
     "dose": "5 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 5.0
    },
    {
     "drug": "levothyroxine",
     "written": "levothyroxine",
     "dose": "50 mcg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 0.05
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-memory-clinic-referral",
  "topic": "Confusion",
  "title": "Memory clinic referral",
  "text": "78yo F, 59 kg, referred for memory loss over 6 months. Bladder tablets started 8 months ago. Meds: oxybutynin 5 mg TID, amitriptyline 25 mg qhs, simvastatin 20 mg daily. Creatinine 0.9 mg/dL. Family wants a dementia tablet. Look at the list first pls.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 78.0,
    "sex": "female",
    "weight": 59.0,
    "conditions": [
     "dementia"
    ]
   },
   "kidney": {
    "egfr": 65.4,
    "stage": "G2",
    "crcl": 48.0,
    "calculated": true
   },
   "meds": [
    {
     "drug": "amitriptyline",
     "written": "amitriptyline",
     "dose": "25 mg qhs",
     "flags": [
      {
       "severity": "high",
       "text": "Strongly anticholinergic antidepressant: sedation, orthostatic hypotension, confusion (doxepin <=6 mg/day excepted)",
       "evidence": "amitriptyline on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": ">=2 strongly anticholinergic drugs: cognitive decline",
       "evidence": "2 drugs: amitriptyline, oxybutynin",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "Dementia/cognitive impairment: drug worsens cognition",
       "evidence": "amitriptyline with dementia",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 25.0
    },
    {
     "drug": "oxybutynin",
     "written": "oxybutynin",
     "dose": "5 mg TID",
     "flags": [
      {
       "severity": "high",
       "text": ">=2 strongly anticholinergic drugs: cognitive decline",
       "evidence": "2 drugs: amitriptyline, oxybutynin",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "Dementia/cognitive impairment: drug worsens cognition",
       "evidence": "oxybutynin with dementia",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 15.0
    },
    {
     "drug": "simvastatin",
     "written": "simvastatin",
     "dose": "20 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 20.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-hard-to-wake-this-morning",
  "topic": "Sedation",
  "title": "Hard to wake this morning",
  "text": "Rapid response\n80yo F, 53 kg. Hard to wake, RR 9, SpO2 86%. Chronic back pain, COPD. Meds: morphine 15 mg ER q12h, diazepam 5 mg TID, pregabalin 150 mg BID. Creatinine 2.2 mg/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 80.0,
    "sex": "female",
    "weight": 53.0,
    "conditions": []
   },
   "kidney": {
    "egfr": 22.1,
    "stage": "G4",
    "crcl": 17.1,
    "calculated": true
   },
   "meds": [
    {
     "drug": "diazepam",
     "written": "diazepam",
     "dose": "5 mg TID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Two or more CNS-active drugs need tapering: taper ONE at a time (finish or pause one taper before starting the next); say which goes first and why",
       "evidence": "3 drugs need tapering",
       "source": "Safety check"
      },
      {
       "severity": "high",
       "text": "Benzodiazepine: cognitive impairment, delirium, falls, fractures",
       "evidence": "diazepam on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "Opioid + benzodiazepine: overdose and respiratory depression",
       "evidence": "morphine + diazepam",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": ">=3 CNS-active drugs: falls and fractures",
       "evidence": "3 drugs: diazepam, morphine, pregabalin",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 15.0
    },
    {
     "drug": "morphine",
     "written": "morphine",
     "dose": "15 mg ER q12h",
     "flags": [
      {
       "severity": "moderate",
       "text": "Two or more CNS-active drugs need tapering: taper ONE at a time (finish or pause one taper before starting the next); say which goes first and why",
       "evidence": "3 drugs need tapering",
       "source": "Safety check"
      },
      {
       "severity": "moderate",
       "text": "Opioid with no laxative: start a bowel regimen (PEG and/or senna); this is standard care, not a prescribing cascade",
       "evidence": "no laxative listed",
       "source": "Safety check"
      },
      {
       "severity": "high",
       "text": "Opioid + benzodiazepine: overdose and respiratory depression",
       "evidence": "morphine + diazepam",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": ">=3 CNS-active drugs: falls and fractures",
       "evidence": "3 drugs: diazepam, morphine, pregabalin",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "Opioid + gabapentinoid: severe sedation and respiratory depression",
       "evidence": "morphine + pregabalin",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 30.0
    },
    {
     "drug": "pregabalin",
     "written": "pregabalin",
     "dose": "150 mg BID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Two or more CNS-active drugs need tapering: taper ONE at a time (finish or pause one taper before starting the next); say which goes first and why",
       "evidence": "3 drugs need tapering",
       "source": "Safety check"
      },
      {
       "severity": "moderate",
       "text": "pregabalin above the renal maximum: reduce to <= 150 mg/day",
       "evidence": "300 mg/day with CrCl 17.1",
       "source": "Safety check"
      },
      {
       "severity": "high",
       "text": ">=3 CNS-active drugs: falls and fractures",
       "evidence": "3 drugs: diazepam, morphine, pregabalin",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "Opioid + gabapentinoid: severe sedation and respiratory depression",
       "evidence": "morphine + pregabalin",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 300.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-high-potassium-on-routine-bloods",
  "topic": "Kidney",
  "title": "High potassium on routine bloods",
  "text": "Lab called\n77yo F, 60 kg, HF and recurrent UTIs. K 6.2 mEq/L, creatinine 1.8 mg/dL. Meds: spironolactone 25 mg daily, losartan 100 mg daily, Bactrim 1 tab BID, Klor-Con 20 mEq daily. Feels fine.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 77.0,
    "sex": "female",
    "weight": 60.0,
    "conditions": []
   },
   "kidney": {
    "egfr": 28.7,
    "stage": "G4",
    "crcl": 24.8,
    "calculated": true
   },
   "meds": [
    {
     "drug": "spironolactone",
     "written": "spironolactone",
     "dose": "25 mg daily",
     "flags": [
      {
       "severity": "high",
       "text": "Spironolactone with CrCl <30: avoid (hyperkalemia)",
       "evidence": "spironolactone with CrCl 24.8",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 25.0
    },
    {
     "drug": "trimethoprim-sulfamethoxazole",
     "written": "Bactrim",
     "dose": "1 tab BID",
     "flags": [
      {
       "severity": "moderate",
       "text": "TMP-SMX with CrCl 15-29: reduce dose",
       "evidence": "trimethoprim-sulfamethoxazole with CrCl 24.8",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": null
    },
    {
     "drug": "losartan",
     "written": "losartan",
     "dose": "100 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 100.0
    },
    {
     "drug": "potassium chloride",
     "written": "Klor-Con",
     "dose": "20 mEq daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": null
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-sugar-chart-all-over-the-place",
  "topic": "Diabetes",
  "title": "Sugar chart all over the place",
  "text": "Unit 4\n85yo M, 67 kg, dementia, T2DM, eats when he feels like it. Sugars 58 to 310. Meds: sliding scale insulin AC and HS, glimepiride 4 mg daily, donepezil 5 mg daily. HbA1c 7.2%, creatinine 1.5 mg/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 85.0,
    "sex": "male",
    "weight": 67.0,
    "conditions": [
     "dementia",
     "diabetes"
    ]
   },
   "kidney": {
    "egfr": 45.3,
    "stage": "G3a",
    "crcl": 34.1,
    "calculated": true
   },
   "meds": [
    {
     "drug": "glimepiride",
     "written": "glimepiride",
     "dose": "4 mg daily",
     "flags": [
      {
       "severity": "moderate",
       "text": "Sulfonylurea: prolonged hypoglycemia risk; avoid as first- or second-line",
       "evidence": "glimepiride on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 4.0
    },
    {
     "drug": "insulin sliding scale",
     "written": "sliding scale insulin",
     "dose": "",
     "flags": [
      {
       "severity": "moderate",
       "text": "Sliding-scale insulin alone: hypoglycemia without benefit",
       "evidence": "insulin sliding scale on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": null
    },
    {
     "drug": "donepezil",
     "written": "donepezil",
     "dose": "5 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 5.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-slow-pulse-and-tired",
  "topic": "Heart",
  "title": "Slow pulse and tired",
  "text": "83yo M, 76 kg, dementia, HTN. Bradycardia, HR 44, one syncope on Sunday. Meds: donepezil 10 mg daily, atenolol 50 mg daily, clonidine 0.1 mg BID, lisinopril 10 mg daily. Creatinine 1.7 mg/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 83.0,
    "sex": "male",
    "weight": 76.0,
    "conditions": [
     "bradycardia",
     "dementia",
     "hypertension",
     "syncope"
    ]
   },
   "kidney": {
    "egfr": 39.5,
    "stage": "G3b",
    "crcl": 35.4,
    "calculated": true
   },
   "meds": [
    {
     "drug": "clonidine",
     "written": "clonidine",
     "dose": "0.1 mg BID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Central alpha-agonist as first-line antihypertensive: CNS effects, bradycardia, orthostasis",
       "evidence": "clonidine on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": true,
     "daily": 0.2
    },
    {
     "drug": "donepezil",
     "written": "donepezil",
     "dose": "10 mg daily",
     "flags": [
      {
       "severity": "moderate",
       "text": "Syncope: orthostatic hypotension or bradycardia risk",
       "evidence": "donepezil with syncope",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 10.0
    },
    {
     "drug": "atenolol",
     "written": "atenolol",
     "dose": "50 mg daily",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 50.0
    },
    {
     "drug": "lisinopril",
     "written": "lisinopril",
     "dose": "10 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-new-tremor-and-shuffling",
  "topic": "Parkinson's",
  "title": "New tremor and shuffling",
  "text": "82yo F, 61 kg, reflux and slow stomach for years. New tremor, shuffling. GP started Parkinson's tablets. Meds: metoclopramide 10 mg QID, Sinemet 25/100 mg TID, pantoprazole 40 mg daily. Creatinine 1.2 mg/dL. Does she really have Parkinson's?",
  "draft": null,
  "facts": {
   "patient": {
    "age": 82.0,
    "sex": "female",
    "weight": 61.0,
    "conditions": [
     "parkinson"
    ]
   },
   "kidney": {
    "egfr": 45.2,
    "stage": "G3a",
    "crcl": 34.8,
    "calculated": true
   },
   "meds": [
    {
     "drug": "metoclopramide",
     "written": "metoclopramide",
     "dose": "10 mg QID",
     "flags": [
      {
       "severity": "high",
       "text": "Parkinson disease: dopamine antagonist worsens parkinsonism",
       "evidence": "metoclopramide with parkinson",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "moderate",
       "text": "Metoclopramide: extrapyramidal effects, tardive dyskinesia",
       "evidence": "metoclopramide on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 40.0
    },
    {
     "drug": "pantoprazole",
     "written": "pantoprazole",
     "dose": "40 mg daily",
     "flags": [
      {
       "severity": "low",
       "text": "PPI >8 weeks: C. difficile, bone loss, fractures (unless high-risk indication) - verify duration and indication",
       "evidence": "pantoprazole on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "low",
     "taper": false,
     "daily": 40.0
    },
    {
     "drug": "carbidopa-levodopa",
     "written": "Sinemet",
     "dose": "25/100 mg TID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 300.0
    }
   ],
   "general": [],
   "cascades": [
    {
     "text": "Dopamine antagonist -> parkinsonism -> antiparkinson agent",
     "drugs": [
      "carbidopa-levodopa",
      "metoclopramide"
     ]
    }
   ],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-leaking-since-the-memory-tablets",
  "topic": "Bladder and bowel",
  "title": "Leaking since the memory tablets",
  "text": "80yo F, 55 kg, Alzheimer's dementia. Wet most nights since spring. Meds: Aricept 10 mg daily (started in March), Detrol 2 mg BID (started in May), lisinopril 10 mg daily. Creatinine 0.9 mg/dL. Family says memory is worse too.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 80.0,
    "sex": "female",
    "weight": 55.0,
    "conditions": [
     "dementia"
    ]
   },
   "kidney": {
    "egfr": 64.6,
    "stage": "G2",
    "crcl": 43.3,
    "calculated": true
   },
   "meds": [
    {
     "drug": "tolterodine",
     "written": "Detrol",
     "dose": "2 mg BID (started in May)",
     "flags": [
      {
       "severity": "high",
       "text": "Dementia/cognitive impairment: drug worsens cognition",
       "evidence": "tolterodine with dementia",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 4.0
    },
    {
     "drug": "donepezil",
     "written": "Aricept",
     "dose": "10 mg daily (started in March)",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    },
    {
     "drug": "lisinopril",
     "written": "lisinopril",
     "dose": "10 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    }
   ],
   "general": [],
   "cascades": [
    {
     "text": "Cholinesterase inhibitor -> incontinence -> bladder antimuscarinic (also opposes the AChEI)",
     "drugs": [
      "donepezil",
      "tolterodine"
     ]
    }
   ],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-groggy-on-the-new-combination",
  "topic": "Interactions",
  "title": "Groggy on the new combination",
  "text": "76yo F, 63 kg, depression, back pain, insomnia. Groggy, 2 falls since Friday. Meds: Cymbalta 60 mg daily, tramadol 50 mg QID, Ambien 5 mg qhs, lisinopril 10 mg daily. Creatinine 1.0 mg/dL. Tramadol is new.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 76.0,
    "sex": "female",
    "weight": 63.0,
    "conditions": [
     "falls",
     "insomnia"
    ]
   },
   "kidney": {
    "egfr": 58.4,
    "stage": "G3a",
    "crcl": 47.6,
    "calculated": true
   },
   "meds": [
    {
     "drug": "duloxetine",
     "written": "Cymbalta",
     "dose": "60 mg daily",
     "flags": [
      {
       "severity": "moderate",
       "text": "Two or more CNS-active drugs need tapering: taper ONE at a time (finish or pause one taper before starting the next); say which goes first and why",
       "evidence": "3 drugs need tapering",
       "source": "Safety check"
      },
      {
       "severity": "high",
       "text": ">=3 CNS-active drugs: falls and fractures",
       "evidence": "3 drugs: duloxetine, tramadol, zolpidem",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "History of falls/fractures: drug increases fall risk",
       "evidence": "duloxetine with falls",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 60.0
    },
    {
     "drug": "tramadol",
     "written": "tramadol",
     "dose": "50 mg QID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Two or more CNS-active drugs need tapering: taper ONE at a time (finish or pause one taper before starting the next); say which goes first and why",
       "evidence": "3 drugs need tapering",
       "source": "Safety check"
      },
      {
       "severity": "moderate",
       "text": "Opioid with no laxative: start a bowel regimen (PEG and/or senna); this is standard care, not a prescribing cascade",
       "evidence": "no laxative listed",
       "source": "Safety check"
      },
      {
       "severity": "high",
       "text": ">=3 CNS-active drugs: falls and fractures",
       "evidence": "3 drugs: duloxetine, tramadol, zolpidem",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "History of falls/fractures: drug increases fall risk",
       "evidence": "tramadol with falls",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 200.0
    },
    {
     "drug": "zolpidem",
     "written": "Ambien",
     "dose": "5 mg qhs",
     "flags": [
      {
       "severity": "moderate",
       "text": "Two or more CNS-active drugs need tapering: taper ONE at a time (finish or pause one taper before starting the next); say which goes first and why",
       "evidence": "3 drugs need tapering",
       "source": "Safety check"
      },
      {
       "severity": "high",
       "text": "Z-drug hypnotic: delirium, falls, fractures; minimal sleep benefit",
       "evidence": "zolpidem on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": ">=3 CNS-active drugs: falls and fractures",
       "evidence": "3 drugs: duloxetine, tramadol, zolpidem",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "History of falls/fractures: drug increases fall risk",
       "evidence": "zolpidem with falls",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 5.0
    },
    {
     "drug": "lisinopril",
     "written": "lisinopril",
     "dose": "10 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-hip-fracture-day-two-after-surgery",
  "topic": "Falls",
  "title": "Hip fracture, day two after surgery",
  "text": "Ortho ward, bed 9\n86yo F, 49 kg. Hip fracture after a fall at home, surgery yesterday. Hx dementia, overactive bladder, anxiety.\nHome meds: donepezil 10 mg daily, Ditropan 5 mg BID, Ativan 0.5 mg TID, calcium carbonate 600 mg BID.\nCreatinine 1.0 mg/dL. Which of these should go back on the chart?",
  "draft": null,
  "facts": {
   "patient": {
    "age": 86.0,
    "sex": "female",
    "weight": 49.0,
    "conditions": [
     "dementia",
     "falls"
    ]
   },
   "kidney": {
    "egfr": 54.9,
    "stage": "G3a",
    "crcl": 31.2,
    "calculated": true
   },
   "meds": [
    {
     "drug": "lorazepam",
     "written": "Ativan",
     "dose": "0.5 mg TID",
     "flags": [
      {
       "severity": "high",
       "text": "Benzodiazepine: cognitive impairment, delirium, falls, fractures",
       "evidence": "lorazepam on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "History of falls/fractures: drug increases fall risk",
       "evidence": "lorazepam with falls",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "Dementia/cognitive impairment: drug worsens cognition",
       "evidence": "lorazepam with dementia",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 1.5
    },
    {
     "drug": "oxybutynin",
     "written": "Ditropan",
     "dose": "5 mg BID",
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
     "drug": "calcium carbonate",
     "written": "calcium carbonate",
     "dose": "600 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 1200.0
    },
    {
     "drug": "donepezil",
     "written": "donepezil",
     "dose": "10 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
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
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-bruises-on-both-arms",
  "topic": "Bleeding",
  "title": "Bruises on both arms",
  "text": "85-year-old woman, 47 kg, on blood thinner for Afib, plus an old stent (8 years ago). Large bruises on both arms. Meds: Eliquis 5 mg BID, aspirin 81 mg daily, clopidogrel 75 mg daily, atorvastatin 40 mg daily. Creatinine 1.0 mg/dL, Hb 11.0 g/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 85.0,
    "sex": "female",
    "weight": 47.0,
    "conditions": [
     "ascvd",
     "atrial_fibrillation"
    ]
   },
   "kidney": {
    "egfr": 55.2,
    "stage": "G3a",
    "crcl": 30.5,
    "calculated": true
   },
   "meds": [
    {
     "drug": "apixaban",
     "written": "Eliquis",
     "dose": "5 mg BID",
     "flags": [
      {
       "severity": "high",
       "text": "Apixaban dose in AF: 2.5 mg BID only if AT LEAST TWO of: age >= 80, weight <= 60 kg, serum creatinine >= 1.5 mg/dL (one criterion alone is not enough); this patient meets 2 (age >= 80, weight <= 60 kg) -> correct dose 2.5 mg BID; CURRENT DOSE 5 mg BID IS WRONG",
       "evidence": "age 85, weight 47 kg, SCr 1",
       "source": "Safety check"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 10.0
    },
    {
     "drug": "aspirin",
     "written": "aspirin",
     "dose": "81 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 81.0
    },
    {
     "drug": "atorvastatin",
     "written": "atorvastatin",
     "dose": "40 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 40.0
    },
    {
     "drug": "clopidogrel",
     "written": "clopidogrel",
     "dose": "75 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 75.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-seeing-people-in-the-garden",
  "topic": "Confusion",
  "title": "Seeing people in the garden",
  "text": "82-year-old man, 69 kg, Parkinson's disease. Hallucinations each evening, strangers in the garden. Itchy skin, so something was added at night. Meds: Sinemet 25/100 mg TID, hydroxyzine 25 mg qhs, amantadine 100 mg daily. Creatinine 1.8 mg/dL. He's not upset by them, his wife is.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 82.0,
    "sex": "male",
    "weight": 69.0,
    "conditions": [
     "parkinson"
    ]
   },
   "kidney": {
    "egfr": 37.1,
    "stage": "G3b",
    "crcl": 30.9,
    "calculated": true
   },
   "meds": [
    {
     "drug": "hydroxyzine",
     "written": "hydroxyzine",
     "dose": "25 mg qhs",
     "flags": [
      {
       "severity": "high",
       "text": "First-generation antihistamine: highly anticholinergic; confusion, constipation, falls",
       "evidence": "hydroxyzine on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 25.0
    },
    {
     "drug": "amantadine",
     "written": "amantadine",
     "dose": "100 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 100.0
    },
    {
     "drug": "carbidopa-levodopa",
     "written": "Sinemet",
     "dose": "25/100 mg TID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 300.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-slurred-speech-by-evening",
  "topic": "Sedation",
  "title": "Slurred speech by evening",
  "text": "78-year-old man, 75 kg, muscle spasm and neuropathy. Speech slurred most evenings. Meds: baclofen 20 mg TID, gabapentin 300 mg TID, metformin 1000 mg BID, atorvastatin 40 mg daily. Creatinine 2.3 mg/dL. Stroke team found nothing.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 78.0,
    "sex": "male",
    "weight": 75.0,
    "conditions": [
     "ascvd",
     "neuropathy"
    ]
   },
   "kidney": {
    "egfr": 28.4,
    "stage": "G4",
    "crcl": 28.1,
    "calculated": true
   },
   "meds": [
    {
     "drug": "baclofen",
     "written": "baclofen",
     "dose": "20 mg TID",
     "flags": [
      {
       "severity": "high",
       "text": "Baclofen with reduced kidney function (CrCl/eGFR <60): encephalopathy risk",
       "evidence": "baclofen with CrCl 28.1",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 60.0
    },
    {
     "drug": "metformin",
     "written": "metformin",
     "dose": "1000 mg BID",
     "flags": [
      {
       "severity": "high",
       "text": "Metformin with eGFR <30: contraindicated (lactic acidosis)",
       "evidence": "metformin with eGFR 28.4",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 2000.0
    },
    {
     "drug": "gabapentin",
     "written": "gabapentin",
     "dose": "300 mg TID",
     "flags": [
      {
       "severity": "moderate",
       "text": "gabapentin above the renal maximum: reduce to <= 700 mg/day",
       "evidence": "900 mg/day with CrCl 28.1",
       "source": "Safety check"
      }
     ],
     "level": "moderate",
     "taper": true,
     "daily": 900.0
    },
    {
     "drug": "atorvastatin",
     "written": "atorvastatin",
     "dose": "40 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 40.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-gout-flare-in-a-bad-kidney",
  "topic": "Kidney",
  "title": "Gout flare in a bad kidney",
  "text": "79yo M, 81 kg, CKD, gout, HTN. Red hot toe. Given two things for it on Monday. Meds: colchicine 0.6 mg BID, indomethacin 50 mg TID, allopurinol 300 mg daily, amlodipine 10 mg daily. Creatinine 2.9 mg/dL. Diarrhea since Tues.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 79.0,
    "sex": "male",
    "weight": 81.0,
    "conditions": [
     "hypertension"
    ]
   },
   "kidney": {
    "egfr": 21.3,
    "stage": "G4",
    "crcl": 23.7,
    "calculated": true
   },
   "meds": [
    {
     "drug": "indomethacin",
     "written": "indomethacin",
     "dose": "50 mg TID",
     "flags": [
      {
       "severity": "high",
       "text": "Indomethacin / ketorolac: highest GI bleeding and renal risk",
       "evidence": "indomethacin on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "NSAID with CrCl <30 (CKD 4+): AKI, further decline",
       "evidence": "indomethacin with CrCl 23.7",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 150.0
    },
    {
     "drug": "colchicine",
     "written": "colchicine",
     "dose": "0.6 mg BID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Colchicine with CrCl <30: reduce dose, monitor for toxicity",
       "evidence": "colchicine with CrCl 23.7",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 1.2
    },
    {
     "drug": "allopurinol",
     "written": "allopurinol",
     "dose": "300 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 300.0
    },
    {
     "drug": "amlodipine",
     "written": "amlodipine",
     "dose": "10 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    }
   ],
   "general": [],
   "cascades": [
    {
     "text": "NSAID -> raised BP -> added antihypertensive (confirm timeline)",
     "drugs": [
      "amlodipine",
      "indomethacin"
     ]
    }
   ],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-breathless-with-swollen-ankles",
  "topic": "Diabetes",
  "title": "Breathless with swollen ankles",
  "text": "76yo F, 83 kg, T2DM and heart failure. Ankles swollen, more breathless since the diabetes tablets changed. Meds: Actos 30 mg daily, metformin 1000 mg BID, carvedilol 12.5 mg BID, lisinopril 10 mg daily. Creatinine 1.0 mg/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 76.0,
    "sex": "female",
    "weight": 83.0,
    "conditions": [
     "diabetes",
     "heart_failure"
    ]
   },
   "kidney": {
    "egfr": 58.4,
    "stage": "G3a",
    "crcl": 62.7,
    "calculated": true
   },
   "meds": [
    {
     "drug": "pioglitazone",
     "written": "Actos",
     "dose": "30 mg daily",
     "flags": [
      {
       "severity": "high",
       "text": "Heart failure: fluid retention / worsening HF (non-DHP CCB: avoid in HFrEF)",
       "evidence": "pioglitazone with heart failure",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 30.0
    },
    {
     "drug": "carvedilol",
     "written": "carvedilol",
     "dose": "12.5 mg BID",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 25.0
    },
    {
     "drug": "lisinopril",
     "written": "lisinopril",
     "dose": "10 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    },
    {
     "drug": "metformin",
     "written": "metformin",
     "dose": "1000 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 2000.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-irregular-pulse-at-a-first-visit",
  "topic": "Heart",
  "title": "Irregular pulse at a first visit",
  "text": "New patient. 80-year-old female, 65 kg. Atrial fibrillation, hypertension, diabetes. Meds: diltiazem 180 mg daily, metformin 500 mg BID, atorvastatin 20 mg daily. Creatinine 1.0 mg/dL, Hb 13.2 g/dL. No bleeding ever. Happy with this list?",
  "draft": null,
  "facts": {
   "patient": {
    "age": 80.0,
    "sex": "female",
    "weight": 65.0,
    "conditions": [
     "atrial_fibrillation",
     "diabetes",
     "hypertension"
    ]
   },
   "kidney": {
    "egfr": 57.0,
    "stage": "G3a",
    "crcl": 46.0,
    "calculated": true
   },
   "meds": [
    {
     "drug": "atorvastatin",
     "written": "atorvastatin",
     "dose": "20 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 20.0
    },
    {
     "drug": "diltiazem",
     "written": "diltiazem",
     "dose": "180 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 180.0
    },
    {
     "drug": "metformin",
     "written": "metformin",
     "dose": "500 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 1000.0
    }
   ],
   "general": [
    {
     "severity": "high",
     "text": "Atrial fibrillation with no anticoagulant: consider a DOAC (dose by age, weight, renal function) unless a documented contraindication; falls alone are not one",
     "evidence": "CHA2DS2-VASc about 5 (approximate, from age/sex/conditions in the note)"
    },
    {
     "severity": "low",
     "text": "Apixaban dose in AF: 2.5 mg BID only if AT LEAST TWO of: age >= 80, weight <= 60 kg, serum creatinine >= 1.5 mg/dL (one criterion alone is not enough); this patient meets 1 (age >= 80) -> correct dose 5 mg BID",
     "evidence": "age 80, weight 65 kg, SCr 1"
    }
   ],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-shouting-at-night",
  "topic": "Parkinson's",
  "title": "Shouting at night",
  "text": "80yo M, 77 kg, Parkinson's disease with dementia. Shouts and hits out at night. Meds: Sinemet 25/250 mg TID, Haldol 1 mg qhs, rivastigmine 3 mg BID. Creatinine 1.3 mg/dL. Since Haldol he can hardly move.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 80.0,
    "sex": "male",
    "weight": 77.0,
    "conditions": [
     "dementia",
     "parkinson"
    ]
   },
   "kidney": {
    "egfr": 55.5,
    "stage": "G3a",
    "crcl": 49.4,
    "calculated": true
   },
   "meds": [
    {
     "drug": "haloperidol",
     "written": "Haldol",
     "dose": "1 mg qhs",
     "flags": [
      {
       "severity": "high",
       "text": "Antipsychotic without psychotic-disorder indication: stroke, cognitive decline, mortality in dementia",
       "evidence": "haloperidol on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "Dementia/cognitive impairment: drug worsens cognition",
       "evidence": "haloperidol with dementia",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "Parkinson disease: dopamine antagonist worsens parkinsonism",
       "evidence": "haloperidol with parkinson",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 1.0
    },
    {
     "drug": "carbidopa-levodopa",
     "written": "Sinemet",
     "dose": "25/250 mg TID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 750.0
    },
    {
     "drug": "rivastigmine",
     "written": "rivastigmine",
     "dose": "3 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 6.0
    }
   ],
   "general": [],
   "cascades": [
    {
     "text": "Dopamine antagonist -> parkinsonism -> antiparkinson agent",
     "drugs": [
      "carbidopa-levodopa",
      "haloperidol"
     ]
    }
   ],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-no-bowel-movement-for-eight-days",
  "topic": "Bladder and bowel",
  "title": "No bowel movement for eight days",
  "text": "Unit 2B\n86yo F, 50 kg. BM 8 days ago, belly swollen, nauseous. Meds: hydrocodone 5 mg q6h, verapamil 180 mg daily, amitriptyline 25 mg qhs, calcium carbonate 600 mg TID. Creatinine 1.0 mg/dL. No laxative charted.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 86.0,
    "sex": "female",
    "weight": 50.0,
    "conditions": []
   },
   "kidney": {
    "egfr": 54.9,
    "stage": "G3a",
    "crcl": 31.9,
    "calculated": true
   },
   "meds": [
    {
     "drug": "amitriptyline",
     "written": "amitriptyline",
     "dose": "25 mg qhs",
     "flags": [
      {
       "severity": "moderate",
       "text": "Two or more CNS-active drugs need tapering: taper ONE at a time (finish or pause one taper before starting the next); say which goes first and why",
       "evidence": "2 drugs need tapering",
       "source": "Safety check"
      },
      {
       "severity": "high",
       "text": "Strongly anticholinergic antidepressant: sedation, orthostatic hypotension, confusion (doxepin <=6 mg/day excepted)",
       "evidence": "amitriptyline on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 25.0
    },
    {
     "drug": "hydrocodone",
     "written": "hydrocodone",
     "dose": "5 mg q6h",
     "flags": [
      {
       "severity": "moderate",
       "text": "Two or more CNS-active drugs need tapering: taper ONE at a time (finish or pause one taper before starting the next); say which goes first and why",
       "evidence": "2 drugs need tapering",
       "source": "Safety check"
      },
      {
       "severity": "moderate",
       "text": "Opioid with no laxative: start a bowel regimen (PEG and/or senna); this is standard care, not a prescribing cascade",
       "evidence": "no laxative listed",
       "source": "Safety check"
      }
     ],
     "level": "moderate",
     "taper": true,
     "daily": 20.0
    },
    {
     "drug": "calcium carbonate",
     "written": "calcium carbonate",
     "dose": "600 mg TID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 1800.0
    },
    {
     "drug": "verapamil",
     "written": "verapamil",
     "dose": "180 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 180.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-fluttering-in-his-chest",
  "topic": "Interactions",
  "title": "Fluttering in his chest",
  "text": "80yo M, 70 kg, COPD, heartburn. Fluttering in his chest, nausea, shaky hands since last week. Meds: theophylline 300 mg BID, Tagamet 400 mg BID, lisinopril 10 mg daily. Creatinine 1.2 mg/dL. HR 116. The heartburn tablet came from his son's cupboard.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 80.0,
    "sex": "male",
    "weight": 70.0,
    "conditions": []
   },
   "kidney": {
    "egfr": 61.1,
    "stage": "G2",
    "crcl": 48.6,
    "calculated": true
   },
   "meds": [
    {
     "drug": "cimetidine",
     "written": "Tagamet",
     "dose": "400 mg BID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Theophylline + ciprofloxacin/cimetidine: theophylline toxicity",
       "evidence": "theophylline + cimetidine",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "low",
       "text": "H2 blocker with CrCl <50: reduce dose (mental status changes)",
       "evidence": "cimetidine with CrCl 48.6",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 800.0
    },
    {
     "drug": "theophylline",
     "written": "theophylline",
     "dose": "300 mg BID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Theophylline + ciprofloxacin/cimetidine: theophylline toxicity",
       "evidence": "theophylline + cimetidine",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 600.0
    },
    {
     "drug": "lisinopril",
     "written": "lisinopril",
     "dose": "10 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-unsteady-since-the-new-pain-tablet",
  "topic": "Falls",
  "title": "Unsteady since the new pain tablet",
  "text": "Hi,\n81-year-old woman, 60 kg, neuropathy, osteoarthritis and depression. Walking has been wobbly for 2 weeks since her pain medicine went up. Meds: gabapentin 600 mg TID, tramadol 50 mg q6h PRN, sertraline 50 mg daily, Tylenol 650 mg TID. Creatinine 1.5 mg/dL. Thoughts?",
  "draft": null,
  "facts": {
   "patient": {
    "age": 81.0,
    "sex": "female",
    "weight": 60.0,
    "conditions": [
     "neuropathy"
    ]
   },
   "kidney": {
    "egfr": 34.8,
    "stage": "G3b",
    "crcl": 27.9,
    "calculated": true
   },
   "meds": [
    {
     "drug": "gabapentin",
     "written": "gabapentin",
     "dose": "600 mg TID",
     "flags": [
      {
       "severity": "moderate",
       "text": "gabapentin above the renal maximum: reduce to <= 700 mg/day",
       "evidence": "1800 mg/day with CrCl 27.9",
       "source": "Safety check"
      },
      {
       "severity": "moderate",
       "text": "Two or more CNS-active drugs need tapering: taper ONE at a time (finish or pause one taper before starting the next); say which goes first and why",
       "evidence": "3 drugs need tapering",
       "source": "Safety check"
      },
      {
       "severity": "high",
       "text": ">=3 CNS-active drugs: falls and fractures",
       "evidence": "3 drugs: gabapentin, sertraline, tramadol",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "Opioid + gabapentinoid: severe sedation and respiratory depression",
       "evidence": "tramadol + gabapentin",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 1800.0
    },
    {
     "drug": "sertraline",
     "written": "sertraline",
     "dose": "50 mg daily",
     "flags": [
      {
       "severity": "moderate",
       "text": "Two or more CNS-active drugs need tapering: taper ONE at a time (finish or pause one taper before starting the next); say which goes first and why",
       "evidence": "3 drugs need tapering",
       "source": "Safety check"
      },
      {
       "severity": "high",
       "text": ">=3 CNS-active drugs: falls and fractures",
       "evidence": "3 drugs: gabapentin, sertraline, tramadol",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 50.0
    },
    {
     "drug": "tramadol",
     "written": "tramadol",
     "dose": "50 mg q6h PRN",
     "flags": [
      {
       "severity": "moderate",
       "text": "Two or more CNS-active drugs need tapering: taper ONE at a time (finish or pause one taper before starting the next); say which goes first and why",
       "evidence": "3 drugs need tapering",
       "source": "Safety check"
      },
      {
       "severity": "moderate",
       "text": "Opioid with no laxative: start a bowel regimen (PEG and/or senna); this is standard care, not a prescribing cascade",
       "evidence": "no laxative listed",
       "source": "Safety check"
      },
      {
       "severity": "high",
       "text": ">=3 CNS-active drugs: falls and fractures",
       "evidence": "3 drugs: gabapentin, sertraline, tramadol",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "Opioid + gabapentinoid: severe sedation and respiratory depression",
       "evidence": "tramadol + gabapentin",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "moderate",
       "text": "Tramadol with CrCl <30: reduce IR dose, avoid ER",
       "evidence": "tramadol with CrCl 27.9",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 200.0
    },
    {
     "drug": "acetaminophen",
     "written": "Tylenol",
     "dose": "650 mg TID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 1950.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-stomach-pain-and-anemia",
  "topic": "Bleeding",
  "title": "Stomach pain and anemia",
  "text": "Clinic letter\n74yo F, 66 kg, rheumatoid arthritis. Upper stomach pain for a month and Hb down from 12.8 to 9.9 g/dL. Meds: prednisone 10 mg daily, Aleve 500 mg BID, calcium carbonate 600 mg BID. Creatinine 0.9 mg/dL. Nothing for her stomach on the list.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 74.0,
    "sex": "female",
    "weight": 66.0,
    "conditions": []
   },
   "kidney": {
    "egfr": 67.1,
    "stage": "G2",
    "crcl": 57.1,
    "calculated": true
   },
   "meds": [
    {
     "drug": "naproxen",
     "written": "Aleve",
     "dose": "500 mg BID",
     "flags": [
      {
       "severity": "moderate",
       "text": "No gastroprotection: start a PPI (and stop the NSAID)",
       "evidence": "NSAID combined with prednisone",
       "source": "Safety check"
      },
      {
       "severity": "moderate",
       "text": "Chronic non-COX-selective NSAID: GI bleeding, AKI, hypertension (avoid unless alternatives fail and gastroprotection used)",
       "evidence": "naproxen on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "moderate",
       "text": "Corticosteroid + NSAID: peptic ulcer / GI bleeding",
       "evidence": "prednisone + naproxen",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 1000.0
    },
    {
     "drug": "prednisone",
     "written": "prednisone",
     "dose": "10 mg daily",
     "flags": [
      {
       "severity": "moderate",
       "text": "No gastroprotection: start a PPI (and stop the NSAID)",
       "evidence": "NSAID combined with prednisone",
       "source": "Safety check"
      },
      {
       "severity": "moderate",
       "text": "Corticosteroid + NSAID: peptic ulcer / GI bleeding",
       "evidence": "prednisone + naproxen",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": true,
     "daily": 10.0
    },
    {
     "drug": "calcium carbonate",
     "written": "calcium carbonate",
     "dose": "600 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 1200.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-agitated-and-pulling-at-lines",
  "topic": "Confusion",
  "title": "Agitated and pulling at lines",
  "text": "ICU step-down. 75yo M, 80 kg, drinks heavily, 2 days post-op. Delirium, pulling at lines. Meds: lorazepam 1 mg q6h, haloperidol 2 mg q6h PRN, famotidine 20 mg BID. Creatinine 2.1 mg/dL. Last drink was 4 days ago.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 75.0,
    "sex": "male",
    "weight": 80.0,
    "conditions": [
     "delirium"
    ]
   },
   "kidney": {
    "egfr": 32.2,
    "stage": "G3b",
    "crcl": 34.4,
    "calculated": true
   },
   "meds": [
    {
     "drug": "haloperidol",
     "written": "haloperidol",
     "dose": "2 mg q6h PRN",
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
       "evidence": "haloperidol on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "Delirium / acute confusion: drug can induce or worsen delirium",
       "evidence": "haloperidol with delirium",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 8.0
    },
    {
     "drug": "lorazepam",
     "written": "lorazepam",
     "dose": "1 mg q6h",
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
       "evidence": "lorazepam on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "Delirium / acute confusion: drug can induce or worsen delirium",
       "evidence": "lorazepam with delirium",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 4.0
    },
    {
     "drug": "famotidine",
     "written": "famotidine",
     "dose": "20 mg BID",
     "flags": [
      {
       "severity": "low",
       "text": "H2 blocker with CrCl <50: reduce dose (mental status changes)",
       "evidence": "famotidine with CrCl 34.4",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "low",
     "taper": false,
     "daily": 40.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-sleeping-tablets-since-1998",
  "topic": "Sedation",
  "title": "Sleeping tablets since 1998",
  "text": "76yo F, 63 kg. Takes the same sleeping tablet she got in 1998 and is afraid to stop. Daytime fog. Meds: Halcion 0.25 mg qhs, estradiol 1 mg daily, metoprolol 25 mg BID. Creatinine 0.9 mg/dL. She wants to know how to come off it safely.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 76.0,
    "sex": "female",
    "weight": 63.0,
    "conditions": []
   },
   "kidney": {
    "egfr": 66.3,
    "stage": "G2",
    "crcl": 52.9,
    "calculated": true
   },
   "meds": [
    {
     "drug": "triazolam",
     "written": "Halcion",
     "dose": "0.25 mg qhs",
     "flags": [
      {
       "severity": "high",
       "text": "Benzodiazepine: cognitive impairment, delirium, falls, fractures",
       "evidence": "triazolam on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 0.25
    },
    {
     "drug": "estradiol",
     "written": "estradiol",
     "dose": "1 mg daily",
     "flags": [
      {
       "severity": "moderate",
       "text": "Megestrol / systemic estrogen / testosterone: thrombosis, cardiovascular risk, minimal benefit",
       "evidence": "estradiol on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 1.0
    },
    {
     "drug": "metoprolol",
     "written": "metoprolol",
     "dose": "25 mg BID",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 50.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-tired-and-off-her-food",
  "topic": "Kidney",
  "title": "Tired and off her food",
  "text": "82-year-old woman, 46 kg, T2DM, CKD. Off food, nauseous, breathing fast. Meds: metformin 1000 mg BID, sitagliptin 100 mg daily, ramipril 5 mg daily. Creatinine 2.6 mg/dL, bicarbonate 14.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 82.0,
    "sex": "female",
    "weight": 46.0,
    "conditions": [
     "diabetes"
    ]
   },
   "kidney": {
    "egfr": 17.9,
    "stage": "G4",
    "crcl": 12.1,
    "calculated": true
   },
   "meds": [
    {
     "drug": "metformin",
     "written": "metformin",
     "dose": "1000 mg BID",
     "flags": [
      {
       "severity": "high",
       "text": "Metformin with eGFR <30: contraindicated (lactic acidosis)",
       "evidence": "metformin with eGFR 17.9",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 2000.0
    },
    {
     "drug": "ramipril",
     "written": "ramipril",
     "dose": "5 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 5.0
    },
    {
     "drug": "sitagliptin",
     "written": "sitagliptin",
     "dose": "100 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 100.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-very-good-numbers-very-tired",
  "topic": "Diabetes",
  "title": "Very good numbers, very tired",
  "text": "87-year-old man, 62 kg. HbA1c 5.6%, \"best in the clinic\". Tired, one car bump last month. Meds: glipizide 5 mg BID, metformin 500 mg BID, sitagliptin 50 mg daily, tamsulosin 0.4 mg daily. Creatinine 1.6 mg/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 87.0,
    "sex": "male",
    "weight": 62.0,
    "conditions": []
   },
   "kidney": {
    "egfr": 41.4,
    "stage": "G3b",
    "crcl": 28.5,
    "calculated": true
   },
   "meds": [
    {
     "drug": "glipizide",
     "written": "glipizide",
     "dose": "5 mg BID",
     "flags": [
      {
       "severity": "high",
       "text": "Over-treated diabetes: stop the sulfonylurea AND reduce insulin (often 10-20%); older-adult A1c target about 7-8%",
       "evidence": "A1c 5.6%",
       "source": "Safety check"
      },
      {
       "severity": "moderate",
       "text": "Sulfonylurea: prolonged hypoglycemia risk; avoid as first- or second-line",
       "evidence": "glipizide on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 10.0
    },
    {
     "drug": "metformin",
     "written": "metformin",
     "dose": "500 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 1000.0
    },
    {
     "drug": "sitagliptin",
     "written": "sitagliptin",
     "dose": "50 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 50.0
    },
    {
     "drug": "tamsulosin",
     "written": "tamsulosin",
     "dose": "0.4 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 0.4
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-heart-failure-getting-worse",
  "topic": "Heart",
  "title": "Heart failure getting worse",
  "text": "75yo M, 88 kg, HFrEF. Up 4 kg in 2 weeks, breathless lying flat. Meds: verapamil 240 mg daily, lasix 40 mg daily, naproxen 500 mg BID, lisinopril 20 mg daily. Creatinine 1.5 mg/dL, K 4.6 mEq/L.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 75.0,
    "sex": "male",
    "weight": 88.0,
    "conditions": [
     "heart_failure"
    ]
   },
   "kidney": {
    "egfr": 48.2,
    "stage": "G3a",
    "crcl": 53.0,
    "calculated": true
   },
   "meds": [
    {
     "drug": "naproxen",
     "written": "naproxen",
     "dose": "500 mg BID",
     "flags": [
      {
       "severity": "high",
       "text": "Heart failure: fluid retention / worsening HF (non-DHP CCB: avoid in HFrEF)",
       "evidence": "naproxen with heart failure",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "moderate",
       "text": "Chronic non-COX-selective NSAID: GI bleeding, AKI, hypertension (avoid unless alternatives fail and gastroprotection used)",
       "evidence": "naproxen on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 1000.0
    },
    {
     "drug": "verapamil",
     "written": "verapamil",
     "dose": "240 mg daily",
     "flags": [
      {
       "severity": "high",
       "text": "Heart failure: fluid retention / worsening HF (non-DHP CCB: avoid in HFrEF)",
       "evidence": "verapamil with heart failure",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 240.0
    },
    {
     "drug": "furosemide",
     "written": "lasix",
     "dose": "40 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 40.0
    },
    {
     "drug": "lisinopril",
     "written": "lisinopril",
     "dose": "20 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 20.0
    }
   ],
   "general": [],
   "cascades": [
    {
     "text": "NSAID -> raised BP -> added antihypertensive (confirm timeline)",
     "drugs": [
      "lisinopril",
      "naproxen"
     ]
    }
   ],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-drooling-and-stiff-on-a-mood-drug",
  "topic": "Parkinson's",
  "title": "Drooling and stiff on a mood drug",
  "text": "75-year-old female, 66 kg. Schizophrenia for 45 years, stable. Drooling, stiff, blurred vision. Meds: risperidone 3 mg BID, benztropine 1 mg BID, docusate 100 mg BID, metformin 500 mg BID. Creatinine 0.9 mg/dL. Psychiatry is asking for ideas.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 75.0,
    "sex": "female",
    "weight": 66.0,
    "conditions": [
     "schizophrenia"
    ]
   },
   "kidney": {
    "egfr": 66.7,
    "stage": "G2",
    "crcl": 56.3,
    "calculated": true
   },
   "meds": [
    {
     "drug": "benztropine",
     "written": "benztropine",
     "dose": "1 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 2.0
    },
    {
     "drug": "docusate",
     "written": "docusate",
     "dose": "100 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 200.0
    },
    {
     "drug": "metformin",
     "written": "metformin",
     "dose": "500 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 1000.0
    },
    {
     "drug": "risperidone",
     "written": "risperidone",
     "dose": "3 mg BID",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 6.0
    }
   ],
   "general": [],
   "cascades": [
    {
     "text": "Dopamine antagonist -> parkinsonism -> antiparkinson agent",
     "drugs": [
      "benztropine",
      "risperidone"
     ]
    }
   ],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-diarrhea-on-long-term-reflux-tablets",
  "topic": "Bladder and bowel",
  "title": "Diarrhea on long-term reflux tablets",
  "text": "77yo F, 64 kg. Watery diarrhea x10 days after antibiotics in Nov. GERD, no ulcer history. Meds: Nexium 40 mg daily (9 yrs), loperamide 2 mg QID PRN, levothyroxine 100 mcg daily, cholecalciferol 1000 IU daily. Creatinine 1.3 mg/dL, Mg 1.1.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 77.0,
    "sex": "female",
    "weight": 64.0,
    "conditions": []
   },
   "kidney": {
    "egfr": 42.4,
    "stage": "G3b",
    "crcl": 36.6,
    "calculated": true
   },
   "meds": [
    {
     "drug": "esomeprazole",
     "written": "Nexium",
     "dose": "40 mg daily (9 yrs)",
     "flags": [
      {
       "severity": "low",
       "text": "PPI >8 weeks: C. difficile, bone loss, fractures (unless high-risk indication) - verify duration and indication",
       "evidence": "esomeprazole on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "low",
     "taper": false,
     "daily": 40.0
    },
    {
     "drug": "levothyroxine",
     "written": "levothyroxine",
     "dose": "100 mcg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 0.1
    },
    {
     "drug": "loperamide",
     "written": "loperamide",
     "dose": "2 mg QID PRN",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 8.0
    },
    {
     "drug": "vitamin d",
     "written": "cholecalciferol",
     "dose": "1000 IU daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": null
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-double-vision-on-a-seizure-drug",
  "topic": "Interactions",
  "title": "Double vision on a seizure drug",
  "text": "79yo M, 68 kg, epilepsy, UTI. Unsteady, double vision since Thursday. Meds: Dilantin 300 mg qhs, Bactrim 1 tab BID, atorvastatin 20 mg daily. Phenytoin 28 mcg/mL, albumin 3.9, creatinine 1.1 mg/dL. Antibiotic day 5.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 79.0,
    "sex": "male",
    "weight": 68.0,
    "conditions": []
   },
   "kidney": {
    "egfr": 68.3,
    "stage": "G2",
    "crcl": 52.4,
    "calculated": true
   },
   "meds": [
    {
     "drug": "phenytoin",
     "written": "Dilantin",
     "dose": "300 mg qhs",
     "flags": [
      {
       "severity": "high",
       "text": "Phenytoin + TMP-SMX: phenytoin toxicity",
       "evidence": "phenytoin + trimethoprim-sulfamethoxazole",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 300.0
    },
    {
     "drug": "trimethoprim-sulfamethoxazole",
     "written": "Bactrim",
     "dose": "1 tab BID",
     "flags": [
      {
       "severity": "high",
       "text": "Phenytoin + TMP-SMX: phenytoin toxicity",
       "evidence": "phenytoin + trimethoprim-sulfamethoxazole",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": null
    },
    {
     "drug": "atorvastatin",
     "written": "atorvastatin",
     "dose": "20 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 20.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-found-on-the-floor-at-breakfast",
  "topic": "Falls",
  "title": "Found on the floor at breakfast",
  "text": "Night to day handover. 88yo M, 63 kg, found on floor 0730, no injury. Dementia with agitation, HTN. Meds (per MAR): risperidone 1 mg BID, trazodone 50 mg qhs, lisinopril 20 mg daily, metoprolol 50 mg BID. HR 52. Creatinine 1.3 mg/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 88.0,
    "sex": "male",
    "weight": 63.0,
    "conditions": [
     "dementia",
     "hypertension"
    ]
   },
   "kidney": {
    "egfr": 52.8,
    "stage": "G3a",
    "crcl": 35.0,
    "calculated": true
   },
   "meds": [
    {
     "drug": "risperidone",
     "written": "risperidone",
     "dose": "1 mg BID",
     "flags": [
      {
       "severity": "high",
       "text": "Antipsychotic without psychotic-disorder indication: stroke, cognitive decline, mortality in dementia",
       "evidence": "risperidone on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "Dementia/cognitive impairment: drug worsens cognition",
       "evidence": "risperidone with dementia",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 2.0
    },
    {
     "drug": "lisinopril",
     "written": "lisinopril",
     "dose": "20 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 20.0
    },
    {
     "drug": "metoprolol",
     "written": "metoprolol",
     "dose": "50 mg BID",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 100.0
    },
    {
     "drug": "trazodone",
     "written": "trazodone",
     "dose": "50 mg qhs",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 50.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-blood-in-the-urine",
  "topic": "Bleeding",
  "title": "Blood in the urine",
  "text": "79yo M, 70 kg, Afib, CKD. Pink urine since yesterday. Meds: Pradaxa 150 mg BID, amiodarone 200 mg daily, tamsulosin 0.4 mg daily, losartan 50 mg daily. Creatinine 2.4 mg/dL, Hb 11.6 g/dL. What needs to happen today?",
  "draft": null,
  "facts": {
   "patient": {
    "age": 79.0,
    "sex": "male",
    "weight": 70.0,
    "conditions": [
     "atrial_fibrillation"
    ]
   },
   "kidney": {
    "egfr": 26.8,
    "stage": "G4",
    "crcl": 24.7,
    "calculated": true
   },
   "meds": [
    {
     "drug": "dabigatran",
     "written": "Pradaxa",
     "dose": "150 mg BID",
     "flags": [
      {
       "severity": "high",
       "text": "Dabigatran with CrCl <30: avoid (bleeding)",
       "evidence": "dabigatran with CrCl 24.7",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 300.0
    },
    {
     "drug": "amiodarone",
     "written": "amiodarone",
     "dose": "200 mg daily",
     "flags": [
      {
       "severity": "moderate",
       "text": "Amiodarone as first-line for AF (unless HF or substantial LVH): greater toxicity",
       "evidence": "amiodarone on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 200.0
    },
    {
     "drug": "losartan",
     "written": "losartan",
     "dose": "50 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 50.0
    },
    {
     "drug": "tamsulosin",
     "written": "tamsulosin",
     "dose": "0.4 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 0.4
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-quiet-and-sleepy-all-day",
  "topic": "Confusion",
  "title": "Quiet and sleepy all day",
  "text": "90yo F, 45 kg, nursing home. Was chatty, now quiet and sleepy, eating little. Meds: mirtazapine 15 mg qhs, quetiapine 50 mg BID, donepezil 10 mg daily, senna 8.6 mg qhs. Creatinine 1.1 mg/dL. No psychosis in the notes that I can find.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 90.0,
    "sex": "female",
    "weight": 45.0,
    "conditions": []
   },
   "kidney": {
    "egfr": 47.7,
    "stage": "G3a",
    "crcl": 24.1,
    "calculated": true
   },
   "meds": [
    {
     "drug": "quetiapine",
     "written": "quetiapine",
     "dose": "50 mg BID",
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
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 100.0
    },
    {
     "drug": "mirtazapine",
     "written": "mirtazapine",
     "dose": "15 mg qhs",
     "flags": [
      {
       "severity": "moderate",
       "text": "Two or more CNS-active drugs need tapering: taper ONE at a time (finish or pause one taper before starting the next); say which goes first and why",
       "evidence": "2 drugs need tapering",
       "source": "Safety check"
      }
     ],
     "level": "moderate",
     "taper": true,
     "daily": 15.0
    },
    {
     "drug": "donepezil",
     "written": "donepezil",
     "dose": "10 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    },
    {
     "drug": "senna",
     "written": "senna",
     "dose": "8.6 mg qhs",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 8.6
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-too-drowsy-for-physio",
  "topic": "Sedation",
  "title": "Too drowsy for physio",
  "text": "Rehab ward. 84yo F, 58 kg, 2 weeks after knee replacement. Too drowsy to join physio. Meds: oxycodone 10 mg q6h, cyclobenzaprine 5 mg TID, hydroxyzine 25 mg qhs, polyethylene glycol 17 g daily. Creatinine 1.1 mg/dL. Pain 2/10.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 84.0,
    "sex": "female",
    "weight": 58.0,
    "conditions": []
   },
   "kidney": {
    "egfr": 49.5,
    "stage": "G3a",
    "crcl": 34.9,
    "calculated": true
   },
   "meds": [
    {
     "drug": "cyclobenzaprine",
     "written": "cyclobenzaprine",
     "dose": "5 mg TID",
     "flags": [
      {
       "severity": "high",
       "text": ">=2 strongly anticholinergic drugs: cognitive decline",
       "evidence": "2 drugs: cyclobenzaprine, hydroxyzine",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "moderate",
       "text": "Skeletal muscle relaxant: anticholinergic effects, sedation, fracture risk; poorly tolerated",
       "evidence": "cyclobenzaprine on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 15.0
    },
    {
     "drug": "hydroxyzine",
     "written": "hydroxyzine",
     "dose": "25 mg qhs",
     "flags": [
      {
       "severity": "high",
       "text": "First-generation antihistamine: highly anticholinergic; confusion, constipation, falls",
       "evidence": "hydroxyzine on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": ">=2 strongly anticholinergic drugs: cognitive decline",
       "evidence": "2 drugs: cyclobenzaprine, hydroxyzine",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 25.0
    },
    {
     "drug": "oxycodone",
     "written": "oxycodone",
     "dose": "10 mg q6h",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 40.0
    },
    {
     "drug": "polyethylene glycol",
     "written": "polyethylene glycol",
     "dose": "17 g daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": null
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-same-doses-for-ten-years",
  "topic": "Kidney",
  "title": "Same doses for ten years",
  "text": "Yearly review. 88yo F, 44 kg. Nothing has changed on her chart since 2016. Meds: Pepcid 40 mg BID, gabapentin 600 mg TID, atenolol 100 mg daily, allopurinol 300 mg daily. Creatinine 1.6 mg/dL. HR 50.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 88.0,
    "sex": "female",
    "weight": 44.0,
    "conditions": []
   },
   "kidney": {
    "egfr": 30.8,
    "stage": "G3b",
    "crcl": 16.9,
    "calculated": true
   },
   "meds": [
    {
     "drug": "gabapentin",
     "written": "gabapentin",
     "dose": "600 mg TID",
     "flags": [
      {
       "severity": "moderate",
       "text": "gabapentin above the renal maximum: reduce to <= 700 mg/day",
       "evidence": "1800 mg/day with CrCl 16.9",
       "source": "Safety check"
      }
     ],
     "level": "moderate",
     "taper": true,
     "daily": 1800.0
    },
    {
     "drug": "famotidine",
     "written": "Pepcid",
     "dose": "40 mg BID",
     "flags": [
      {
       "severity": "low",
       "text": "H2 blocker with CrCl <50: reduce dose (mental status changes)",
       "evidence": "famotidine with CrCl 16.9",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "low",
     "taper": false,
     "daily": 80.0
    },
    {
     "drug": "allopurinol",
     "written": "allopurinol",
     "dose": "300 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 300.0
    },
    {
     "drug": "atenolol",
     "written": "atenolol",
     "dose": "100 mg daily",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 100.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-shaky-before-lunch",
  "topic": "Diabetes",
  "title": "Shaky before lunch",
  "text": "74yo F, 71 kg, T2DM. Hypoglycemia before lunch 3 times this month, lowest 52 mg/dL. Meds: Amaryl 4 mg daily, metformin 1000 mg BID, atorvastatin 40 mg daily, losartan 50 mg daily. HbA1c 6.3%, creatinine 1.0 mg/dL. She has started skipping meals.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 74.0,
    "sex": "female",
    "weight": 71.0,
    "conditions": [
     "diabetes",
     "hypoglycemia"
    ]
   },
   "kidney": {
    "egfr": 59.1,
    "stage": "G3a",
    "crcl": 55.3,
    "calculated": true
   },
   "meds": [
    {
     "drug": "glimepiride",
     "written": "Amaryl",
     "dose": "4 mg daily",
     "flags": [
      {
       "severity": "high",
       "text": "Over-treated diabetes: stop the sulfonylurea AND reduce insulin (often 10-20%); older-adult A1c target about 7-8%",
       "evidence": "A1c 6.3%, hypoglycemia reported",
       "source": "Safety check"
      },
      {
       "severity": "moderate",
       "text": "Sulfonylurea: prolonged hypoglycemia risk; avoid as first- or second-line",
       "evidence": "glimepiride on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 4.0
    },
    {
     "drug": "atorvastatin",
     "written": "atorvastatin",
     "dose": "40 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 40.0
    },
    {
     "drug": "losartan",
     "written": "losartan",
     "dose": "50 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 50.0
    },
    {
     "drug": "metformin",
     "written": "metformin",
     "dose": "1000 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 2000.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-blood-pressure-still-high",
  "topic": "Heart",
  "title": "Blood pressure still high",
  "text": "72yo F, 79 kg. BP 168/92 on three tablets. Knee pain, \"sinus trouble\". Meds: amlodipine 10 mg daily, ramipril 10 mg daily, clonidine 0.2 mg BID, celecoxib 200 mg BID. Creatinine 1.1 mg/dL. She sometimes misses doses and gets pounding headaches.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 72.0,
    "sex": "female",
    "weight": 79.0,
    "conditions": []
   },
   "kidney": {
    "egfr": 53.4,
    "stage": "G3a",
    "crcl": 57.7,
    "calculated": true
   },
   "meds": [
    {
     "drug": "clonidine",
     "written": "clonidine",
     "dose": "0.2 mg BID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Central alpha-agonist as first-line antihypertensive: CNS effects, bradycardia, orthostasis",
       "evidence": "clonidine on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": true,
     "daily": 0.4
    },
    {
     "drug": "amlodipine",
     "written": "amlodipine",
     "dose": "10 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    },
    {
     "drug": "celecoxib",
     "written": "celecoxib",
     "dose": "200 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 400.0
    },
    {
     "drug": "ramipril",
     "written": "ramipril",
     "dose": "10 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    }
   ],
   "general": [],
   "cascades": [
    {
     "text": "NSAID -> raised BP -> added antihypertensive (confirm timeline)",
     "drugs": [
      "amlodipine",
      "celecoxib"
     ]
    },
    {
     "text": "NSAID -> raised BP -> added antihypertensive (confirm timeline)",
     "drugs": [
      "celecoxib",
      "ramipril"
     ]
    }
   ],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-light-headed-and-freezing",
  "topic": "Parkinson's",
  "title": "Light-headed and freezing",
  "text": "77yo M, 80 kg, Parkinson's disease, HTN, BPH. Orthostatic hypotension, BP drops 40 points, and one syncope. Meds: Sinemet 25/100 mg five times daily, doxazosin 4 mg qhs, amlodipine 10 mg daily, HCTZ 12.5 mg daily. Creatinine 1.2 mg/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 77.0,
    "sex": "male",
    "weight": 80.0,
    "conditions": [
     "bph",
     "hypertension",
     "parkinson",
     "syncope"
    ]
   },
   "kidney": {
    "egfr": 62.3,
    "stage": "G2",
    "crcl": 58.3,
    "calculated": true
   },
   "meds": [
    {
     "drug": "doxazosin",
     "written": "doxazosin",
     "dose": "4 mg qhs",
     "flags": [
      {
       "severity": "moderate",
       "text": "Syncope: orthostatic hypotension or bradycardia risk",
       "evidence": "doxazosin with syncope",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 4.0
    },
    {
     "drug": "amlodipine",
     "written": "amlodipine",
     "dose": "10 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    },
    {
     "drug": "carbidopa-levodopa",
     "written": "Sinemet",
     "dose": "25/100 mg five times daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 100.0
    },
    {
     "drug": "hydrochlorothiazide",
     "written": "HCTZ",
     "dose": "12.5 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 12.5
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-up-six-times-a-night",
  "topic": "Bladder and bowel",
  "title": "Up six times a night",
  "text": "75yo F, 72 kg. Up 6 times a night to pass urine. Na 128 mEq/L. Meds: desmopressin 0.2 mg qhs, HCTZ 25 mg daily, sertraline 50 mg daily, amlodipine 5 mg daily. Creatinine 0.9 mg/dL. Headache x3 days.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 75.0,
    "sex": "female",
    "weight": 72.0,
    "conditions": []
   },
   "kidney": {
    "egfr": 66.7,
    "stage": "G2",
    "crcl": 61.4,
    "calculated": true
   },
   "meds": [
    {
     "drug": "desmopressin",
     "written": "desmopressin",
     "dose": "0.2 mg qhs",
     "flags": [
      {
       "severity": "moderate",
       "text": "Desmopressin for nocturia: hyponatremia",
       "evidence": "desmopressin on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 0.2
    },
    {
     "drug": "hydrochlorothiazide",
     "written": "HCTZ",
     "dose": "25 mg daily",
     "flags": [
      {
       "severity": "moderate",
       "text": "Hyponatremia present: drug can cause SIADH/hyponatremia",
       "evidence": "hydrochlorothiazide with sodium 128",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 25.0
    },
    {
     "drug": "sertraline",
     "written": "sertraline",
     "dose": "50 mg daily",
     "flags": [
      {
       "severity": "moderate",
       "text": "Hyponatremia present: drug can cause SIADH/hyponatremia",
       "evidence": "sertraline with sodium 128",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": true,
     "daily": 50.0
    },
    {
     "drug": "amlodipine",
     "written": "amlodipine",
     "dose": "5 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 5.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-weak-and-nauseous-on-a-new-antibiotic",
  "topic": "Interactions",
  "title": "Weak and nauseous on a new antibiotic",
  "text": "80yo M, 72 kg, Afib, HTN, chest infection. Nausea, HR 48. Meds: digoxin 0.125 mg daily, clarithromycin 500 mg BID, apixaban 5 mg BID, amlodipine 5 mg daily. Creatinine 1.3 mg/dL, K 3.9 mEq/L. Antibiotic day 4.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 80.0,
    "sex": "male",
    "weight": 72.0,
    "conditions": [
     "atrial_fibrillation",
     "hypertension"
    ]
   },
   "kidney": {
    "egfr": 55.5,
    "stage": "G3a",
    "crcl": 46.2,
    "calculated": true
   },
   "meds": [
    {
     "drug": "digoxin",
     "written": "digoxin",
     "dose": "0.125 mg daily",
     "flags": [
      {
       "severity": "high",
       "text": "Digoxin with bradycardia: check digoxin level, potassium and ECG; hold if HR < 50-55; reassess need",
       "evidence": "bradycardia reported",
       "source": "Safety check"
      },
      {
       "severity": "low",
       "text": "Digoxin 0.125 mg/day: at or below the Beers ceiling of 0.125 mg/day (not above it)",
       "evidence": "0.125 mg/day",
       "source": "Safety check"
      },
      {
       "severity": "moderate",
       "text": "Digoxin as first-line for AF/HF; avoid doses >0.125 mg/day",
       "evidence": "digoxin on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 0.125
    },
    {
     "drug": "apixaban",
     "written": "apixaban",
     "dose": "5 mg BID",
     "flags": [
      {
       "severity": "low",
       "text": "Apixaban dose in AF: 2.5 mg BID only if AT LEAST TWO of: age >= 80, weight <= 60 kg, serum creatinine >= 1.5 mg/dL (one criterion alone is not enough); this patient meets 1 (age >= 80) -> correct dose 5 mg BID",
       "evidence": "age 80, weight 72 kg, SCr 1.3",
       "source": "Safety check"
      }
     ],
     "level": "low",
     "taper": false,
     "daily": 10.0
    },
    {
     "drug": "amlodipine",
     "written": "amlodipine",
     "dose": "5 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 5.0
    },
    {
     "drug": "clarithromycin",
     "written": "clarithromycin",
     "dose": "500 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 1000.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-stumbling-on-the-stairs",
  "topic": "Falls",
  "title": "Stumbling on the stairs",
  "text": "76-year-old female, 68 kg, lives alone. Chronic back pain, anxiety. Two stumbles on the stairs last week. Takes Flexeril 10 mg TID, Klonopin 0.5 mg BID, naproxen 500 mg BID, omeprazole 20 mg daily. Creatinine 1.1 mg/dL, Hb 12.1 g/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 76.0,
    "sex": "female",
    "weight": 68.0,
    "conditions": []
   },
   "kidney": {
    "egfr": 52.1,
    "stage": "G3a",
    "crcl": 46.7,
    "calculated": true
   },
   "meds": [
    {
     "drug": "clonazepam",
     "written": "Klonopin",
     "dose": "0.5 mg BID",
     "flags": [
      {
       "severity": "high",
       "text": "Benzodiazepine: cognitive impairment, delirium, falls, fractures",
       "evidence": "clonazepam on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 1.0
    },
    {
     "drug": "cyclobenzaprine",
     "written": "Flexeril",
     "dose": "10 mg TID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Skeletal muscle relaxant: anticholinergic effects, sedation, fracture risk; poorly tolerated",
       "evidence": "cyclobenzaprine on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 30.0
    },
    {
     "drug": "naproxen",
     "written": "naproxen",
     "dose": "500 mg BID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Chronic non-COX-selective NSAID: GI bleeding, AKI, hypertension (avoid unless alternatives fail and gastroprotection used)",
       "evidence": "naproxen on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 1000.0
    },
    {
     "drug": "omeprazole",
     "written": "omeprazole",
     "dose": "20 mg daily",
     "flags": [
      {
       "severity": "low",
       "text": "PPI >8 weeks: C. difficile, bone loss, fractures (unless high-risk indication) - verify duration and indication",
       "evidence": "omeprazole on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "low",
     "taper": false,
     "daily": 20.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-aspirin-for-thirty-years",
  "topic": "Bleeding",
  "title": "Aspirin for thirty years",
  "text": "Annual check. 84-year-old female, 61 kg, HTN and hyperlipidemia, no heart attack, stroke or stent ever. Bruises easily. Meds: aspirin 81 mg daily, lisinopril 10 mg daily, rosuvastatin 10 mg daily. Creatinine 0.8 mg/dL. She asks if she still needs all of these.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 84.0,
    "sex": "female",
    "weight": 61.0,
    "conditions": [
     "hypertension"
    ]
   },
   "kidney": {
    "egfr": 72.6,
    "stage": "G2",
    "crcl": 50.4,
    "calculated": true
   },
   "meds": [
    {
     "drug": "aspirin",
     "written": "aspirin",
     "dose": "81 mg daily",
     "flags": [
      {
       "severity": "moderate",
       "text": "Aspirin for primary prevention: bleeding risk outweighs benefit",
       "evidence": "aspirin on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 81.0
    },
    {
     "drug": "lisinopril",
     "written": "lisinopril",
     "dose": "10 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    },
    {
     "drug": "rosuvastatin",
     "written": "rosuvastatin",
     "dose": "10 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-low-sodium-and-muddled",
  "topic": "Confusion",
  "title": "Low sodium and muddled",
  "text": "79yo F, 55 kg, depression, HTN. Muddled and nauseous x4 days. Na 121 mEq/L, creatinine 0.8 mg/dL. Meds: citalopram 20 mg daily, HCTZ 25 mg daily, losartan 50 mg daily. Citalopram was started 3 wks ago.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 79.0,
    "sex": "female",
    "weight": 55.0,
    "conditions": [
     "hypertension"
    ]
   },
   "kidney": {
    "egfr": 74.9,
    "stage": "G2",
    "crcl": 49.5,
    "calculated": true
   },
   "meds": [
    {
     "drug": "citalopram",
     "written": "citalopram",
     "dose": "20 mg daily",
     "flags": [
      {
       "severity": "moderate",
       "text": "Hyponatremia present: drug can cause SIADH/hyponatremia",
       "evidence": "citalopram with sodium 121",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": true,
     "daily": 20.0
    },
    {
     "drug": "hydrochlorothiazide",
     "written": "HCTZ",
     "dose": "25 mg daily",
     "flags": [
      {
       "severity": "moderate",
       "text": "Hyponatremia present: drug can cause SIADH/hyponatremia",
       "evidence": "hydrochlorothiazide with sodium 121",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 25.0
    },
    {
     "drug": "losartan",
     "written": "losartan",
     "dose": "50 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 50.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-yawning-through-the-day",
  "topic": "Sedation",
  "title": "Yawning through the day",
  "text": "72yo M, 90 kg, epilepsy, depression. Constant yawning and heavy legs. Meds: phenobarbital 60 mg BID, mirtazapine 30 mg qhs, lamotrigine 100 mg BID, lisinopril 10 mg daily. Creatinine 1.0 mg/dL. No seizure in 11 yrs.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 72.0,
    "sex": "male",
    "weight": 90.0,
    "conditions": []
   },
   "kidney": {
    "egfr": 80.0,
    "stage": "G2",
    "crcl": 85.0,
    "calculated": true
   },
   "meds": [
    {
     "drug": "phenobarbital",
     "written": "phenobarbital",
     "dose": "60 mg BID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Two or more CNS-active drugs need tapering: taper ONE at a time (finish or pause one taper before starting the next); say which goes first and why",
       "evidence": "3 drugs need tapering",
       "source": "Safety check"
      },
      {
       "severity": "high",
       "text": "Barbiturate: high dependence, overdose risk at low doses",
       "evidence": "phenobarbital on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 120.0
    },
    {
     "drug": "lamotrigine",
     "written": "lamotrigine",
     "dose": "100 mg BID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Two or more CNS-active drugs need tapering: taper ONE at a time (finish or pause one taper before starting the next); say which goes first and why",
       "evidence": "3 drugs need tapering",
       "source": "Safety check"
      }
     ],
     "level": "moderate",
     "taper": true,
     "daily": 200.0
    },
    {
     "drug": "mirtazapine",
     "written": "mirtazapine",
     "dose": "30 mg qhs",
     "flags": [
      {
       "severity": "moderate",
       "text": "Two or more CNS-active drugs need tapering: taper ONE at a time (finish or pause one taper before starting the next); say which goes first and why",
       "evidence": "3 drugs need tapering",
       "source": "Safety check"
      }
     ],
     "level": "moderate",
     "taper": true,
     "daily": 30.0
    },
    {
     "drug": "lisinopril",
     "written": "lisinopril",
     "dose": "10 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-muscle-jerks-on-the-ward",
  "topic": "Kidney",
  "title": "Muscle jerks on the ward",
  "text": "80yo F, 55 kg, CKD, shingles pain. Muscle jerks and confusion since her pain dose went up. Meds: gabapentin 600 mg TID, ciprofloxacin 500 mg BID, losartan 50 mg daily. Creatinine 2.2 mg/dL. Urine culture still pending.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 80.0,
    "sex": "female",
    "weight": 55.0,
    "conditions": [
     "delirium"
    ]
   },
   "kidney": {
    "egfr": 22.1,
    "stage": "G4",
    "crcl": 17.7,
    "calculated": true
   },
   "meds": [
    {
     "drug": "ciprofloxacin",
     "written": "ciprofloxacin",
     "dose": "500 mg BID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Ciprofloxacin with CrCl <30: reduce dose (CNS effects, tendon rupture)",
       "evidence": "ciprofloxacin with CrCl 17.7",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 1000.0
    },
    {
     "drug": "gabapentin",
     "written": "gabapentin",
     "dose": "600 mg TID",
     "flags": [
      {
       "severity": "moderate",
       "text": "gabapentin above the renal maximum: reduce to <= 700 mg/day",
       "evidence": "1800 mg/day with CrCl 17.7",
       "source": "Safety check"
      }
     ],
     "level": "moderate",
     "taper": true,
     "daily": 1800.0
    },
    {
     "drug": "losartan",
     "written": "losartan",
     "dose": "50 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 50.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-burning-feet-at-night",
  "topic": "Diabetes",
  "title": "Burning feet at night",
  "text": "78yo M, 86 kg, T2DM, BPH. Burning feet, given something for it at night. Now can't start his stream and mouth is dry. Meds: Elavil 50 mg qhs, metformin 1000 mg BID, terazosin 5 mg qhs, aspirin 81 mg daily. Creatinine 1.2 mg/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 78.0,
    "sex": "male",
    "weight": 86.0,
    "conditions": [
     "bph",
     "diabetes"
    ]
   },
   "kidney": {
    "egfr": 61.9,
    "stage": "G2",
    "crcl": 61.7,
    "calculated": true
   },
   "meds": [
    {
     "drug": "amitriptyline",
     "written": "Elavil",
     "dose": "50 mg qhs",
     "flags": [
      {
       "severity": "high",
       "text": "Strongly anticholinergic antidepressant: sedation, orthostatic hypotension, confusion (doxepin <=6 mg/day excepted)",
       "evidence": "amitriptyline on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "moderate",
       "text": "LUTS/BPH: strongly anticholinergic drug may cause urinary retention",
       "evidence": "amitriptyline with bph",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 50.0
    },
    {
     "drug": "aspirin",
     "written": "aspirin",
     "dose": "81 mg daily",
     "flags": [
      {
       "severity": "moderate",
       "text": "Aspirin for primary prevention: bleeding risk outweighs benefit",
       "evidence": "aspirin on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 81.0
    },
    {
     "drug": "metformin",
     "written": "metformin",
     "dose": "1000 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 2000.0
    },
    {
     "drug": "terazosin",
     "written": "terazosin",
     "dose": "5 mg qhs",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 5.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-breathless-on-a-rhythm-tablet",
  "topic": "Heart",
  "title": "Breathless on a rhythm tablet",
  "text": "78yo F, 57 kg, permanent atrial fibrillation, heart failure. More breathless since a new rhythm tablet. Meds: Multaq 400 mg BID, apixaban 5 mg BID, furosemide 40 mg daily, lisinopril 10 mg daily. Creatinine 1.0 mg/dL. HR 88.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 78.0,
    "sex": "female",
    "weight": 57.0,
    "conditions": [
     "atrial_fibrillation",
     "heart_failure"
    ]
   },
   "kidney": {
    "egfr": 57.7,
    "stage": "G3a",
    "crcl": 41.7,
    "calculated": true
   },
   "meds": [
    {
     "drug": "dronedarone",
     "written": "Multaq",
     "dose": "400 mg BID",
     "flags": [
      {
       "severity": "high",
       "text": "Heart failure: fluid retention / worsening HF (non-DHP CCB: avoid in HFrEF)",
       "evidence": "dronedarone with heart failure",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 800.0
    },
    {
     "drug": "apixaban",
     "written": "apixaban",
     "dose": "5 mg BID",
     "flags": [
      {
       "severity": "low",
       "text": "Apixaban dose in AF: 2.5 mg BID only if AT LEAST TWO of: age >= 80, weight <= 60 kg, serum creatinine >= 1.5 mg/dL (one criterion alone is not enough); this patient meets 1 (weight <= 60 kg) -> correct dose 5 mg BID",
       "evidence": "age 78, weight 57 kg, SCr 1",
       "source": "Safety check"
      }
     ],
     "level": "low",
     "taper": false,
     "daily": 10.0
    },
    {
     "drug": "furosemide",
     "written": "furosemide",
     "dose": "40 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 40.0
    },
    {
     "drug": "lisinopril",
     "written": "lisinopril",
     "dose": "10 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-rigid-after-a-calming-tablet",
  "topic": "Parkinson's",
  "title": "Rigid after a calming tablet",
  "text": "78yo F, 58 kg, Parkinson's disease, anxiety. Can't get out of the chair since a calming tablet was added. Meds: Sinemet 25/100 mg QID, Zyprexa 5 mg qhs, polyethylene glycol 17 g daily. Creatinine 0.8 mg/dL. No psychosis.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 78.0,
    "sex": "female",
    "weight": 58.0,
    "conditions": [
     "parkinson"
    ]
   },
   "kidney": {
    "egfr": 75.4,
    "stage": "G2",
    "crcl": 53.1,
    "calculated": true
   },
   "meds": [
    {
     "drug": "olanzapine",
     "written": "Zyprexa",
     "dose": "5 mg qhs",
     "flags": [
      {
       "severity": "high",
       "text": "Antipsychotic without psychotic-disorder indication: stroke, cognitive decline, mortality in dementia",
       "evidence": "olanzapine on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "Parkinson disease: dopamine antagonist worsens parkinsonism",
       "evidence": "olanzapine with parkinson",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 5.0
    },
    {
     "drug": "carbidopa-levodopa",
     "written": "Sinemet",
     "dose": "25/100 mg QID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 400.0
    },
    {
     "drug": "polyethylene glycol",
     "written": "polyethylene glycol",
     "dose": "17 g daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": null
    }
   ],
   "general": [],
   "cascades": [
    {
     "text": "Dopamine antagonist -> parkinsonism -> antiparkinson agent",
     "drugs": [
      "carbidopa-levodopa",
      "olanzapine"
     ]
    }
   ],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-cramps-and-a-dry-mouth",
  "topic": "Bladder and bowel",
  "title": "Cramps and a dry mouth",
  "text": "73yo F, 67 kg, IBS and insomnia. Dry mouth, blurred vision, constipated. Meds: Bentyl 20 mg QID, hyoscyamine 0.125 mg TID PRN, doxepin 25 mg qhs, docusate 100 mg BID. Creatinine 0.8 mg/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 73.0,
    "sex": "female",
    "weight": 67.0,
    "conditions": [
     "constipation",
     "insomnia"
    ]
   },
   "kidney": {
    "egfr": 77.8,
    "stage": "G2",
    "crcl": 66.2,
    "calculated": true
   },
   "meds": [
    {
     "drug": "dicyclomine",
     "written": "Bentyl",
     "dose": "20 mg QID",
     "flags": [
      {
       "severity": "high",
       "text": "GI antispasmodic: highly anticholinergic, uncertain effectiveness",
       "evidence": "dicyclomine on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": ">=2 strongly anticholinergic drugs: cognitive decline",
       "evidence": "3 drugs: dicyclomine, doxepin, hyoscyamine",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 80.0
    },
    {
     "drug": "doxepin",
     "written": "doxepin",
     "dose": "25 mg qhs",
     "flags": [
      {
       "severity": "high",
       "text": "Strongly anticholinergic antidepressant: sedation, orthostatic hypotension, confusion (doxepin <=6 mg/day excepted)",
       "evidence": "doxepin on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": ">=2 strongly anticholinergic drugs: cognitive decline",
       "evidence": "3 drugs: dicyclomine, doxepin, hyoscyamine",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 25.0
    },
    {
     "drug": "hyoscyamine",
     "written": "hyoscyamine",
     "dose": "0.125 mg TID PRN",
     "flags": [
      {
       "severity": "high",
       "text": "GI antispasmodic: highly anticholinergic, uncertain effectiveness",
       "evidence": "hyoscyamine on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": ">=2 strongly anticholinergic drugs: cognitive decline",
       "evidence": "3 drugs: dicyclomine, doxepin, hyoscyamine",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 0.375
    },
    {
     "drug": "docusate",
     "written": "docusate",
     "dose": "100 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 200.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-bruising-on-a-mood-tablet",
  "topic": "Interactions",
  "title": "Bruising on a mood tablet",
  "text": "78yo F, 58 kg, Afib, depression. Big bruises on both legs, no knocks. INR 4.2. Meds: Coumadin 3 mg daily, Prozac 20 mg daily, bisoprolol 5 mg daily. Creatinine 0.9 mg/dL. Prozac started in Nov.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 78.0,
    "sex": "female",
    "weight": 58.0,
    "conditions": [
     "atrial_fibrillation"
    ]
   },
   "kidney": {
    "egfr": 65.4,
    "stage": "G2",
    "crcl": 47.2,
    "calculated": true
   },
   "meds": [
    {
     "drug": "fluoxetine",
     "written": "Prozac",
     "dose": "20 mg daily",
     "flags": [
      {
       "severity": "moderate",
       "text": "Warfarin interaction: increased bleeding risk / INR rise",
       "evidence": "warfarin + fluoxetine",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": true,
     "daily": 20.0
    },
    {
     "drug": "warfarin",
     "written": "Coumadin",
     "dose": "3 mg daily",
     "flags": [
      {
       "severity": "moderate",
       "text": "Warfarin interaction: increased bleeding risk / INR rise",
       "evidence": "warfarin + fluoxetine",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "low",
       "text": "Warfarin as initial therapy for AF/VTE unless DOACs contraindicated (do not switch if long-term stable INR without review)",
       "evidence": "warfarin on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 3.0
    },
    {
     "drug": "bisoprolol",
     "written": "bisoprolol",
     "dose": "5 mg daily",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 5.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-fell-on-the-way-to-the-bathroom",
  "topic": "Falls",
  "title": "Fell on the way to the bathroom",
  "text": "MRR request, unit 3B\n84yo F with heart failure, incontinence and insomnia. Fell twice at night rushing to the toilet. Meds: lasix 40 mg BID (second dose given 2000), solifenacin 5 mg daily, temazepam 15 mg qhs, carvedilol 6.25 mg BID. Weight 58 kg, creatinine 1.4 mg/dL, K 3.4 mEq/L.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 84.0,
    "sex": "female",
    "weight": 58.0,
    "conditions": [
     "falls",
     "heart_failure",
     "insomnia"
    ]
   },
   "kidney": {
    "egfr": 37.1,
    "stage": "G3b",
    "crcl": 27.4,
    "calculated": true
   },
   "meds": [
    {
     "drug": "temazepam",
     "written": "temazepam",
     "dose": "15 mg qhs",
     "flags": [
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
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 15.0
    },
    {
     "drug": "carvedilol",
     "written": "carvedilol",
     "dose": "6.25 mg BID",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 12.5
    },
    {
     "drug": "furosemide",
     "written": "lasix",
     "dose": "40 mg BID (second dose given 2000)",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 80.0
    },
    {
     "drug": "solifenacin",
     "written": "solifenacin",
     "dose": "5 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 5.0
    }
   ],
   "general": [],
   "cascades": [
    {
     "text": "Loop diuretic -> urgency/incontinence -> bladder antimuscarinic",
     "drugs": [
      "furosemide",
      "solifenacin"
     ]
    }
   ],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-bleeding-ulcer-on-a-mood-tablet",
  "topic": "Bleeding",
  "title": "Bleeding ulcer on a mood tablet",
  "text": "76yo M, 79 kg. Admitted last week with a bleeding gastric ulcer, now home. Depression, knee arthritis. Meds: sertraline 100 mg daily, meloxicam 15 mg daily, pantoprazole 40 mg daily. Hemoglobin 9.4 g/dL, creatinine 1.1 mg/dL. GP asks what can stay.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 76.0,
    "sex": "male",
    "weight": 79.0,
    "conditions": [
     "gi_ulcer"
    ]
   },
   "kidney": {
    "egfr": 69.6,
    "stage": "G2",
    "crcl": 63.8,
    "calculated": true
   },
   "meds": [
    {
     "drug": "meloxicam",
     "written": "meloxicam",
     "dose": "15 mg daily",
     "flags": [
      {
       "severity": "high",
       "text": "History of gastric/duodenal ulcer: NSAID may exacerbate or cause new ulcers",
       "evidence": "meloxicam with gi ulcer",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "moderate",
       "text": "Chronic non-COX-selective NSAID: GI bleeding, AKI, hypertension (avoid unless alternatives fail and gastroprotection used)",
       "evidence": "meloxicam on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 15.0
    },
    {
     "drug": "pantoprazole",
     "written": "pantoprazole",
     "dose": "40 mg daily",
     "flags": [
      {
       "severity": "low",
       "text": "PPI >8 weeks: C. difficile, bone loss, fractures (unless high-risk indication) - verify duration and indication",
       "evidence": "pantoprazole on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "low",
     "taper": false,
     "daily": 40.0
    },
    {
     "drug": "sertraline",
     "written": "sertraline",
     "dose": "100 mg daily",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 100.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-shaky-sick-and-confused",
  "topic": "Confusion",
  "title": "Shaky, sick and confused",
  "text": "74-year-old female, 62 kg, bipolar disorder for 40 yrs. Coarse tremor, vomiting, confused. New blood pressure tablets last month. Meds: lithium 300 mg TID, lisinopril 20 mg daily, chlorthalidone 25 mg daily, ibuprofen 400 mg PRN. Creatinine 1.9 mg/dL. Lithium level pending.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 74.0,
    "sex": "female",
    "weight": 62.0,
    "conditions": [
     "bipolar",
     "delirium"
    ]
   },
   "kidney": {
    "egfr": 27.4,
    "stage": "G4",
    "crcl": 25.4,
    "calculated": true
   },
   "meds": [
    {
     "drug": "ibuprofen",
     "written": "ibuprofen",
     "dose": "400 mg PRN",
     "flags": [
      {
       "severity": "high",
       "text": "NSAID with CrCl <30 (CKD 4+): AKI, further decline",
       "evidence": "ibuprofen with CrCl 25.4",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "moderate",
       "text": "Chronic non-COX-selective NSAID: GI bleeding, AKI, hypertension (avoid unless alternatives fail and gastroprotection used)",
       "evidence": "ibuprofen on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 400.0
    },
    {
     "drug": "lisinopril",
     "written": "lisinopril",
     "dose": "20 mg daily",
     "flags": [
      {
       "severity": "high",
       "text": "Lithium + ACEI/ARB/ARNI/loop diuretic: lithium toxicity",
       "evidence": "lithium + lisinopril",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 20.0
    },
    {
     "drug": "lithium",
     "written": "lithium",
     "dose": "300 mg TID",
     "flags": [
      {
       "severity": "high",
       "text": "Lithium + ACEI/ARB/ARNI/loop diuretic: lithium toxicity",
       "evidence": "lithium + lisinopril",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 900.0
    },
    {
     "drug": "chlorthalidone",
     "written": "chlorthalidone",
     "dose": "25 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 25.0
    }
   ],
   "general": [],
   "cascades": [
    {
     "text": "NSAID -> raised BP -> added antihypertensive (confirm timeline)",
     "drugs": [
      "chlorthalidone",
      "ibuprofen"
     ]
    },
    {
     "text": "NSAID -> raised BP -> added antihypertensive (confirm timeline)",
     "drugs": [
      "ibuprofen",
      "lisinopril"
     ]
    }
   ],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-new-resident-long-list",
  "topic": "Sedation",
  "title": "New resident, long list",
  "text": "New admission from home\n89yo F, 48 kg. Dementia, anxiety, insomnia, HTN, constipation. Drowsy on arrival. Meds: Restoril 15 mg qhs, Zyprexa 5 mg qhs, Benadryl 25 mg qhs, amlodipine 10 mg daily, docusate 100 mg BID. Creatinine 1.3 mg/dL. Where would you start?",
  "draft": null,
  "facts": {
   "patient": {
    "age": 89.0,
    "sex": "female",
    "weight": 48.0,
    "conditions": [
     "constipation",
     "dementia",
     "hypertension",
     "insomnia"
    ]
   },
   "kidney": {
    "egfr": 39.3,
    "stage": "G3b",
    "crcl": 22.2,
    "calculated": true
   },
   "meds": [
    {
     "drug": "diphenhydramine",
     "written": "Benadryl",
     "dose": "25 mg qhs",
     "flags": [
      {
       "severity": "high",
       "text": "First-generation antihistamine: highly anticholinergic; confusion, constipation, falls",
       "evidence": "diphenhydramine on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": ">=2 strongly anticholinergic drugs: cognitive decline",
       "evidence": "2 drugs: diphenhydramine, olanzapine",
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
     "drug": "olanzapine",
     "written": "Zyprexa",
     "dose": "5 mg qhs",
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
       "evidence": "olanzapine on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": ">=2 strongly anticholinergic drugs: cognitive decline",
       "evidence": "2 drugs: diphenhydramine, olanzapine",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "Dementia/cognitive impairment: drug worsens cognition",
       "evidence": "olanzapine with dementia",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 5.0
    },
    {
     "drug": "temazepam",
     "written": "Restoril",
     "dose": "15 mg qhs",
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
       "text": "Dementia/cognitive impairment: drug worsens cognition",
       "evidence": "temazepam with dementia",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 15.0
    },
    {
     "drug": "amlodipine",
     "written": "amlodipine",
     "dose": "10 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    },
    {
     "drug": "docusate",
     "written": "docusate",
     "dose": "100 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 200.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-before-a-contrast-scan",
  "topic": "Kidney",
  "title": "Before a contrast scan",
  "text": "CT with contrast tmrw. 75yo M, 85 kg, T2DM, HTN, knee pain. Meds: metformin 850 mg BID, Naprosyn 500 mg BID, valsartan 160 mg daily, HCTZ 12.5 mg daily. Creatinine 1.9 mg/dL. What should we hold?",
  "draft": null,
  "facts": {
   "patient": {
    "age": 75.0,
    "sex": "male",
    "weight": 85.0,
    "conditions": [
     "diabetes",
     "hypertension"
    ]
   },
   "kidney": {
    "egfr": 36.3,
    "stage": "G3b",
    "crcl": 40.4,
    "calculated": true
   },
   "meds": [
    {
     "drug": "naproxen",
     "written": "Naprosyn",
     "dose": "500 mg BID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Chronic non-COX-selective NSAID: GI bleeding, AKI, hypertension (avoid unless alternatives fail and gastroprotection used)",
       "evidence": "naproxen on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 1000.0
    },
    {
     "drug": "hydrochlorothiazide",
     "written": "HCTZ",
     "dose": "12.5 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 12.5
    },
    {
     "drug": "metformin",
     "written": "metformin",
     "dose": "850 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 1700.0
    },
    {
     "drug": "valsartan",
     "written": "valsartan",
     "dose": "160 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 160.0
    }
   ],
   "general": [],
   "cascades": [
    {
     "text": "NSAID -> raised BP -> added antihypertensive (confirm timeline)",
     "drugs": [
      "hydrochlorothiazide",
      "naproxen"
     ]
    },
    {
     "text": "NSAID -> raised BP -> added antihypertensive (confirm timeline)",
     "drugs": [
      "naproxen",
      "valsartan"
     ]
    }
   ],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-low-sugar-on-an-antibiotic",
  "topic": "Diabetes",
  "title": "Low sugar on an antibiotic",
  "text": "81yo F, 56 kg, T2DM, UTI. Glucose 41 mg/dL yesterday. Meds: glyburide 5 mg daily, trimethoprim-sulfamethoxazole 1 tab BID, enalapril 5 mg daily. Creatinine 1.5 mg/dL, K 5.4 mEq/L. Day 3 of antibiotic.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 81.0,
    "sex": "female",
    "weight": 56.0,
    "conditions": [
     "diabetes"
    ]
   },
   "kidney": {
    "egfr": 34.8,
    "stage": "G3b",
    "crcl": 26.0,
    "calculated": true
   },
   "meds": [
    {
     "drug": "glyburide",
     "written": "glyburide",
     "dose": "5 mg daily",
     "flags": [
      {
       "severity": "high",
       "text": "Over-treated diabetes: stop the sulfonylurea AND reduce insulin (often 10-20%); older-adult A1c target about 7-8%",
       "evidence": "glucose 41",
       "source": "Safety check"
      },
      {
       "severity": "moderate",
       "text": "Sulfonylurea: prolonged hypoglycemia risk; avoid as first- or second-line",
       "evidence": "glyburide on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 5.0
    },
    {
     "drug": "trimethoprim-sulfamethoxazole",
     "written": "trimethoprim-sulfamethoxazole",
     "dose": "1 tab BID",
     "flags": [
      {
       "severity": "moderate",
       "text": "TMP-SMX with CrCl 15-29: reduce dose",
       "evidence": "trimethoprim-sulfamethoxazole with CrCl 26",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": null
    },
    {
     "drug": "enalapril",
     "written": "enalapril",
     "dose": "5 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 5.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-swollen-ankles-more-tablets",
  "topic": "Heart",
  "title": "Swollen ankles, more tablets",
  "text": "81yo F, 62 kg, HTN. Ankles swelled in spring so a water tablet was added, then potassium. Meds: Norvasc 10 mg daily, furosemide 20 mg daily, potassium chloride 20 mEq daily, losartan 50 mg daily. Creatinine 1.0 mg/dL. Can we make this list shorter?",
  "draft": null,
  "facts": {
   "patient": {
    "age": 81.0,
    "sex": "female",
    "weight": 62.0,
    "conditions": [
     "hypertension"
    ]
   },
   "kidney": {
    "egfr": 56.6,
    "stage": "G3a",
    "crcl": 43.2,
    "calculated": true
   },
   "meds": [
    {
     "drug": "amlodipine",
     "written": "Norvasc",
     "dose": "10 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    },
    {
     "drug": "furosemide",
     "written": "furosemide",
     "dose": "20 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 20.0
    },
    {
     "drug": "losartan",
     "written": "losartan",
     "dose": "50 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 50.0
    },
    {
     "drug": "potassium chloride",
     "written": "potassium chloride",
     "dose": "20 mEq daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": null
    }
   ],
   "general": [],
   "cascades": [
    {
     "text": "Dihydropyridine CCB -> ankle edema -> loop diuretic",
     "drugs": [
      "amlodipine",
      "furosemide"
     ]
    }
   ],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-cant-sleep-cant-sit-still",
  "topic": "Parkinson's",
  "title": "Can't sleep, can't sit still",
  "text": "81yo M, 69 kg, Parkinson's disease, insomnia. Legs restless, up all night, muddled mornings. Meds: Sinemet CR 50/200 mg BID, Unisom 25 mg qhs, amitriptyline 10 mg qhs, cholecalciferol 1000 IU daily. Creatinine 1.0 mg/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 81.0,
    "sex": "male",
    "weight": 69.0,
    "conditions": [
     "insomnia",
     "parkinson"
    ]
   },
   "kidney": {
    "egfr": 75.6,
    "stage": "G2",
    "crcl": 56.5,
    "calculated": true
   },
   "meds": [
    {
     "drug": "amitriptyline",
     "written": "amitriptyline",
     "dose": "10 mg qhs",
     "flags": [
      {
       "severity": "high",
       "text": "Strongly anticholinergic antidepressant: sedation, orthostatic hypotension, confusion (doxepin <=6 mg/day excepted)",
       "evidence": "amitriptyline on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": ">=2 strongly anticholinergic drugs: cognitive decline",
       "evidence": "2 drugs: amitriptyline, doxylamine",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 10.0
    },
    {
     "drug": "doxylamine",
     "written": "Unisom",
     "dose": "25 mg qhs",
     "flags": [
      {
       "severity": "high",
       "text": "First-generation antihistamine: highly anticholinergic; confusion, constipation, falls",
       "evidence": "doxylamine on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": ">=2 strongly anticholinergic drugs: cognitive decline",
       "evidence": "2 drugs: amitriptyline, doxylamine",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 25.0
    },
    {
     "drug": "carbidopa-levodopa",
     "written": "Sinemet",
     "dose": "CR 50/200 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 400.0
    },
    {
     "drug": "vitamin d",
     "written": "cholecalciferol",
     "dose": "1000 IU daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": null
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-always-one-more-infection",
  "topic": "Bladder and bowel",
  "title": "Always one more infection",
  "text": "82yo F, 53 kg, recurrent UTI, OAB, CKD. Breathless on stairs lately, dry cough. Meds: nitrofurantoin 100 mg daily, Vesicare 10 mg daily, losartan 25 mg daily. Creatinine 1.9 mg/dL. On the preventive antibiotic for 2 yrs.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 82.0,
    "sex": "female",
    "weight": 53.0,
    "conditions": []
   },
   "kidney": {
    "egfr": 26.0,
    "stage": "G4",
    "crcl": 19.1,
    "calculated": true
   },
   "meds": [
    {
     "drug": "nitrofurantoin",
     "written": "nitrofurantoin",
     "dose": "100 mg daily",
     "flags": [
      {
       "severity": "high",
       "text": "Nitrofurantoin with CrCl <30: ineffective, toxicity",
       "evidence": "nitrofurantoin with CrCl 19.1",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 100.0
    },
    {
     "drug": "losartan",
     "written": "losartan",
     "dose": "25 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 25.0
    },
    {
     "drug": "solifenacin",
     "written": "Vesicare",
     "dose": "10 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-two-doctors-two-lists",
  "topic": "Interactions",
  "title": "Two doctors, two lists",
  "text": "Pharmacy call\n82yo F, 60 kg. Sees two clinics. Combined list: Zoloft 50 mg daily, escitalopram 10 mg daily, lisinopril 10 mg daily, losartan 50 mg daily, omeprazole 20 mg daily, Protonix 40 mg daily. K 5.5 mEq/L, creatinine 1.3 mg/dL. Which list is right?",
  "draft": null,
  "facts": {
   "patient": {
    "age": 82.0,
    "sex": "female",
    "weight": 60.0,
    "conditions": []
   },
   "kidney": {
    "egfr": 41.1,
    "stage": "G3b",
    "crcl": 31.6,
    "calculated": true
   },
   "meds": [
    {
     "drug": "lisinopril",
     "written": "lisinopril",
     "dose": "10 mg daily",
     "flags": [
      {
       "severity": "high",
       "text": ">=2 RAS inhibitors: hyperkalemia, AKI",
       "evidence": "2 drugs: lisinopril, losartan",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 10.0
    },
    {
     "drug": "losartan",
     "written": "losartan",
     "dose": "50 mg daily",
     "flags": [
      {
       "severity": "high",
       "text": ">=2 RAS inhibitors: hyperkalemia, AKI",
       "evidence": "2 drugs: lisinopril, losartan",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 50.0
    },
    {
     "drug": "escitalopram",
     "written": "escitalopram",
     "dose": "10 mg daily",
     "flags": [
      {
       "severity": "moderate",
       "text": "Two or more CNS-active drugs need tapering: taper ONE at a time (finish or pause one taper before starting the next); say which goes first and why",
       "evidence": "2 drugs need tapering",
       "source": "Safety check"
      }
     ],
     "level": "moderate",
     "taper": true,
     "daily": 10.0
    },
    {
     "drug": "sertraline",
     "written": "Zoloft",
     "dose": "50 mg daily",
     "flags": [
      {
       "severity": "moderate",
       "text": "Two or more CNS-active drugs need tapering: taper ONE at a time (finish or pause one taper before starting the next); say which goes first and why",
       "evidence": "2 drugs need tapering",
       "source": "Safety check"
      }
     ],
     "level": "moderate",
     "taper": true,
     "daily": 50.0
    },
    {
     "drug": "omeprazole",
     "written": "omeprazole",
     "dose": "20 mg daily",
     "flags": [
      {
       "severity": "low",
       "text": "PPI >8 weeks: C. difficile, bone loss, fractures (unless high-risk indication) - verify duration and indication",
       "evidence": "omeprazole on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "low",
     "taper": false,
     "daily": 20.0
    },
    {
     "drug": "pantoprazole",
     "written": "Protonix",
     "dose": "40 mg daily",
     "flags": [
      {
       "severity": "low",
       "text": "PPI >8 weeks: C. difficile, bone loss, fractures (unless high-risk indication) - verify duration and indication",
       "evidence": "pantoprazole on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "low",
     "taper": false,
     "daily": 40.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-vertigo-tablets-for-a-year",
  "topic": "Falls",
  "title": "Vertigo tablets for a year",
  "text": "80yo M, 77 kg. Was given something for vertigo last year and never stopped it. Now slow and unsteady, 1 fall. Meds: meclizine 25 mg TID, finasteride 5 mg daily, losartan 50 mg daily, atorvastatin 20 mg daily. Creatinine 1.1 mg/dL. No spinning for months, he says.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 80.0,
    "sex": "male",
    "weight": 77.0,
    "conditions": [
     "falls"
    ]
   },
   "kidney": {
    "egfr": 67.9,
    "stage": "G2",
    "crcl": 58.3,
    "calculated": true
   },
   "meds": [
    {
     "drug": "meclizine",
     "written": "meclizine",
     "dose": "25 mg TID",
     "flags": [
      {
       "severity": "high",
       "text": "First-generation antihistamine: highly anticholinergic; confusion, constipation, falls",
       "evidence": "meclizine on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 75.0
    },
    {
     "drug": "atorvastatin",
     "written": "atorvastatin",
     "dose": "20 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 20.0
    },
    {
     "drug": "finasteride",
     "written": "finasteride",
     "dose": "5 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 5.0
    },
    {
     "drug": "losartan",
     "written": "losartan",
     "dose": "50 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 50.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-gums-bleeding-after-a-new-heart-drug",
  "topic": "Bleeding",
  "title": "Gums bleeding after a new heart drug",
  "text": "80yo F, 64 kg. Afib. New heart rhythm tablet 4 weeks ago, gums bleeding this week. Meds: warfarin 5 mg daily, amiodarone 200 mg daily, digoxin 0.125 mg daily. INR 5.0, creatinine 1.4 mg/dL, K 4.0 mEq/L.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 80.0,
    "sex": "female",
    "weight": 64.0,
    "conditions": [
     "atrial_fibrillation"
    ]
   },
   "kidney": {
    "egfr": 38.0,
    "stage": "G3b",
    "crcl": 32.4,
    "calculated": true
   },
   "meds": [
    {
     "drug": "amiodarone",
     "written": "amiodarone",
     "dose": "200 mg daily",
     "flags": [
      {
       "severity": "moderate",
       "text": "Amiodarone as first-line for AF (unless HF or substantial LVH): greater toxicity",
       "evidence": "amiodarone on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "moderate",
       "text": "Warfarin interaction: increased bleeding risk / INR rise",
       "evidence": "warfarin + amiodarone",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 200.0
    },
    {
     "drug": "digoxin",
     "written": "digoxin",
     "dose": "0.125 mg daily",
     "flags": [
      {
       "severity": "low",
       "text": "Digoxin 0.125 mg/day: at or below the Beers ceiling of 0.125 mg/day (not above it)",
       "evidence": "0.125 mg/day",
       "source": "Safety check"
      },
      {
       "severity": "moderate",
       "text": "Digoxin as first-line for AF/HF; avoid doses >0.125 mg/day",
       "evidence": "digoxin on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 0.125
    },
    {
     "drug": "warfarin",
     "written": "warfarin",
     "dose": "5 mg daily",
     "flags": [
      {
       "severity": "moderate",
       "text": "Warfarin interaction: increased bleeding risk / INR rise",
       "evidence": "warfarin + amiodarone",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "low",
       "text": "Warfarin as initial therapy for AF/VTE unless DOACs contraindicated (do not switch if long-term stable INR without review)",
       "evidence": "warfarin on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 5.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-restless-after-a-stomach-bug",
  "topic": "Confusion",
  "title": "Restless after a stomach bug",
  "text": "83yo M, 72 kg, dementia. Vomiting stopped last week but he's now restless and stiff. Meds: Reglan 10 mg TID, galantamine 8 mg BID, amlodipine 5 mg daily. Creatinine 1.4 mg/dL. Do we still need all of this?",
  "draft": null,
  "facts": {
   "patient": {
    "age": 83.0,
    "sex": "male",
    "weight": 72.0,
    "conditions": [
     "dementia"
    ]
   },
   "kidney": {
    "egfr": 49.9,
    "stage": "G3a",
    "crcl": 40.7,
    "calculated": true
   },
   "meds": [
    {
     "drug": "metoclopramide",
     "written": "Reglan",
     "dose": "10 mg TID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Metoclopramide: extrapyramidal effects, tardive dyskinesia",
       "evidence": "metoclopramide on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 30.0
    },
    {
     "drug": "amlodipine",
     "written": "amlodipine",
     "dose": "5 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 5.0
    },
    {
     "drug": "galantamine",
     "written": "galantamine",
     "dose": "8 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 16.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-headache-tablets-every-day",
  "topic": "Sedation",
  "title": "Headache tablets every day",
  "text": "73yo F, 70 kg. Headaches daily, takes \"the usual ones\" up to 6 a day. Sleepy, irritable if she misses a dose. Meds: Fioricet 1 tab q4h PRN, propranolol 40 mg BID, venlafaxine 75 mg daily. Creatinine 0.8 mg/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 73.0,
    "sex": "female",
    "weight": 70.0,
    "conditions": []
   },
   "kidney": {
    "egfr": 77.8,
    "stage": "G2",
    "crcl": 69.2,
    "calculated": true
   },
   "meds": [
    {
     "drug": "butalbital",
     "written": "Fioricet",
     "dose": "1 tab q4h PRN",
     "flags": [
      {
       "severity": "high",
       "text": "Barbiturate: high dependence, overdose risk at low doses",
       "evidence": "butalbital on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": null
    },
    {
     "drug": "propranolol",
     "written": "propranolol",
     "dose": "40 mg BID",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 80.0
    },
    {
     "drug": "venlafaxine",
     "written": "venlafaxine",
     "dose": "75 mg daily",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 75.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-clot-prevention-after-surgery",
  "topic": "Kidney",
  "title": "Clot prevention after surgery",
  "text": "86yo F, 43 kg, day 1 after hip repair. Meds: enoxaparin 40 mg daily, ketorolac 15 mg q6h, acetaminophen 1 g TID, senna 8.6 mg qhs. Creatinine 1.9 mg/dL, Hb 9.0 g/dL. Doses right for her size and kidneys?",
  "draft": null,
  "facts": {
   "patient": {
    "age": 86.0,
    "sex": "female",
    "weight": 43.0,
    "conditions": []
   },
   "kidney": {
    "egfr": 25.4,
    "stage": "G4",
    "crcl": 14.4,
    "calculated": true
   },
   "meds": [
    {
     "drug": "enoxaparin",
     "written": "enoxaparin",
     "dose": "40 mg daily",
     "flags": [
      {
       "severity": "high",
       "text": "Enoxaparin with CrCl <30: reduce dose (bleeding)",
       "evidence": "enoxaparin with CrCl 14.4",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 40.0
    },
    {
     "drug": "ketorolac",
     "written": "ketorolac",
     "dose": "15 mg q6h",
     "flags": [
      {
       "severity": "moderate",
       "text": "No gastroprotection: start a PPI (and stop the NSAID)",
       "evidence": "NSAID combined with enoxaparin",
       "source": "Safety check"
      },
      {
       "severity": "high",
       "text": "Indomethacin / ketorolac: highest GI bleeding and renal risk",
       "evidence": "ketorolac on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "NSAID with CrCl <30 (CKD 4+): AKI, further decline",
       "evidence": "ketorolac with CrCl 14.4",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 60.0
    },
    {
     "drug": "acetaminophen",
     "written": "acetaminophen",
     "dose": "1 g TID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": null
    },
    {
     "drug": "senna",
     "written": "senna",
     "dose": "8.6 mg qhs",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 8.6
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-sugar-climbing-on-steroids",
  "topic": "Diabetes",
  "title": "Sugar climbing on steroids",
  "text": "79yo M, 74 kg, COPD flare, T2DM. Glucose up to 380 mg/dL. Meds: prednisone 40 mg daily, metformin 500 mg BID, theophylline 300 mg BID, ciprofloxacin 500 mg BID. Creatinine 1.3 mg/dL. HR 118.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 79.0,
    "sex": "male",
    "weight": 74.0,
    "conditions": [
     "diabetes"
    ]
   },
   "kidney": {
    "egfr": 55.9,
    "stage": "G3a",
    "crcl": 48.2,
    "calculated": true
   },
   "meds": [
    {
     "drug": "ciprofloxacin",
     "written": "ciprofloxacin",
     "dose": "500 mg BID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Theophylline + ciprofloxacin/cimetidine: theophylline toxicity",
       "evidence": "theophylline + ciprofloxacin",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 1000.0
    },
    {
     "drug": "theophylline",
     "written": "theophylline",
     "dose": "300 mg BID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Theophylline + ciprofloxacin/cimetidine: theophylline toxicity",
       "evidence": "theophylline + ciprofloxacin",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 600.0
    },
    {
     "drug": "metformin",
     "written": "metformin",
     "dose": "500 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 1000.0
    },
    {
     "drug": "prednisone",
     "written": "prednisone",
     "dose": "40 mg daily",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 40.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-dizzy-and-dry-mouthed-at-work",
  "topic": "Heart",
  "title": "Dizzy and dry-mouthed at work",
  "text": "74yo M, 91 kg, still works part time, HTN. Dizzy and drowsy an hour after his morning tablets, dry mouth, BP 92/50 then. Meds: Catapres 0.2 mg TID, HCTZ 25 mg daily, aspirin 81 mg daily, atorvastatin 20 mg daily. Creatinine 1.0 mg/dL. No heart attack or stroke.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 74.0,
    "sex": "male",
    "weight": 91.0,
    "conditions": [
     "hypertension"
    ]
   },
   "kidney": {
    "egfr": 79.0,
    "stage": "G2",
    "crcl": 83.4,
    "calculated": true
   },
   "meds": [
    {
     "drug": "aspirin",
     "written": "aspirin",
     "dose": "81 mg daily",
     "flags": [
      {
       "severity": "moderate",
       "text": "Aspirin for primary prevention: bleeding risk outweighs benefit",
       "evidence": "aspirin on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 81.0
    },
    {
     "drug": "clonidine",
     "written": "Catapres",
     "dose": "0.2 mg TID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Central alpha-agonist as first-line antihypertensive: CNS effects, bradycardia, orthostasis",
       "evidence": "clonidine on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": true,
     "daily": 0.6
    },
    {
     "drug": "atorvastatin",
     "written": "atorvastatin",
     "dose": "20 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 20.0
    },
    {
     "drug": "hydrochlorothiazide",
     "written": "HCTZ",
     "dose": "25 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 25.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-dry-mouth-and-slow-steps",
  "topic": "Parkinson's",
  "title": "Dry mouth and slow steps",
  "text": "80yo F, 60 kg, Parkinson's disease, OAB. Slower, dry mouth, forgetful since autumn. Meds: Sinemet 25/100 mg TID, Ditropan 5 mg TID, Flexeril 5 mg qhs, losartan 50 mg daily. Creatinine 0.9 mg/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 80.0,
    "sex": "female",
    "weight": 60.0,
    "conditions": [
     "parkinson"
    ]
   },
   "kidney": {
    "egfr": 64.6,
    "stage": "G2",
    "crcl": 47.2,
    "calculated": true
   },
   "meds": [
    {
     "drug": "cyclobenzaprine",
     "written": "Flexeril",
     "dose": "5 mg qhs",
     "flags": [
      {
       "severity": "high",
       "text": ">=2 strongly anticholinergic drugs: cognitive decline",
       "evidence": "2 drugs: cyclobenzaprine, oxybutynin",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "moderate",
       "text": "Skeletal muscle relaxant: anticholinergic effects, sedation, fracture risk; poorly tolerated",
       "evidence": "cyclobenzaprine on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 5.0
    },
    {
     "drug": "oxybutynin",
     "written": "Ditropan",
     "dose": "5 mg TID",
     "flags": [
      {
       "severity": "high",
       "text": ">=2 strongly anticholinergic drugs: cognitive decline",
       "evidence": "2 drugs: cyclobenzaprine, oxybutynin",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 15.0
    },
    {
     "drug": "carbidopa-levodopa",
     "written": "Sinemet",
     "dose": "25/100 mg TID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 300.0
    },
    {
     "drug": "losartan",
     "written": "losartan",
     "dose": "50 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 50.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-laxatives-for-the-pain-patch",
  "topic": "Bladder and bowel",
  "title": "Laxatives for the pain patch",
  "text": "79yo M, 65 kg, spinal stenosis. Constipation, small hard stools. Meds: Butrans 10 mcg/h patch, docusate 100 mg BID, promethazine 12.5 mg q6h PRN, cyclobenzaprine 10 mg qhs, tamsulosin 0.4 mg daily. Creatinine 1.1 mg/dL. Eats and drinks well.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 79.0,
    "sex": "male",
    "weight": 65.0,
    "conditions": [
     "constipation"
    ]
   },
   "kidney": {
    "egfr": 68.3,
    "stage": "G2",
    "crcl": 50.1,
    "calculated": true
   },
   "meds": [
    {
     "drug": "cyclobenzaprine",
     "written": "cyclobenzaprine",
     "dose": "10 mg qhs",
     "flags": [
      {
       "severity": "high",
       "text": ">=2 strongly anticholinergic drugs: cognitive decline",
       "evidence": "2 drugs: cyclobenzaprine, promethazine",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "moderate",
       "text": "Skeletal muscle relaxant: anticholinergic effects, sedation, fracture risk; poorly tolerated",
       "evidence": "cyclobenzaprine on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 10.0
    },
    {
     "drug": "promethazine",
     "written": "promethazine",
     "dose": "12.5 mg q6h PRN",
     "flags": [
      {
       "severity": "high",
       "text": "First-generation antihistamine: highly anticholinergic; confusion, constipation, falls",
       "evidence": "promethazine on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": ">=2 strongly anticholinergic drugs: cognitive decline",
       "evidence": "2 drugs: cyclobenzaprine, promethazine",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 50.0
    },
    {
     "drug": "buprenorphine",
     "written": "Butrans",
     "dose": "10 mcg/h patch",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 0.01
    },
    {
     "drug": "docusate",
     "written": "docusate",
     "dose": "100 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 200.0
    },
    {
     "drug": "tamsulosin",
     "written": "tamsulosin",
     "dose": "0.4 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 0.4
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-potassium-creeping-up",
  "topic": "Interactions",
  "title": "Potassium creeping up",
  "text": "75yo M, 78 kg, heart failure. K 4.9, then 5.4, now 5.9 mEq/L. Feels well. Meds: Vasotec 10 mg BID, Cozaar 50 mg daily, potassium chloride 20 mEq daily, carvedilol 12.5 mg BID. Creatinine 1.9 mg/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 75.0,
    "sex": "male",
    "weight": 78.0,
    "conditions": [
     "heart_failure"
    ]
   },
   "kidney": {
    "egfr": 36.3,
    "stage": "G3b",
    "crcl": 37.1,
    "calculated": true
   },
   "meds": [
    {
     "drug": "enalapril",
     "written": "Vasotec",
     "dose": "10 mg BID",
     "flags": [
      {
       "severity": "high",
       "text": ">=2 RAS inhibitors: hyperkalemia, AKI",
       "evidence": "2 drugs: enalapril, losartan",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 20.0
    },
    {
     "drug": "losartan",
     "written": "Cozaar",
     "dose": "50 mg daily",
     "flags": [
      {
       "severity": "high",
       "text": ">=2 RAS inhibitors: hyperkalemia, AKI",
       "evidence": "2 drugs: enalapril, losartan",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 50.0
    },
    {
     "drug": "carvedilol",
     "written": "carvedilol",
     "dose": "12.5 mg BID",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 25.0
    },
    {
     "drug": "potassium chloride",
     "written": "potassium chloride",
     "dose": "20 mEq daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": null
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-a-fall-and-low-blood-sugar",
  "topic": "Falls",
  "title": "A fall and low blood sugar",
  "text": "Pt is a 78yo F, 52 kg, T2DM and CKD, fell getting out of bed. EMS glucose 48 mg/dL. Meds: glyburide 5 mg BID, metformin 500 mg BID, lisinopril 10 mg daily. Creatinine 1.7 mg/dL, HbA1c 6.1%. Daughter worried.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 78.0,
    "sex": "female",
    "weight": 52.0,
    "conditions": [
     "diabetes",
     "falls"
    ]
   },
   "kidney": {
    "egfr": 30.5,
    "stage": "G3b",
    "crcl": 22.4,
    "calculated": true
   },
   "meds": [
    {
     "drug": "glyburide",
     "written": "glyburide",
     "dose": "5 mg BID",
     "flags": [
      {
       "severity": "high",
       "text": "Over-treated diabetes: stop the sulfonylurea AND reduce insulin (often 10-20%); older-adult A1c target about 7-8%",
       "evidence": "A1c 6.1%, glucose 48",
       "source": "Safety check"
      },
      {
       "severity": "moderate",
       "text": "Sulfonylurea: prolonged hypoglycemia risk; avoid as first- or second-line",
       "evidence": "glyburide on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 10.0
    },
    {
     "drug": "lisinopril",
     "written": "lisinopril",
     "dose": "10 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    },
    {
     "drug": "metformin",
     "written": "metformin",
     "dose": "500 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 1000.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-shoulder-injection-planned",
  "topic": "Bleeding",
  "title": "Shoulder injection planned",
  "text": "Pre-procedure list check. 73-year-old male, 88 kg, DVT 2 yrs ago, shoulder pain. Meds: Xarelto 20 mg daily, diclofenac 50 mg BID, amlodipine 10 mg daily. Creatinine 1.6 mg/dL, Hb 12.9 g/dL. Any bleeding concerns before Friday?",
  "draft": null,
  "facts": {
   "patient": {
    "age": 73.0,
    "sex": "male",
    "weight": 88.0,
    "conditions": []
   },
   "kidney": {
    "egfr": 45.2,
    "stage": "G3a",
    "crcl": 51.2,
    "calculated": true
   },
   "meds": [
    {
     "drug": "diclofenac",
     "written": "diclofenac",
     "dose": "50 mg BID",
     "flags": [
      {
       "severity": "moderate",
       "text": "No gastroprotection: start a PPI (and stop the NSAID)",
       "evidence": "NSAID combined with rivaroxaban",
       "source": "Safety check"
      },
      {
       "severity": "moderate",
       "text": "Chronic non-COX-selective NSAID: GI bleeding, AKI, hypertension (avoid unless alternatives fail and gastroprotection used)",
       "evidence": "diclofenac on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 100.0
    },
    {
     "drug": "rivaroxaban",
     "written": "Xarelto",
     "dose": "20 mg daily",
     "flags": [
      {
       "severity": "moderate",
       "text": "Rivaroxaban for long-term AF/VTE: higher major/GI bleeding than safer alternatives (e.g., apixaban)",
       "evidence": "rivaroxaban on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 20.0
    },
    {
     "drug": "amlodipine",
     "written": "amlodipine",
     "dose": "10 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    }
   ],
   "general": [],
   "cascades": [
    {
     "text": "NSAID -> raised BP -> added antihypertensive (confirm timeline)",
     "drugs": [
      "amlodipine",
      "diclofenac"
     ]
    }
   ],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-family-says-hes-a-different-person",
  "topic": "Confusion",
  "title": "Family says he's a different person",
  "text": "77yo M, 84 kg. Chronic pain, insomnia. \"Different person\" since spring per daughter: flat, forgetful. Meds: Duragesic 25 mcg/h patch, Xanax 0.5 mg TID, Ambien 10 mg qhs, gabapentin 300 mg TID. Creatinine 1.3 mg/dL. SpO2 91%.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 77.0,
    "sex": "male",
    "weight": 84.0,
    "conditions": [
     "insomnia"
    ]
   },
   "kidney": {
    "egfr": 56.6,
    "stage": "G3a",
    "crcl": 56.5,
    "calculated": true
   },
   "meds": [
    {
     "drug": "alprazolam",
     "written": "Xanax",
     "dose": "0.5 mg TID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Two or more CNS-active drugs need tapering: taper ONE at a time (finish or pause one taper before starting the next); say which goes first and why",
       "evidence": "4 drugs need tapering",
       "source": "Safety check"
      },
      {
       "severity": "high",
       "text": "Benzodiazepine: cognitive impairment, delirium, falls, fractures",
       "evidence": "alprazolam on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "Opioid + benzodiazepine: overdose and respiratory depression",
       "evidence": "fentanyl + alprazolam",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": ">=3 CNS-active drugs: falls and fractures",
       "evidence": "4 drugs: alprazolam, fentanyl, gabapentin, zolpidem",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 1.5
    },
    {
     "drug": "fentanyl",
     "written": "Duragesic",
     "dose": "25 mcg/h patch",
     "flags": [
      {
       "severity": "moderate",
       "text": "Two or more CNS-active drugs need tapering: taper ONE at a time (finish or pause one taper before starting the next); say which goes first and why",
       "evidence": "4 drugs need tapering",
       "source": "Safety check"
      },
      {
       "severity": "moderate",
       "text": "Opioid with no laxative: start a bowel regimen (PEG and/or senna); this is standard care, not a prescribing cascade",
       "evidence": "no laxative listed",
       "source": "Safety check"
      },
      {
       "severity": "high",
       "text": "Opioid + benzodiazepine: overdose and respiratory depression",
       "evidence": "fentanyl + alprazolam",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": ">=3 CNS-active drugs: falls and fractures",
       "evidence": "4 drugs: alprazolam, fentanyl, gabapentin, zolpidem",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "Opioid + gabapentinoid: severe sedation and respiratory depression",
       "evidence": "fentanyl + gabapentin",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 0.025
    },
    {
     "drug": "gabapentin",
     "written": "gabapentin",
     "dose": "300 mg TID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Two or more CNS-active drugs need tapering: taper ONE at a time (finish or pause one taper before starting the next); say which goes first and why",
       "evidence": "4 drugs need tapering",
       "source": "Safety check"
      },
      {
       "severity": "low",
       "text": "gabapentin dose is within the renal maximum (1400 mg/day) - no renal reduction needed; review only for sedation/falls",
       "evidence": "900 mg/day with CrCl 56.5",
       "source": "Safety check"
      },
      {
       "severity": "high",
       "text": ">=3 CNS-active drugs: falls and fractures",
       "evidence": "4 drugs: alprazolam, fentanyl, gabapentin, zolpidem",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": "Opioid + gabapentinoid: severe sedation and respiratory depression",
       "evidence": "fentanyl + gabapentin",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 900.0
    },
    {
     "drug": "zolpidem",
     "written": "Ambien",
     "dose": "10 mg qhs",
     "flags": [
      {
       "severity": "moderate",
       "text": "Two or more CNS-active drugs need tapering: taper ONE at a time (finish or pause one taper before starting the next); say which goes first and why",
       "evidence": "4 drugs need tapering",
       "source": "Safety check"
      },
      {
       "severity": "moderate",
       "text": "Zolpidem above the 5 mg geriatric maximum (IR)",
       "evidence": "10 mg/day",
       "source": "Safety check"
      },
      {
       "severity": "high",
       "text": "Z-drug hypnotic: delirium, falls, fractures; minimal sleep benefit",
       "evidence": "zolpidem on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "high",
       "text": ">=3 CNS-active drugs: falls and fractures",
       "evidence": "4 drugs: alprazolam, fentanyl, gabapentin, zolpidem",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 10.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-weak-and-floppy-after-a-back-strain",
  "topic": "Sedation",
  "title": "Weak and floppy after a back strain",
  "text": "80yo M, 68 kg. Strained his back 3 weeks ago. Weak, drowsy, dry mouth. Meds: methocarbamol 750 mg TID, orphenadrine 100 mg BID, tramadol 50 mg TID, finasteride 5 mg daily. Creatinine 1.2 mg/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 80.0,
    "sex": "male",
    "weight": 68.0,
    "conditions": []
   },
   "kidney": {
    "egfr": 61.1,
    "stage": "G2",
    "crcl": 47.2,
    "calculated": true
   },
   "meds": [
    {
     "drug": "methocarbamol",
     "written": "methocarbamol",
     "dose": "750 mg TID",
     "flags": [
      {
       "severity": "high",
       "text": ">=3 CNS-active drugs: falls and fractures",
       "evidence": "3 drugs: methocarbamol, orphenadrine, tramadol",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "moderate",
       "text": "Skeletal muscle relaxant: anticholinergic effects, sedation, fracture risk; poorly tolerated",
       "evidence": "methocarbamol on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 2250.0
    },
    {
     "drug": "orphenadrine",
     "written": "orphenadrine",
     "dose": "100 mg BID",
     "flags": [
      {
       "severity": "high",
       "text": ">=3 CNS-active drugs: falls and fractures",
       "evidence": "3 drugs: methocarbamol, orphenadrine, tramadol",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "moderate",
       "text": "Skeletal muscle relaxant: anticholinergic effects, sedation, fracture risk; poorly tolerated",
       "evidence": "orphenadrine on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 200.0
    },
    {
     "drug": "tramadol",
     "written": "tramadol",
     "dose": "50 mg TID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Opioid with no laxative: start a bowel regimen (PEG and/or senna); this is standard care, not a prescribing cascade",
       "evidence": "no laxative listed",
       "source": "Safety check"
      },
      {
       "severity": "high",
       "text": ">=3 CNS-active drugs: falls and fractures",
       "evidence": "3 drugs: methocarbamol, orphenadrine, tramadol",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 150.0
    },
    {
     "drug": "finasteride",
     "written": "finasteride",
     "dose": "5 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 5.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-nausea-on-a-heart-tablet",
  "topic": "Kidney",
  "title": "Nausea on a heart tablet",
  "text": "84yo F, 49 kg, HF and Afib. Nausea, yellow-tinted vision. Meds: digoxin 0.25 mg daily, furosemide 40 mg daily, apixaban 2.5 mg BID, metoprolol 25 mg BID. Creatinine 1.8 mg/dL, K 3.1 mEq/L, HR 46.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 84.0,
    "sex": "female",
    "weight": 49.0,
    "conditions": [
     "atrial_fibrillation"
    ]
   },
   "kidney": {
    "egfr": 27.4,
    "stage": "G4",
    "crcl": 18.0,
    "calculated": true
   },
   "meds": [
    {
     "drug": "digoxin",
     "written": "digoxin",
     "dose": "0.25 mg daily",
     "flags": [
      {
       "severity": "high",
       "text": "Digoxin with bradycardia: check digoxin level, potassium and ECG; hold if HR < 50-55; reassess need",
       "evidence": "bradycardia reported",
       "source": "Safety check"
      },
      {
       "severity": "moderate",
       "text": "Digoxin 0.25 mg/day: above the Beers ceiling of 0.125 mg/day",
       "evidence": "0.25 mg/day",
       "source": "Safety check"
      },
      {
       "severity": "moderate",
       "text": "Digoxin as first-line for AF/HF; avoid doses >0.125 mg/day",
       "evidence": "digoxin on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 0.25
    },
    {
     "drug": "apixaban",
     "written": "apixaban",
     "dose": "2.5 mg BID",
     "flags": [
      {
       "severity": "low",
       "text": "Apixaban dose in AF: 2.5 mg BID only if AT LEAST TWO of: age >= 80, weight <= 60 kg, serum creatinine >= 1.5 mg/dL (one criterion alone is not enough); this patient meets 3 (age >= 80, weight <= 60 kg, serum creatinine >= 1.5 mg/dL) -> correct dose 2.5 mg BID",
       "evidence": "age 84, weight 49 kg, SCr 1.8",
       "source": "Safety check"
      }
     ],
     "level": "low",
     "taper": false,
     "daily": 5.0
    },
    {
     "drug": "furosemide",
     "written": "furosemide",
     "dose": "40 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 40.0
    },
    {
     "drug": "metoprolol",
     "written": "metoprolol",
     "dose": "25 mg BID",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 50.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-hospice-still-on-every-tablet",
  "topic": "Diabetes",
  "title": "Hospice, still on every tablet",
  "text": "Hospice referral\n90yo F, 41 kg, end-stage dementia, T2DM. Mostly in bed, few bites a day. Meds: metformin 500 mg BID, glimepiride 2 mg daily, simvastatin 40 mg daily, alendronate 70 mg weekly, donepezil 10 mg daily. Creatinine 1.2 mg/dL. Family wants comfort. What still helps her?",
  "draft": null,
  "facts": {
   "patient": {
    "age": 90.0,
    "sex": "female",
    "weight": 41.0,
    "conditions": [
     "dementia",
     "diabetes"
    ]
   },
   "kidney": {
    "egfr": 43.0,
    "stage": "G3b",
    "crcl": 20.2,
    "calculated": true
   },
   "meds": [
    {
     "drug": "glimepiride",
     "written": "glimepiride",
     "dose": "2 mg daily",
     "flags": [
      {
       "severity": "moderate",
       "text": "Sulfonylurea: prolonged hypoglycemia risk; avoid as first- or second-line",
       "evidence": "glimepiride on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 2.0
    },
    {
     "drug": "alendronate",
     "written": "alendronate",
     "dose": "70 mg weekly",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    },
    {
     "drug": "donepezil",
     "written": "donepezil",
     "dose": "10 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    },
    {
     "drug": "metformin",
     "written": "metformin",
     "dose": "500 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 1000.0
    },
    {
     "drug": "simvastatin",
     "written": "simvastatin",
     "dose": "40 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 40.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-dizzy-spell-on-the-golf-course",
  "topic": "Heart",
  "title": "Dizzy spell on the golf course",
  "text": "73yo M, 85 kg, angina, HTN. Orthostatic hypotension, 1 dizzy spell last weekend. Meds: Imdur 60 mg daily, metoprolol 50 mg BID, terazosin 5 mg qhs. BP 96/58. Creatinine 1.1 mg/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 73.0,
    "sex": "male",
    "weight": 85.0,
    "conditions": [
     "ascvd",
     "hypertension"
    ]
   },
   "kidney": {
    "egfr": 70.9,
    "stage": "G2",
    "crcl": 71.9,
    "calculated": true
   },
   "meds": [
    {
     "drug": "terazosin",
     "written": "terazosin",
     "dose": "5 mg qhs",
     "flags": [
      {
       "severity": "moderate",
       "text": "Nonselective peripheral alpha-1 blocker as antihypertensive: orthostatic hypotension (not applied when BPH is a possible indication)",
       "evidence": "terazosin on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 5.0
    },
    {
     "drug": "isosorbide mononitrate",
     "written": "Imdur",
     "dose": "60 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 60.0
    },
    {
     "drug": "metoprolol",
     "written": "metoprolol",
     "dose": "50 mg BID",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 100.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-three-tablets-for-one-bad-back",
  "topic": "Interactions",
  "title": "Three tablets for one bad back",
  "text": "77yo F, 56 kg, back pain, HTN. Dizzy and queasy, 1 fall. Meds: Soma 350 mg TID, tramadol 50 mg TID, Mobic 15 mg daily, lisinopril 10 mg daily. Creatinine 1.5 mg/dL. Each one came from a different clinic.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 77.0,
    "sex": "female",
    "weight": 56.0,
    "conditions": [
     "falls",
     "hypertension"
    ]
   },
   "kidney": {
    "egfr": 35.7,
    "stage": "G3b",
    "crcl": 27.8,
    "calculated": true
   },
   "meds": [
    {
     "drug": "meloxicam",
     "written": "Mobic",
     "dose": "15 mg daily",
     "flags": [
      {
       "severity": "high",
       "text": "NSAID with CrCl <30 (CKD 4+): AKI, further decline",
       "evidence": "meloxicam with CrCl 27.8",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "moderate",
       "text": "Chronic non-COX-selective NSAID: GI bleeding, AKI, hypertension (avoid unless alternatives fail and gastroprotection used)",
       "evidence": "meloxicam on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 15.0
    },
    {
     "drug": "tramadol",
     "written": "tramadol",
     "dose": "50 mg TID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Opioid with no laxative: start a bowel regimen (PEG and/or senna); this is standard care, not a prescribing cascade",
       "evidence": "no laxative listed",
       "source": "Safety check"
      },
      {
       "severity": "high",
       "text": "History of falls/fractures: drug increases fall risk",
       "evidence": "tramadol with falls",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "moderate",
       "text": "Tramadol with CrCl <30: reduce IR dose, avoid ER",
       "evidence": "tramadol with CrCl 27.8",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": true,
     "daily": 150.0
    },
    {
     "drug": "carisoprodol",
     "written": "Soma",
     "dose": "350 mg TID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Skeletal muscle relaxant: anticholinergic effects, sedation, fracture risk; poorly tolerated",
       "evidence": "carisoprodol on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 1050.0
    },
    {
     "drug": "lisinopril",
     "written": "lisinopril",
     "dose": "10 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    }
   ],
   "general": [],
   "cascades": [
    {
     "text": "NSAID -> raised BP -> added antihypertensive (confirm timeline)",
     "drugs": [
      "lisinopril",
      "meloxicam"
     ]
    }
   ],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-fainted-after-dinner",
  "topic": "Falls",
  "title": "Fainted after dinner",
  "text": "82-year-old male, 74 kg, Afib, BPH and hypertension. Syncope after dinner, a few seconds. HR 58, BP 98/54. Meds: Cardura 8 mg qhs, metoprolol 25 mg BID, apixaban 5 mg BID. Creatinine 1.3 mg/dL. No chest pain.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 82.0,
    "sex": "male",
    "weight": 74.0,
    "conditions": [
     "atrial_fibrillation",
     "bph",
     "hypertension",
     "syncope"
    ]
   },
   "kidney": {
    "egfr": 54.8,
    "stage": "G3a",
    "crcl": 45.9,
    "calculated": true
   },
   "meds": [
    {
     "drug": "doxazosin",
     "written": "Cardura",
     "dose": "8 mg qhs",
     "flags": [
      {
       "severity": "moderate",
       "text": "Syncope: orthostatic hypotension or bradycardia risk",
       "evidence": "doxazosin with syncope",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 8.0
    },
    {
     "drug": "apixaban",
     "written": "apixaban",
     "dose": "5 mg BID",
     "flags": [
      {
       "severity": "low",
       "text": "Apixaban dose in AF: 2.5 mg BID only if AT LEAST TWO of: age >= 80, weight <= 60 kg, serum creatinine >= 1.5 mg/dL (one criterion alone is not enough); this patient meets 1 (age >= 80) -> correct dose 5 mg BID",
       "evidence": "age 82, weight 74 kg, SCr 1.3",
       "source": "Safety check"
      }
     ],
     "level": "low",
     "taper": false,
     "daily": 10.0
    },
    {
     "drug": "metoprolol",
     "written": "metoprolol",
     "dose": "25 mg BID",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 50.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-vomited-blood-overnight",
  "topic": "Bleeding",
  "title": "Vomited blood overnight",
  "text": "ED note\n79yo F, 63 kg, DVT last year, hip arthritis. Hematemesis overnight, BP 94/50. Meds: Xarelto 20 mg daily, Mobic 15 mg daily, amlodipine 5 mg daily. Hemoglobin 7.6 g/dL, creatinine 1.3 mg/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 79.0,
    "sex": "female",
    "weight": 63.0,
    "conditions": [
     "gi_bleed"
    ]
   },
   "kidney": {
    "egfr": 41.8,
    "stage": "G3b",
    "crcl": 34.9,
    "calculated": true
   },
   "meds": [
    {
     "drug": "meloxicam",
     "written": "Mobic",
     "dose": "15 mg daily",
     "flags": [
      {
       "severity": "high",
       "text": "No gastroprotection: start a PPI (and stop the NSAID)",
       "evidence": "active GI bleeding",
       "source": "Safety check"
      },
      {
       "severity": "moderate",
       "text": "Chronic non-COX-selective NSAID: GI bleeding, AKI, hypertension (avoid unless alternatives fail and gastroprotection used)",
       "evidence": "meloxicam on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 15.0
    },
    {
     "drug": "rivaroxaban",
     "written": "Xarelto",
     "dose": "20 mg daily",
     "flags": [
      {
       "severity": "high",
       "text": "Active bleeding on an anticoagulant/antiplatelet: do NOT simply continue - hold and urgently weigh bleeding vs. stroke/clot risk with the prescriber; restart decision after the source is controlled",
       "evidence": "bleeding reported, Hb 7.6 g/dL",
       "source": "Safety check"
      },
      {
       "severity": "moderate",
       "text": "Rivaroxaban for long-term AF/VTE: higher major/GI bleeding than safer alternatives (e.g., apixaban)",
       "evidence": "rivaroxaban on medication list",
       "source": "Beers 2023 / renal"
      },
      {
       "severity": "moderate",
       "text": "Rivaroxaban (AF) with CrCl 15-50: reduce dose",
       "evidence": "rivaroxaban with CrCl 34.9",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 20.0
    },
    {
     "drug": "amlodipine",
     "written": "amlodipine",
     "dose": "5 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 5.0
    }
   ],
   "general": [],
   "cascades": [
    {
     "text": "NSAID -> raised BP -> added antihypertensive (confirm timeline)",
     "drugs": [
      "amlodipine",
      "meloxicam"
     ]
    }
   ],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-confused-with-a-bladder-infection",
  "topic": "Confusion",
  "title": "Confused with a bladder infection",
  "text": "85yo F, 51 kg. New confusion, burning urine. Meds: Macrobid 100 mg BID, tolterodine 2 mg BID, metformin 500 mg BID, lisinopril 10 mg daily. Creatinine 2.0 mg/dL. Day 3 of antibiotic and no better.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 85.0,
    "sex": "female",
    "weight": 51.0,
    "conditions": [
     "delirium"
    ]
   },
   "kidney": {
    "egfr": 24.0,
    "stage": "G4",
    "crcl": 16.6,
    "calculated": true
   },
   "meds": [
    {
     "drug": "metformin",
     "written": "metformin",
     "dose": "500 mg BID",
     "flags": [
      {
       "severity": "high",
       "text": "Metformin with eGFR <30: contraindicated (lactic acidosis)",
       "evidence": "metformin with eGFR 24",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 1000.0
    },
    {
     "drug": "nitrofurantoin",
     "written": "Macrobid",
     "dose": "100 mg BID",
     "flags": [
      {
       "severity": "high",
       "text": "Nitrofurantoin with CrCl <30: ineffective, toxicity",
       "evidence": "nitrofurantoin with CrCl 16.6",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 200.0
    },
    {
     "drug": "tolterodine",
     "written": "tolterodine",
     "dose": "2 mg BID",
     "flags": [
      {
       "severity": "high",
       "text": "Delirium / acute confusion: drug can induce or worsen delirium",
       "evidence": "tolterodine with delirium",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 4.0
    },
    {
     "drug": "lisinopril",
     "written": "lisinopril",
     "dose": "10 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 10.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-kidneys-down-since-the-summer",
  "topic": "Kidney",
  "title": "Kidneys down since the summer",
  "text": "Hi,\n73-year-old man, 92 kg. eGFR dropped over the summer, feels OK. GERD, HTN, back pain. Meds: omeprazole 40 mg daily (since 2015), etodolac 400 mg BID, telmisartan 40 mg daily, atorvastatin 20 mg daily. Creatinine 1.7 mg/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 73.0,
    "sex": "male",
    "weight": 92.0,
    "conditions": [
     "hypertension"
    ]
   },
   "kidney": {
    "egfr": 42.0,
    "stage": "G3b",
    "crcl": 50.4,
    "calculated": true
   },
   "meds": [
    {
     "drug": "etodolac",
     "written": "etodolac",
     "dose": "400 mg BID",
     "flags": [
      {
       "severity": "moderate",
       "text": "Chronic non-COX-selective NSAID: GI bleeding, AKI, hypertension (avoid unless alternatives fail and gastroprotection used)",
       "evidence": "etodolac on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 800.0
    },
    {
     "drug": "omeprazole",
     "written": "omeprazole",
     "dose": "40 mg daily (since 2015)",
     "flags": [
      {
       "severity": "low",
       "text": "PPI >8 weeks: C. difficile, bone loss, fractures (unless high-risk indication) - verify duration and indication",
       "evidence": "omeprazole on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "low",
     "taper": false,
     "daily": 40.0
    },
    {
     "drug": "atorvastatin",
     "written": "atorvastatin",
     "dose": "20 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 20.0
    },
    {
     "drug": "telmisartan",
     "written": "telmisartan",
     "dose": "40 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 40.0
    }
   ],
   "general": [],
   "cascades": [
    {
     "text": "NSAID -> raised BP -> added antihypertensive (confirm timeline)",
     "drugs": [
      "etodolac",
      "telmisartan"
     ]
    }
   ],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-refusing-finger-pricks",
  "topic": "Diabetes",
  "title": "Refusing finger pricks",
  "text": "Memory unit\n84yo F, 54 kg, dementia, T2DM. Pushes staff away at every finger prick, 6 a day. Hypoglycemia twice last week. Meds: sliding scale insulin AC, insulin NPH 18 units BID, memantine 10 mg BID. HbA1c 6.4%, creatinine 1.1 mg/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 84.0,
    "sex": "female",
    "weight": 54.0,
    "conditions": [
     "dementia",
     "diabetes",
     "hypoglycemia"
    ]
   },
   "kidney": {
    "egfr": 49.5,
    "stage": "G3a",
    "crcl": 32.5,
    "calculated": true
   },
   "meds": [
    {
     "drug": "insulin nph",
     "written": "insulin NPH",
     "dose": "18 units BID",
     "flags": [
      {
       "severity": "high",
       "text": "Over-treated diabetes: stop the sulfonylurea AND reduce insulin (often 10-20%); older-adult A1c target about 7-8%",
       "evidence": "A1c 6.4%, hypoglycemia reported",
       "source": "Safety check"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 36.0
    },
    {
     "drug": "insulin sliding scale",
     "written": "sliding scale insulin",
     "dose": "",
     "flags": [
      {
       "severity": "high",
       "text": "Over-treated diabetes: stop the sulfonylurea AND reduce insulin (often 10-20%); older-adult A1c target about 7-8%",
       "evidence": "A1c 6.4%, hypoglycemia reported",
       "source": "Safety check"
      },
      {
       "severity": "moderate",
       "text": "Sliding-scale insulin alone: hypoglycemia without benefit",
       "evidence": "insulin sliding scale on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": null
    },
    {
     "drug": "memantine",
     "written": "memantine",
     "dose": "10 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 20.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-leg-cramps-on-walking",
  "topic": "Heart",
  "title": "Leg cramps on walking",
  "text": "76yo M, 70 kg, HFrEF, leg pain on walking. More breathless this month. Meds: Pletal 100 mg BID, carvedilol 12.5 mg BID, Entresto 49/51 mg BID, atorvastatin 40 mg daily. Creatinine 1.3 mg/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 76.0,
    "sex": "male",
    "weight": 70.0,
    "conditions": [
     "heart_failure"
    ]
   },
   "kidney": {
    "egfr": 56.9,
    "stage": "G3a",
    "crcl": 47.9,
    "calculated": true
   },
   "meds": [
    {
     "drug": "cilostazol",
     "written": "Pletal",
     "dose": "100 mg BID",
     "flags": [
      {
       "severity": "high",
       "text": "Heart failure: fluid retention / worsening HF (non-DHP CCB: avoid in HFrEF)",
       "evidence": "cilostazol with heart failure",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 200.0
    },
    {
     "drug": "atorvastatin",
     "written": "atorvastatin",
     "dose": "40 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 40.0
    },
    {
     "drug": "carvedilol",
     "written": "carvedilol",
     "dose": "12.5 mg BID",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 25.0
    },
    {
     "drug": "sacubitril-valsartan",
     "written": "Entresto",
     "dose": "49/51 mg BID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 102.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-discharge-list-that-doesnt-match",
  "topic": "Interactions",
  "title": "Discharge list that doesn't match",
  "text": "Post-discharge check\n81yo M, 75 kg, HF, HTN. HR 47, dizzy. Bottles at home: metoprolol 50 mg BID, atenolol 50 mg daily, lisinopril 10 mg daily, valsartan 80 mg daily, furosemide 40 mg daily. Creatinine 1.5 mg/dL, K 5.3 mEq/L. Hospital letter hasn't arrived.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 81.0,
    "sex": "male",
    "weight": 75.0,
    "conditions": [
     "hypertension"
    ]
   },
   "kidney": {
    "egfr": 46.5,
    "stage": "G3a",
    "crcl": 41.0,
    "calculated": true
   },
   "meds": [
    {
     "drug": "lisinopril",
     "written": "lisinopril",
     "dose": "10 mg daily",
     "flags": [
      {
       "severity": "high",
       "text": ">=2 RAS inhibitors: hyperkalemia, AKI",
       "evidence": "2 drugs: lisinopril, valsartan",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 10.0
    },
    {
     "drug": "valsartan",
     "written": "valsartan",
     "dose": "80 mg daily",
     "flags": [
      {
       "severity": "high",
       "text": ">=2 RAS inhibitors: hyperkalemia, AKI",
       "evidence": "2 drugs: lisinopril, valsartan",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "high",
     "taper": false,
     "daily": 80.0
    },
    {
     "drug": "atenolol",
     "written": "atenolol",
     "dose": "50 mg daily",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 50.0
    },
    {
     "drug": "furosemide",
     "written": "furosemide",
     "dose": "40 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 40.0
    },
    {
     "drug": "metoprolol",
     "written": "metoprolol",
     "dose": "50 mg BID",
     "flags": [],
     "level": "none",
     "taper": true,
     "daily": 100.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-cough-that-wont-go-away",
  "topic": "Heart",
  "title": "Cough that won't go away",
  "text": "78yo F, 59 kg, HTN. Dry cough since the summer, two cough medicines so far. Meds: lisinopril 20 mg daily, benzonatate 100 mg TID, codeine 30 mg qhs, cholecalciferol 1000 IU daily. Creatinine 0.9 mg/dL. Chest film clear. Now constipated too.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 78.0,
    "sex": "female",
    "weight": 59.0,
    "conditions": [
     "constipation",
     "hypertension"
    ]
   },
   "kidney": {
    "egfr": 65.4,
    "stage": "G2",
    "crcl": 48.0,
    "calculated": true
   },
   "meds": [
    {
     "drug": "codeine",
     "written": "codeine",
     "dose": "30 mg qhs",
     "flags": [
      {
       "severity": "moderate",
       "text": "Opioid with no laxative: start a bowel regimen (PEG and/or senna); this is standard care, not a prescribing cascade",
       "evidence": "no laxative listed",
       "source": "Safety check"
      }
     ],
     "level": "moderate",
     "taper": true,
     "daily": 30.0
    },
    {
     "drug": "benzonatate",
     "written": "benzonatate",
     "dose": "100 mg TID",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 300.0
    },
    {
     "drug": "lisinopril",
     "written": "lisinopril",
     "dose": "20 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 20.0
    },
    {
     "drug": "vitamin d",
     "written": "cholecalciferol",
     "dose": "1000 IU daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": null
    }
   ],
   "general": [],
   "cascades": [
    {
     "text": "ACE inhibitor -> dry cough -> antitussive",
     "drugs": [
      "benzonatate",
      "lisinopril"
     ]
    }
   ],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 },
 {
  "id": "case-swollen-calf",
  "topic": "Heart",
  "title": "Swollen calf",
  "text": "88yo F, 47 kg, poor appetite, stroke 2 yrs ago. Left calf swollen and sore since Monday. Started something to help her eat in Nov. Meds: Megace 400 mg daily, clopidogrel 75 mg daily, atorvastatin 40 mg daily. Creatinine 1.0 mg/dL.",
  "draft": null,
  "facts": {
   "patient": {
    "age": 88.0,
    "sex": "female",
    "weight": 47.0,
    "conditions": [
     "ascvd"
    ]
   },
   "kidney": {
    "egfr": 54.2,
    "stage": "G3a",
    "crcl": 28.9,
    "calculated": true
   },
   "meds": [
    {
     "drug": "megestrol",
     "written": "Megace",
     "dose": "400 mg daily",
     "flags": [
      {
       "severity": "moderate",
       "text": "Megestrol / systemic estrogen / testosterone: thrombosis, cardiovascular risk, minimal benefit",
       "evidence": "megestrol on medication list",
       "source": "Beers 2023 / renal"
      }
     ],
     "level": "moderate",
     "taper": false,
     "daily": 400.0
    },
    {
     "drug": "atorvastatin",
     "written": "atorvastatin",
     "dose": "40 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 40.0
    },
    {
     "drug": "clopidogrel",
     "written": "clopidogrel",
     "dose": "75 mg daily",
     "flags": [],
     "level": "none",
     "taper": false,
     "daily": 75.0
    }
   ],
   "general": [],
   "cascades": [],
   "missing": [],
   "stopped": [],
   "read_as": []
  },
  "check": null
 }
];
