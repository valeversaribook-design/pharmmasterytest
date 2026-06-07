// ============================================================
// PHARMMASTERY BONUS — COMPLETE DATA
// ============================================================

const CHECKPOINTS = [
  {
    num: 1,
    title: "CHECKPOINT 1",
    subtitle: "After Part I: The Grammar",
    questions: [
      {
        type: "connection",
        label: "CONNECTION",
        question: "Carvedilol — Without looking it up, identify: drug class, main action, one side effect.",
        answer: "Beta-Blocker (-olol). Blocks beta receptors — slows HR, reduces BP. Side effects: bradycardia, fatigue, masks hypoglycemia in diabetics."
      },
      {
        type: "clinical",
        label: "CLINICAL BRIDGE",
        question: "A patient is prescribed a drug ending in -pril. What do you already know about this drug before reading a single word of its label?",
        answer: "ACE Inhibitor, lowers BP, blocks angiotensin I to II conversion, causes dry cough (bradykinin), raises potassium, contraindicated in pregnancy. All of this — from the suffix alone."
      },
      {
        type: "suffix",
        label: "SUFFIX LINK",
        question: "-olol and -pril — What do they have in common clinically? Name one situation where you would use both together.",
        answer: "Both lower blood pressure through different mechanisms. -olol slows the heart; -pril relaxes vessels. Combined in heart failure and post-MI. Monitor for hypotension and bradycardia."
      }
    ]
  },
  {
    num: 2,
    title: "CHECKPOINT 2",
    subtitle: "After Part II: The Logic (Cardio)",
    questions: [
      {
        type: "connection",
        label: "CONNECTION",
        question: "-statin and -pril combination — A patient is on a -statin and a -pril. What two body systems are being targeted? What is the clinical goal of combining them?",
        answer: "-statin targets cholesterol/liver. -pril targets BP via renin-angiotensin system. Goal: comprehensive cardiovascular risk reduction — lower LDL and lower BP in one plan."
      },
      {
        type: "clinical",
        label: "CLINICAL BRIDGE",
        question: "Amlodipine + Metoprolol — One drug works on vessels. One works on heart rate. Why is this combination used — and what danger must you know?",
        answer: "Amlodipine (DHP) relaxes vessels. Metoprolol (-olol) slows HR. Danger: Non-DHP CCBs (Verapamil, Diltiazem) + -olol = risk of complete AV block. Amlodipine is DHP — safer combination."
      },
      {
        type: "suffix",
        label: "SUFFIX LINK",
        question: "-sartan vs -pril — Both lower blood pressure but through different mechanisms. Name the mechanism of each and one reason a doctor might choose one over the other.",
        answer: "-pril: Blocks ACE enzyme — causes dry cough via bradykinin. -sartan: Blocks angiotensin II receptor directly — no cough. Choose -sartan when patient cannot tolerate -pril cough."
      }
    ]
  },
  {
    num: 3,
    title: "CHECKPOINT 3",
    subtitle: "After Part III: The Brain (CNS)",
    questions: [
      {
        type: "connection",
        label: "CONNECTION",
        question: "-oxetine + -olol interaction — A patient on an antidepressant (-oxetine) is also taking a beta-blocker (-olol) for heart disease. What interaction concern does this raise?",
        answer: "SSRIs (-oxetine) inhibit CYP450 enzymes that metabolize -olol — raising -olol blood levels. Risk: excessive bradycardia and hypotension. Monitor HR and BP closely."
      },
      {
        type: "clinical",
        label: "CLINICAL BRIDGE",
        question: "Benzodiazepine + Beta-Blocker — Both can cause CNS depression and slow vital signs. What do you monitor and why?",
        answer: "Benzodiazepine: CNS and respiratory depression. -olol: slows HR and masks compensatory tachycardia. Monitor: respiratory rate, HR, BP, consciousness. Risk of compounded sedation."
      },
      {
        type: "suffix",
        label: "SUFFIX LINK",
        question: "CNS drugs and respiratory depression — Name one CNS drug class that requires the same vigilance for respiratory depression as -olol requires for bradycardia.",
        answer: "Opioids and benzodiazepines both cause respiratory depression. Monitor respiratory rate and SpO2 — same vigilance as -olol for bradycardia, applied to breathing."
      }
    ]
  },
  {
    num: 4,
    title: "CHECKPOINT 4",
    subtitle: "After Part IV: The Balance (Endocrine)",
    questions: [
      {
        type: "connection",
        label: "CONNECTION",
        question: "-olol masking hypoglycemia in diabetics — A diabetic patient is also on a beta-blocker (-olol). What critical problem can this combination mask — and why is it dangerous?",
        answer: "-olol blocks the sympathetic response to hypoglycemia — masks tachycardia, tremors, and anxiety. Patient may not feel hypoglycemia coming. Only sweating remains as a warning sign."
      },
      {
        type: "clinical",
        label: "CLINICAL BRIDGE",
        question: "-pril in diabetic patient — A diabetic patient with hypertension is prescribed a -pril. What is the dual benefit beyond lowering blood pressure?",
        answer: "-pril lowers BP AND reduces intraglomerular pressure — protecting the kidneys from diabetic nephropathy. Dual benefit: cardiovascular AND renal protection in one drug."
      },
      {
        type: "suffix",
        label: "SUFFIX LINK",
        question: "-pril and glucose control — ACE inhibitors (-pril) protect the kidneys. So does tight glucose control. Connect these two mechanisms — what is the shared clinical goal?",
        answer: "Both protect kidney function through different mechanisms. -pril reduces pressure damage to glomeruli. Tight glucose control reduces glycation damage to renal vessels. Shared goal: preserve kidney function and delay dialysis."
      }
    ]
  },
  {
    num: 5,
    title: "CHECKPOINT 5",
    subtitle: "After Part V: The Shield (Anti-infective)",
    questions: [
      {
        type: "connection",
        label: "CONNECTION",
        question: "-statin + -mycin interaction — A patient on a statin is prescribed a macrolide antibiotic (-mycin). What serious interaction must you know?",
        answer: "Macrolides (-mycin) inhibit CYP3A4 — the enzyme that metabolizes statins. Statin levels rise. Risk: myopathy and in severe cases rhabdomyolysis — muscle breakdown causing acute kidney injury."
      },
      {
        type: "clinical",
        label: "CLINICAL BRIDGE",
        question: "-floxacin + Warfarin — Your patient is on Warfarin and is prescribed a fluoroquinolone (-floxacin). What does this combination do to Warfarin effect — and what do you monitor?",
        answer: "Fluoroquinolones (-floxacin) inhibit Warfarin metabolism and displace it from protein binding — Warfarin effect increases. INR rises above therapeutic range. Monitor INR closely. Risk of serious bleeding."
      },
      {
        type: "suffix",
        label: "SUFFIX LINK",
        question: "-cillin vs -mycin — Name one clinical scenario where you would choose one over the other and why.",
        answer: "Use -cillin for gram-positive infections in non-allergic patients. Use -mycin when patient is penicillin-allergic or for atypical organisms (Mycoplasma, Chlamydia, Legionella)."
      }
    ]
  },
  {
    num: 6,
    title: "CHECKPOINT 6",
    subtitle: "After Part VI: The Breath (Resp + GI)",
    questions: [
      {
        type: "connection",
        label: "CONNECTION",
        question: "-prazole + -pril cough — A patient on a -pril develops a dry cough being treated with a cough suppressant. A -prazole is also on board. What is wrong with this clinical picture?",
        answer: "The cough is a -pril class effect — not a respiratory condition. Treating it with a cough suppressant masks a drug side effect instead of addressing it. Correct action: report to prescriber, consider switching to -sartan."
      },
      {
        type: "clinical",
        label: "CLINICAL BRIDGE",
        question: "-olol in COPD patient — Your COPD patient is on a beta-blocker (-olol) for heart failure. Why is this potentially dangerous — and what do you monitor?",
        answer: "-olol blocks beta-2 receptors in the lungs — causing bronchoconstriction. In COPD this can trigger severe bronchospasm. Monitor: respiratory rate, SpO2, and wheezing."
      },
      {
        type: "suffix",
        label: "SUFFIX LINK",
        question: "-prazole reducing -cycline absorption — PPIs (-prazole) raise gastric pH. Tetracyclines (-cycline) require an acidic environment. What is the clinical implication?",
        answer: "PPIs raise pH — reducing Tetracycline bioavailability. Clinical implication: separate administration times or consider an alternative antibiotic class."
      }
    ]
  },
  {
    num: 7,
    title: "CHECKPOINT 7",
    subtitle: "After Part VII: The Rescue (Emergency)",
    questions: [
      {
        type: "connection",
        label: "CONNECTION",
        question: "-olol blocking epinephrine in emergency — In a cardiac emergency, epinephrine is given. The patient is on a beta-blocker (-olol). What effect does the -olol have on the epinephrine response?",
        answer: "-olol occupies and blocks beta receptors. Epinephrine works through beta receptors to raise HR and BP in emergencies. With receptors blocked, epinephrine response is significantly reduced. Higher doses or alternative treatment (Glucagon) may be needed."
      },
      {
        type: "clinical",
        label: "CLINICAL BRIDGE",
        question: "Multiple drug interaction scenario — Your emergency patient has received: a -pril, a -olol, a benzodiazepine, and a -cillin. Identify one potential interaction between any two and explain the clinical risk.",
        answer: "-pril + -olol: additive hypotension and bradycardia — monitor hemodynamics. Benzodiazepine + -olol: compounded CNS and cardiovascular depression — monitor consciousness, respiratory rate, and HR."
      },
      {
        type: "suffix",
        label: "SUFFIX LINK",
        question: "Free reasoning — your choice. Pick any two suffixes from different parts of the book and explain how they connect in a real clinical scenario. There is no single correct answer — only a reasoned one.",
        answer: "Open answer. A correct response connects two suffixes from different Parts with logical clinical reasoning demonstrating the suffix system has been fully internalized. Examples: -statin + -mycin (CYP interaction); -pril + -cycline (pH/absorption); -olol + -prazole (COPD patient on PPI)."
      }
    ]
  }
];

const SCENARIOS = [
  {
    num: 1,
    category: "CARDIOVASCULAR",
    patient: "Mrs. Patterson, 68",
    tag: "Lisinopril + Dry Cough",
    situation: "Mrs. Patterson is on Lisinopril 10mg once daily. On day 3 she reports a persistent dry cough and asks if she should stop the medication.",
    questions: [
      "Explain why the cough is happening — connect it to the drug class mechanism.",
      "Tell Mrs. Patterson whether she should stop the medication or not, and why.",
      "Suggest what drug class could replace Lisinopril if the cough becomes intolerable — and name the suffix."
    ],
    answers: [
      "The cough is caused by bradykinin accumulation — a class effect of all ACE Inhibitors (-pril). The ACE enzyme also degrades bradykinin; when blocked, bradykinin builds up in the lungs and irritates airways.",
      "Do NOT stop without speaking to the doctor. The medication is controlling BP and protecting kidneys. Stopping abruptly without guidance is dangerous. Correct action: report the cough to the prescriber.",
      "ARBs (-sartan). They block the angiotensin II receptor directly — same BP reduction, no bradykinin effect, no cough. Examples: Losartan, Valsartan."
    ]
  },
  {
    num: 2,
    category: "CARDIOVASCULAR II",
    patient: "Mr. Chen, 54",
    tag: "Metoprolol + HR 54 bpm",
    situation: "Mr. Chen has heart failure and is on Metoprolol 25mg twice daily. Morning assessment: HR 54 bpm. He is alert and has no complaints.",
    questions: [
      "What do you do and why?",
      "What is the specific threshold that guides your decision?",
      "Who do you notify and what do you document?"
    ],
    answers: [
      "Hold the Metoprolol. Do not administer. The -olol rule: hold if HR below 60 bpm. Even if the patient feels well, administering risks further bradycardia and hemodynamic compromise.",
      "Heart rate below 60 bpm = hold. This applies to every beta-blocker in the -olol class.",
      "Notify the prescribing physician immediately. Document: HR reading, time of assessment, decision to hold, time prescriber was notified. Await further orders."
    ]
  },
  {
    num: 3,
    category: "CNS",
    patient: "Sarah, 32",
    tag: "Fluoxetine + No improvement at 3 weeks",
    situation: "Sarah has been on Fluoxetine (-oxetine) for depression for 3 weeks. She reports more anxiety and no improvement. She wants to stop immediately.",
    questions: [
      "Explain why she has not seen improvement yet.",
      "Explain the risk of stopping abruptly.",
      "What do you tell her about the early anxiety?"
    ],
    answers: [
      "SSRIs require 2 to 6 weeks to reach therapeutic effect. Three weeks is within the normal timeframe. The drug needs time to build sufficient serotonin levels.",
      "Abrupt discontinuation causes discontinuation syndrome: dizziness, nausea, flu-like symptoms, brain zaps. Must be tapered gradually under medical supervision.",
      "Increased anxiety in the first 1 to 2 weeks is a known and expected side effect at initiation. It is temporary and typically resolves as the therapeutic effect builds."
    ]
  },
  {
    num: 4,
    category: "ENDOCRINE",
    patient: "Mr. Rivera, 61",
    tag: "Diabetic on Metoprolol + Hypoglycemia",
    situation: "Mr. Rivera is a diabetic on Metoprolol for hypertension. During your shift he becomes confused, diaphoretic, and shaky. Blood glucose: 48 mg/dL.",
    questions: [
      "Identify what is happening and treat it.",
      "Explain the specific danger the -olol class creates in this situation.",
      "What warning symptom is being masked — and why?"
    ],
    answers: [
      "Hypoglycemia. Treat immediately: 15g fast-acting carbohydrates if conscious. IV dextrose or glucagon if unconscious. Recheck glucose in 15 minutes.",
      "Beta-blockers block the sympathetic response to hypoglycemia — masking tachycardia, tremors, and anxiety. The patient may not feel the drop coming.",
      "Tachycardia is the primary warning sign blocked by -olol. Sweating is the ONLY sympathetic symptom NOT masked — it remains as the one visible warning sign."
    ]
  },
  {
    num: 5,
    category: "ANTI-INFECTIVE",
    patient: "Mrs. Thompson, 45",
    tag: "Azithromycin + Warfarin + INR 4.8",
    situation: "Mrs. Thompson is on Warfarin (therapeutic range 2.0–3.0) and starts Azithromycin for a respiratory infection. Day 3: INR 4.8.",
    questions: [
      "Explain what happened to her INR and why.",
      "What is the clinical risk at INR 4.8?",
      "What do you monitor and report?"
    ],
    answers: [
      "Azithromycin (-mycin) inhibits CYP450 enzymes that metabolize Warfarin. Warfarin accumulates — anticoagulant effect increases significantly. INR rises above therapeutic range.",
      "At INR 4.8 the blood is significantly over-anticoagulated. Risk of serious spontaneous bleeding: intracranial hemorrhage, GI bleeding, excessive bruising.",
      "Monitor for bleeding signs: blood in urine or stool, unusual bruising, headache, confusion. Report INR 4.8 to prescriber immediately. Expect orders to hold Warfarin, possibly administer Vitamin K."
    ]
  },
  {
    num: 6,
    category: "RESPIRATORY",
    patient: "Mr. Douglas, 72",
    tag: "COPD + Heart Failure + Beta-Blocker",
    situation: "Mr. Douglas has COPD and was diagnosed with heart failure. His cardiologist wants to start a beta-blocker. His pulmonologist is concerned.",
    questions: [
      "Why is the pulmonologist concerned?",
      "Is there a safer beta-blocker in this situation?",
      "What do you monitor if the -olol is started?"
    ],
    answers: [
      "Beta-blockers (-olol) block beta-2 receptors in bronchial smooth muscle — causing bronchoconstriction. In COPD airways are already compromised. This can trigger severe bronchospasm.",
      "Yes: Metoprolol or Bisoprolol — cardioselective beta-1 blockers. They preferentially block beta-1 in the heart with less effect on beta-2 in the lungs. Use at lowest effective dose.",
      "Respiratory rate, SpO2, presence of wheezing or increased breathlessness. Any worsening respiratory symptoms must be reported to the prescriber immediately."
    ]
  },
  {
    num: 7,
    category: "EMERGENCY",
    patient: "Emergency Department",
    tag: "Anaphylaxis + Atenolol (-olol)",
    situation: "A 58-year-old male is in anaphylactic shock. Epinephrine is ordered. Medication list shows daily Atenolol (-olol) for hypertension.",
    questions: [
      "Why may epinephrine have a reduced effect in this patient?",
      "What is the specific mechanism behind this interaction?",
      "What alternative treatment should the team be prepared for?"
    ],
    answers: [
      "Atenolol occupies and blocks beta receptors. Epinephrine works by stimulating beta-1 and beta-2 receptors to raise HR, BP, and cause bronchodilation. With receptors blocked, epinephrine cannot bind effectively.",
      "Competitive receptor blockade. Atenolol and epinephrine compete for the same beta receptors. In the presence of a beta-blocker, much higher doses may be needed — and response may still be inadequate.",
      "Glucagon — stimulates the heart through a non-beta receptor pathway, bypassing the blockade. Drug of choice when epinephrine fails in a patient on beta-blockers."
    ]
  }
];

const DECODER_DRUGS = [
  {
    num: 1, name: "Nebivolol", suffix: "-olol",
    fields: ["Drug class", "Main mechanism", "Most important side effect", "Clinical note"],
    answers: [
      "Beta-Blocker",
      "Blocks beta-1 receptors — slows HR, reduces contractility and BP",
      "Bradycardia — Hold if HR below 60",
      "Never stop abruptly — taper to avoid rebound hypertension. Also has vasodilatory properties via NO release."
    ],
    tagClass: "olol"
  },
  {
    num: 2, name: "Perindopril", suffix: "-pril",
    fields: ["Drug class", "Main mechanism", "Most important side effect", "Clinical note"],
    answers: [
      "ACE Inhibitor",
      "Blocks ACE enzyme — prevents angiotensin I to II conversion — vessels relax, BP drops, kidneys protected",
      "Dry cough — bradykinin accumulation (class effect, present in every -pril)",
      "Contraindicated in pregnancy. Monitor potassium — hyperkalemia risk."
    ],
    tagClass: "pril"
  },
  {
    num: 3, name: "Fluvastatin", suffix: "-statin",
    fields: ["Drug class", "Main mechanism", "Most important side effect", "Clinical note"],
    answers: [
      "Statin",
      "Blocks HMG-CoA reductase in liver — reduces LDL cholesterol production",
      "Myopathy — muscle pain and weakness. Severe cases: rhabdomyolysis",
      "Monitor liver enzymes and muscle symptoms. Risk increases significantly with macrolide antibiotics (-mycin)."
    ],
    tagClass: "statin"
  },
  {
    num: 4, name: "Irbesartan", suffix: "-sartan",
    fields: ["Drug class", "Main mechanism", "Most important side effect", "Clinical note"],
    answers: [
      "ARB — Angiotensin Receptor Blocker",
      "Blocks angiotensin II receptor directly — vessels relax, BP drops, kidneys protected",
      "Hyperkalemia",
      "First choice when patient cannot tolerate -pril cough. Contraindicated in pregnancy."
    ],
    tagClass: "sartan"
  },
  {
    num: 5, name: "Felodipine", suffix: "-dipine",
    fields: ["Drug class", "Main mechanism", "Most important side effect", "Clinical note"],
    answers: [
      "Calcium Channel Blocker — Dihydropyridine (DHP)",
      "Blocks calcium channels in vascular smooth muscle — vasodilation — BP drops",
      "Peripheral edema, flushing, headache (FLUSH mnemonic)",
      "DHP acts on vessels, not HR. Never combine Non-DHP CCBs with -olol — risk of complete AV block."
    ],
    tagClass: "dipine"
  },
  {
    num: 6, name: "Clarithromycin", suffix: "-mycin",
    fields: ["Drug class", "Main mechanism", "Most important side effect", "Clinical note"],
    answers: [
      "Macrolide antibiotic",
      "Binds to 50S ribosomal subunit — inhibits bacterial protein synthesis — bacteriostatic",
      "QT prolongation — risk of arrhythmia",
      "Inhibits CYP3A4 — raises levels of statins, warfarin, and other drugs. Monitor interactions closely."
    ],
    tagClass: "mycin"
  },
  {
    num: 7, name: "Levofloxacin", suffix: "-floxacin",
    fields: ["Drug class", "Main mechanism", "Most important side effect", "Clinical note"],
    answers: [
      "Fluoroquinolone antibiotic",
      "Inhibits DNA gyrase and topoisomerase IV — prevents bacterial DNA replication — bactericidal",
      "Tendon rupture. QT prolongation.",
      "BLACK BOX WARNING: tendinitis, tendon rupture, peripheral neuropathy. Use with caution in elderly and patients on corticosteroids."
    ],
    tagClass: "floxacin"
  },
  {
    num: 8, name: "Pantoprazole", suffix: "-prazole",
    fields: ["Drug class", "Main mechanism", "Most important side effect", "Clinical note"],
    answers: [
      "Proton Pump Inhibitor (PPI)",
      "Irreversibly blocks H+/K+ ATPase pump in gastric parietal cells — reduces acid production",
      "Long-term: hypomagnesemia, C. difficile risk, reduced calcium absorption",
      "Reduces absorption of drugs requiring acidic environment — including -cycline antibiotics. Separate administration times."
    ],
    tagClass: "prazole"
  },
  {
    num: 9, name: "Paroxetine", suffix: "-oxetine",
    fields: ["Drug class", "Main mechanism", "Most important side effect", "Clinical note"],
    answers: [
      "SSRI — Selective Serotonin Reuptake Inhibitor",
      "Blocks serotonin reuptake in synaptic cleft — increases serotonin availability",
      "Serotonin syndrome when combined with other serotonergic drugs",
      "Do not stop abruptly — taper. Full therapeutic effect takes 2 to 6 weeks. Monitor for suicidal ideation in first weeks."
    ],
    tagClass: "oxetine"
  },
  {
    num: 10, name: "Dalteparin", suffix: "-parin",
    fields: ["Drug class", "Main mechanism", "Most important side effect", "Clinical note"],
    answers: [
      "Low Molecular Weight Heparin (LMWH) — Anticoagulant",
      "Enhances antithrombin III activity — inhibits Factor Xa — prevents clot formation",
      "Bleeding — monitor for signs of hemorrhage",
      "Does not require routine INR monitoring. Antidote: Protamine Sulfate (partial reversal only)."
    ],
    tagClass: "parin"
  }
];

const EXAM_QUESTIONS = [
  // NCLEX (Q1-10)
  {
    num: 1, section: "nclex",
    question: "A nurse is preparing to administer Metoprolol 25mg to a patient with heart failure. The patient's heart rate is 56 bpm. What is the nurse's priority action?",
    options: [
      "Administer the medication as ordered",
      "Hold the medication and notify the prescriber",
      "Administer half the dose and reassess",
      "Ask the patient if they feel dizzy before administering"
    ],
    correct: 1,
    topic: "Beta-blocker hold criteria",
    module: "Module 2.1 — The -Olol Family"
  },
  {
    num: 2, section: "nclex",
    question: "A patient on Lisinopril for hypertension calls the clinic reporting a dry, persistent cough for two weeks. The nurse's best response is:",
    options: [
      "Tell the patient the cough will resolve on its own",
      "Instruct the patient to stop Lisinopril immediately",
      "Document the symptom and notify the prescriber for possible medication change",
      "Recommend an over-the-counter cough suppressant"
    ],
    correct: 2,
    topic: "ACE Inhibitor dry cough",
    module: "Module 2.2 — The -Pril Family"
  },
  {
    num: 3, section: "nclex",
    question: "A nurse is teaching a patient newly prescribed Atorvastatin. Which statement by the patient indicates understanding of the medication?",
    options: [
      "I should take this medication only when my cholesterol feels high",
      "I will report any unexplained muscle pain or weakness to my doctor",
      "I can stop taking this once my cholesterol numbers improve",
      "I should avoid taking this medication with food"
    ],
    correct: 1,
    topic: "Statin patient education",
    module: "Module 2.5 — The -Statin Family"
  },
  {
    num: 4, section: "nclex",
    question: "A patient with type 2 diabetes is on Metoprolol for hypertension. The nurse understands that this combination requires close monitoring because the beta-blocker may:",
    options: [
      "Increase blood glucose levels significantly",
      "Mask the tachycardia that warns of hypoglycemia",
      "Prevent insulin from working effectively",
      "Cause hyperglycemia by blocking insulin receptors"
    ],
    correct: 1,
    topic: "-olol masking hypoglycemia",
    module: "Module 2.1 + Module 4.1"
  },
  {
    num: 5, section: "nclex",
    question: "A patient is prescribed Warfarin and is started on Azithromycin for a respiratory infection. The nurse anticipates which laboratory finding?",
    options: [
      "Decreased INR due to antibiotic interference",
      "Increased INR due to reduced Warfarin metabolism",
      "No change in INR — antibiotics do not affect Warfarin",
      "Decreased platelet count due to drug interaction"
    ],
    correct: 1,
    topic: "Macrolide + Warfarin",
    module: "Module 5.2 — Macrolides"
  },
  {
    num: 6, section: "nclex",
    question: "A COPD patient is prescribed Metoprolol for newly diagnosed heart failure. The nurse's priority assessment is:",
    options: [
      "Blood glucose levels",
      "Liver function tests",
      "Respiratory rate, oxygen saturation, and presence of wheezing",
      "Urinary output"
    ],
    correct: 2,
    topic: "-olol in COPD",
    module: "Module 2.1 + Module 6.1"
  },
  {
    num: 7, section: "nclex",
    question: "A patient on Fluoxetine for depression tells the nurse after two weeks: 'This medication is not working — I feel more anxious than before.' The nurse's best response is:",
    options: [
      "I will notify your doctor to increase the dose immediately",
      "You should stop the medication and try a different approach",
      "Increased anxiety in the first weeks is expected — the full effect takes 2 to 6 weeks",
      "This means the medication is not right for you"
    ],
    correct: 2,
    topic: "SSRI onset + early side effects",
    module: "Module 3.2 — Antidepressants"
  },
  {
    num: 8, section: "nclex",
    question: "A nurse is administering Heparin infusion. Which assessment finding requires immediate intervention?",
    options: [
      "Heart rate of 72 bpm",
      "Blood pressure of 118/76 mmHg",
      "Blood in urine and prolonged bleeding from IV site",
      "Mild headache reported by the patient"
    ],
    correct: 2,
    topic: "Heparin bleeding assessment",
    module: "Module 2.4 — Anticoagulants"
  },
  {
    num: 9, section: "nclex",
    question: "A patient taking Amlodipine (-dipine) reports swollen ankles. The nurse understands this is:",
    options: [
      "A sign of worsening heart failure requiring immediate hospitalization",
      "A known class effect of dihydropyridine calcium channel blockers",
      "An allergic reaction requiring discontinuation",
      "A sign of renal failure caused by the medication"
    ],
    correct: 1,
    topic: "CCB peripheral edema",
    module: "Module 2.3 — Channel Blockers"
  },
  {
    num: 10, section: "nclex",
    question: "A patient on long-term Omeprazole (-prazole) therapy asks why they need a magnesium supplement. The nurse's best explanation is:",
    options: [
      "Omeprazole increases magnesium absorption and you need to balance it",
      "Long-term PPI use can reduce magnesium absorption leading to hypomagnesemia",
      "Magnesium helps Omeprazole work more effectively",
      "This is a precaution against kidney stones"
    ],
    correct: 1,
    topic: "Long-term PPI risks",
    module: "Module 6.2 — GI Drugs"
  },
  // PTCB (Q11-20)
  {
    num: 11, section: "ptcb",
    question: "A patient presents a prescription for Simvastatin. They are also taking Clarithromycin (-mycin) for an infection. The pharmacy technician should:",
    options: [
      "Dispense both medications without concern",
      "Flag the interaction — Clarithromycin inhibits Simvastatin metabolism increasing risk of myopathy",
      "Substitute Clarithromycin with a penicillin automatically",
      "Reduce the Simvastatin dose by half without consulting the pharmacist"
    ],
    correct: 1,
    topic: "Statin + Macrolide interaction",
    module: "Module 5.2 + Module 2.5"
  },
  {
    num: 12, section: "ptcb",
    question: "A patient asks what drug class Losartan belongs to. The correct answer is:",
    options: [
      "ACE Inhibitor",
      "Beta-Blocker",
      "Angiotensin Receptor Blocker",
      "Calcium Channel Blocker"
    ],
    correct: 2,
    topic: "-sartan classification",
    module: "Module 2.2 — ARBs"
  },
  {
    num: 13, section: "ptcb",
    question: "Which suffix correctly identifies a Proton Pump Inhibitor?",
    options: ["-olol", "-prazole", "-sartan", "-dipine"],
    correct: 1,
    topic: "-prazole identification",
    module: "Module 1.1 — The Suffix Map"
  },
  {
    num: 14, section: "ptcb",
    question: "A patient on Warfarin is prescribed Levofloxacin (-floxacin). The pharmacist should counsel the patient to:",
    options: [
      "Take both medications at the same time for convenience",
      "Expect no changes in bleeding risk",
      "Monitor for signs of increased bleeding and have INR checked",
      "Stop Warfarin for the duration of the antibiotic course"
    ],
    correct: 2,
    topic: "Fluoroquinolone + Warfarin",
    module: "Module 5.3 — Fluoroquinolones"
  },
  {
    num: 15, section: "ptcb",
    question: "Which of the following is a known Black Box Warning for fluoroquinolones (-floxacin)?",
    options: [
      "Dry cough and hyperkalemia",
      "Tendon rupture and peripheral neuropathy",
      "Rhabdomyolysis and liver failure",
      "Bradycardia and AV block"
    ],
    correct: 1,
    topic: "Fluoroquinolone BBW",
    module: "Module 5.3 — Fluoroquinolones"
  },
  {
    num: 16, section: "ptcb",
    question: "A patient picking up Doxycycline (-cycline) mentions they also take Omeprazole (-prazole) daily. The pharmacy technician should flag this because:",
    options: [
      "PPIs increase Doxycycline toxicity significantly",
      "PPIs raise gastric pH reducing Tetracycline absorption",
      "The combination causes severe cardiac arrhythmias",
      "There is no clinically significant interaction"
    ],
    correct: 1,
    topic: "PPI + Tetracycline absorption",
    module: "Module 6.2 + Module 5.1"
  },
  {
    num: 17, section: "ptcb",
    question: "Which drug class is associated with the mnemonic FLUSH for side effects?",
    options: [
      "Beta-Blockers",
      "ACE Inhibitors",
      "Calcium Channel Blockers — Dihydropyridines",
      "Statins"
    ],
    correct: 2,
    topic: "FLUSH mnemonic",
    module: "Module 2.3 — Channel Blockers"
  },
  {
    num: 18, section: "ptcb",
    question: "A patient asks why their doctor switched them from Lisinopril to Valsartan. The most likely reason is:",
    options: [
      "Valsartan is more effective at lowering blood pressure",
      "The patient developed a dry cough on Lisinopril — a class effect of ACE Inhibitors",
      "Lisinopril is contraindicated in hypertension",
      "Valsartan has fewer drug interactions"
    ],
    correct: 1,
    topic: "-pril to -sartan switch",
    module: "Module 2.2"
  },
  {
    num: 19, section: "ptcb",
    question: "Which antidote is used for Heparin (-parin) overdose?",
    options: ["Vitamin K", "Flumazenil", "Protamine Sulfate", "Naloxone"],
    correct: 2,
    topic: "Heparin antidote",
    module: "Module 2.4 — Anticoagulants"
  },
  {
    num: 20, section: "ptcb",
    question: "A patient on a statin reports severe muscle pain and dark urine. The pharmacy technician's priority action is:",
    options: [
      "Reassure the patient that muscle pain is a minor and expected side effect",
      "Recommend the patient take the statin with food to reduce symptoms",
      "Flag the case immediately for pharmacist review — possible rhabdomyolysis",
      "Suggest the patient reduce their dose temporarily"
    ],
    correct: 2,
    topic: "Statin rhabdomyolysis",
    module: "Module 2.5 — The -Statin Family"
  },
  // USMLE (Q21-25)
  {
    num: 21, section: "usmle",
    question: "A 62-year-old man with hypertension, type 2 diabetes, and stage 3 CKD presents for medication review. BP is 148/92 mmHg and urine albumin-to-creatinine ratio is elevated. Which medication would provide the most benefit for both his blood pressure and renal protection?",
    options: [
      "Add a beta-blocker (-olol)",
      "Add an ACE Inhibitor (-pril)",
      "Increase the Amlodipine dose",
      "Add a loop diuretic",
      "Add a statin (-statin)"
    ],
    correct: 1,
    topic: "ACE Inhibitor + diabetic nephropathy",
    module: "Module 2.2 + Module 4.1"
  },
  {
    num: 22, section: "usmle",
    question: "A 45-year-old woman with atrial fibrillation on Warfarin is started on Trimethoprim-Sulfamethoxazole for a skin infection. Three days later her INR is 6.2 with no active bleeding. What is the most appropriate next step?",
    options: [
      "Administer fresh frozen plasma immediately",
      "Hold Warfarin, administer Vitamin K orally, recheck INR in 24 hours",
      "Continue Warfarin at the same dose and recheck INR in one week",
      "Stop both Warfarin and the antibiotic immediately",
      "Administer Protamine Sulfate to reverse anticoagulation"
    ],
    correct: 1,
    topic: "Warfarin supratherapeutic INR",
    module: "Module 2.4 — Anticoagulants"
  },
  {
    num: 23, section: "usmle",
    question: "A 58-year-old man with heart failure (EF 35%) and COPD is being considered for beta-blocker therapy. Which statement is most accurate?",
    options: [
      "Beta-blockers are absolutely contraindicated in all COPD patients and should never be used",
      "A cardioselective beta-1 blocker at low dose can be used with close respiratory monitoring",
      "Non-selective beta-blockers are preferred in heart failure regardless of COPD",
      "Beta-blockers will improve his COPD by reducing cardiac workload",
      "Beta-blockers should be started at high dose to achieve rapid heart failure benefit"
    ],
    correct: 1,
    topic: "Cardioselective -olol in COPD",
    module: "Module 2.1 + Module 6.1"
  },
  {
    num: 24, section: "usmle",
    question: "A 29-year-old woman on Sertraline for 6 weeks has Tramadol added for chronic back pain. Two days later she presents with agitation, diaphoresis, hyperthermia, tremor, and hyperreflexia. What is the most likely diagnosis and mechanism?",
    options: [
      "Neuroleptic malignant syndrome — dopamine receptor blockade",
      "Serotonin syndrome — excess serotonergic activity from drug combination",
      "Anticholinergic toxicity — muscarinic receptor blockade",
      "Opioid toxicity — mu receptor overstimulation",
      "Sympathomimetic toxicity — excess catecholamine release"
    ],
    correct: 1,
    topic: "Serotonin syndrome",
    module: "Module 3.2 — Antidepressants"
  },
  {
    num: 25, section: "usmle",
    question: "A 71-year-old man on Atenolol (-olol) for hypertension is in anaphylactic shock after a bee sting. Two doses of epinephrine have produced minimal response. BP 70/40 mmHg, HR 48 bpm. What is the most appropriate next intervention?",
    options: [
      "Administer a third dose of epinephrine at standard dose",
      "Administer IV Glucagon — bypasses beta-receptor blockade via alternative pathway",
      "Administer IV Atropine only and observe response",
      "Administer IV Diphenhydramine as primary treatment",
      "Perform immediate cardioversion for the bradycardia"
    ],
    correct: 1,
    topic: "Glucagon in -olol anaphylaxis",
    module: "Module 2.1 + Module 7.1"
  }
];

const WEAK_SPOT_DATA = {
  nclex: [
    { q: "Q1", topic: "Beta-blocker hold criteria", note: "Not confident with -olol class rules", module: "Module 2.1 — The -Olol Family" },
    { q: "Q2", topic: "ACE Inhibitor dry cough", note: "Not confident with -pril side effects and counseling", module: "Module 2.2 — The -Pril Family" },
    { q: "Q3", topic: "Statin patient education", note: "Not confident with -statin monitoring", module: "Module 2.5 — The -Statin Family" },
    { q: "Q4", topic: "-olol masking hypoglycemia", note: "Not confident with -olol + diabetic patient", module: "Module 2.1 + Module 4.1" },
    { q: "Q5", topic: "Macrolide + Warfarin", note: "Not confident with -mycin drug interactions", module: "Module 5.2 — Macrolides" },
    { q: "Q6", topic: "-olol in COPD", note: "Not confident with -olol respiratory risks", module: "Module 2.1 + Module 6.1" },
    { q: "Q7", topic: "SSRI onset + early side effects", note: "Not confident with -oxetine class behavior", module: "Module 3.2 — Antidepressants" },
    { q: "Q8", topic: "Heparin bleeding assessment", note: "Not confident with -parin monitoring", module: "Module 2.4 — Anticoagulants" },
    { q: "Q9", topic: "CCB peripheral edema", note: "Not confident with -dipine class effects", module: "Module 2.3 — Channel Blockers" },
    { q: "Q10", topic: "Long-term PPI risks", note: "Not confident with -prazole long-term risks", module: "Module 6.2 — GI Drugs" }
  ],
  ptcb: [
    { q: "Q11", topic: "Statin + Macrolide interaction", note: "Not confident with CYP450 interactions", module: "Module 5.2 + Module 2.5" },
    { q: "Q12", topic: "-sartan classification", note: "Not confident with ARB suffix recognition", module: "Module 2.2 — ARBs" },
    { q: "Q13", topic: "-prazole identification", note: "Not confident with PPI suffix recognition", module: "Module 1.1 — The Suffix Map" },
    { q: "Q14", topic: "Fluoroquinolone + Warfarin", note: "Not confident with -floxacin interactions", module: "Module 5.3 — Fluoroquinolones" },
    { q: "Q15", topic: "Fluoroquinolone BBW", note: "Not confident with -floxacin Black Box Warning", module: "Module 5.3 — Fluoroquinolones" },
    { q: "Q16", topic: "PPI + Tetracycline absorption", note: "Not confident with -prazole + -cycline interaction", module: "Module 6.2 + Module 5.1" },
    { q: "Q17", topic: "FLUSH mnemonic", note: "Not confident with -dipine side effect pattern", module: "Module 2.3 — Channel Blockers" },
    { q: "Q18", topic: "-pril to -sartan switch", note: "Not confident with ACE Inhibitor vs ARB distinction", module: "Module 2.2" },
    { q: "Q19", topic: "Heparin antidote", note: "Not confident with anticoagulant reversal agents", module: "Module 2.4 — Anticoagulants" },
    { q: "Q20", topic: "Statin rhabdomyolysis", note: "Not confident with -statin serious adverse effects", module: "Module 2.5 — The -Statin Family" }
  ],
  usmle: [
    { q: "Q21", topic: "ACE Inhibitor + diabetic nephropathy", note: "Not confident with -pril renal protection", module: "Module 2.2 + Module 4.1" },
    { q: "Q22", topic: "Warfarin supratherapeutic INR", note: "Not confident with anticoagulant reversal", module: "Module 2.4 — Anticoagulants" },
    { q: "Q23", topic: "Cardioselective -olol in COPD", note: "Not confident with -olol selectivity", module: "Module 2.1 + Module 6.1" },
    { q: "Q24", topic: "Serotonin syndrome", note: "Not confident with SSRI interactions", module: "Module 3.2 — Antidepressants" },
    { q: "Q25", topic: "Glucagon in -olol anaphylaxis", note: "Not confident with -olol emergency management", module: "Module 2.1 + Module 7.1" }
  ]
};
