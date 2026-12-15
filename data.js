/* ============================================================================
 * BIO PULSE — Form 3 Biology Term 1 Data Bank (Topics 2–5)
 * 100% aligned with Class Notes Booklet (Bio 1 t1) & Graded Tests/Worksheets (Bio 2 t1)
 * ============================================================================ */

window.BIO_DATA = {
  TOPICS: {
    t2: { name: "T2: Studying Biology", short: "T2 · Studying Bio" },
    t3: { name: "T3: Use of Microscope", short: "T3 · Microscope" },
    t4: { name: "T4: Cell Structure", short: "T4 · Cells" },
    t5: { name: "T5: Transport in Humans", short: "T5 · Transport" }
  },

  /* ==================== MODE 1: 44 RECALL ARENA QUESTIONS ==================== */
  ARENA_QUESTIONS: [
    // --- TOPIC 2: STUDYING BIOLOGY (11) ---
    {
      id: "t2_01", topic: "t2",
      prompt: "Which branch of biology is specifically the study of heredity?",
      choices: ["Ecology", "Genetics", "Zoology", "Microbiology"],
      answer: 1,
      explain: "Genetics is the study of heredity (how traits pass from parents to offspring).",
      lesmis: "Think of Cosette inheriting Fantine's grace — traits passed across generations."
    },
    {
      id: "t2_02", topic: "t2",
      prompt: "Which branch of biology studies the relationships between organisms and their environment?",
      choices: ["Botany", "Microbiology", "Ecology", "Genetics"],
      answer: 2,
      explain: "Ecology studies the relationships between organisms and their environment."
    },
    {
      id: "t2_03", topic: "t2",
      prompt: "Which of the following is NOT an example of excretion in humans?",
      choices: [
        "Removal of undigested waste (faeces)",
        "Breathing out carbon dioxide",
        "Sweating",
        "Getting rid of urine from the body"
      ],
      answer: 0,
      explain: "Excretion removes metabolic wastes produced INSIDE cells (CO₂, sweat, urine). Undigested waste (faeces) was never made inside cells — that is egestion!",
      lesmis: "Don't let Thénardier shortchange you by passing off undigested faeces as excretion!"
    },
    {
      id: "t2_04", topic: "t2",
      prompt: "When a puffer fish sees an enemy, it swallows water to become bigger, then spits it out and shrinks back once safe. Which characteristic of organisms is shown?",
      choices: ["Growth", "Nutrition", "Sensitivity", "Excretion"],
      answer: 2,
      explain: "Swallowing water temporarily to frighten a predator is responding to a stimulus (Sensitivity/Irritability) — NOT Growth, because growth is a PERMANENT increase in size/dry mass.",
      lesmis: "Like Inspector Javert snapping instantly to attention at the slightest sign of danger — pure Sensitivity!"
    },
    {
      id: "t2_05", topic: "t2",
      prompt: "When you touch the leaves of Mimosa, they fold up immediately. Which characteristics are involved?",
      choices: ["Growth and movement", "Movement and irritability (sensitivity)", "Growth and irritability", "Nutrition and respiration"],
      answer: 1,
      explain: "Folding leaves in response to touch involves Movement and Irritability (Sensitivity) — NOT growth."
    },
    {
      id: "t2_06", topic: "t2",
      prompt: "Which statement best defines 'Respiration' for full exam marks?",
      choices: [
        "Breathing air in and out of the lungs",
        "Breaking down of food to release energy",
        "Absorbing sunlight to make glucose",
        "Removing wastes produced inside cells"
      ],
      answer: 1,
      explain: "Respiration is the breaking down of food to release energy for life activities (occurs in all living cells!).",
      lesmis: "Jean Valjean lifting the fallen cart off Fauchelevent — pure energy released by cellular respiration!"
    },
    {
      id: "t2_07", topic: "t2",
      prompt: "What is the exact word equation for photosynthesis?",
      choices: [
        "Water + Oxygen → (light, chlorophyll) → Carbon dioxide + Glucose",
        "Water + Carbon dioxide → (light energy, chlorophyll) → Oxygen + Food (glucose)",
        "Glucose + Oxygen → Carbon dioxide + Water + Energy",
        "Carbon dioxide + Chlorophyll → Light energy + Water + Glucose"
      ],
      answer: 1,
      explain: "Photosynthesis: Water + Carbon dioxide —(light energy / chlorophyll)→ Oxygen + Food (glucose)."
    },
    {
      id: "t2_08", topic: "t2",
      prompt: "Which statement best describes the term 'hypothesis' in a scientific investigation?",
      choices: [
        "The purpose of an experiment",
        "A proposed explanation for an observation made by a scientist",
        "What a scientist records in a data table",
        "A statement suggested only after doing experiments"
      ],
      answer: 1,
      explain: "A hypothesis is a proposed explanation for an observation made by a scientist (Test 1 Q11!)."
    },
    {
      id: "t2_09", topic: "t2",
      prompt: "Which step is NOT an essential step in every scientific investigation?",
      choices: [
        "Asking relevant questions",
        "Proposing a hypothesis",
        "Revising a hypothesis",
        "Analysing experimental results"
      ],
      answer: 2,
      explain: "Revising a hypothesis is only necessary if experimental results REJECT the original hypothesis. If supported, you don't need to revise it!",
      lesmis: "Unlike Javert, scientists DO revise when evidence contradicts them — just not when the hypothesis already holds true."
    },
    {
      id: "t2_10", topic: "t2",
      prompt: "Taylor sprays cut apple with vinegar to test if acid stops browning (left 30 min). What is the suitable CONTROL set-up?",
      choices: [
        "Leaving the cut apple in air for 1 hour instead of 30 minutes",
        "Using a whole uncut apple sprayed with vinegar",
        "Spraying a pear with vinegar for 30 minutes",
        "Spraying an identical piece of cut apple with distilled water instead of vinegar"
      ],
      answer: 3,
      explain: "A control set-up must be identical to the experimental set-up EXCEPT for the single factor under investigation (distilled water replaces vinegar)."
    },
    {
      id: "t2_11", topic: "t2",
      prompt: "In Louis Pasteur's swan-neck flask experiment, why did NO microbes grow in the intact boiled flask?",
      choices: [
        "Boiling destroyed all nutrients in the broth",
        "There were no micro-organisms in the air",
        "Boiling killed existing microbes and the curved swan-neck trapped airborne microbes",
        "Micro-organisms cannot grow inside glass flasks"
      ],
      answer: 2,
      explain: "Boiling killed existing microbes, and the long curving neck trapped airborne microbes. Once the neck was broken in Exp. 2, airborne microbes entered and grew.",
      lesmis: "The broth stayed safe until the swan-neck barricade was breached!"
    },

    // --- TOPIC 3: USE OF MICROSCOPE (11) ---
    {
      id: "t3_01", topic: "t3",
      prompt: "Who invented the first compound microscope (~1595) by combining 2 lenses in a tube?",
      choices: ["Robert Hooke", "Zacharias Janssen", "Antonie van Leeuwenhoek", "Carl Zeiss"],
      answer: 1,
      explain: "Dutch spectacle maker Zacharias Janssen invented the first compound microscope around 1595 (~400 years ago), combining 2 lenses (~9× magnification)."
    },
    {
      id: "t3_02", topic: "t3",
      prompt: "What did Robert Hooke examine in 1665 when he first saw tiny boxes and named them 'cells'?",
      choices: [
        "Onion epidermis",
        "Sections of cork from the bark of a tree",
        "Human cheek cells",
        "Pond water containing living protists"
      ],
      answer: 1,
      explain: "Robert Hooke examined thin sections of cork (tree bark) under his compound microscope and named the box-like compartments 'cells'."
    },
    {
      id: "t3_03", topic: "t3",
      prompt: "In the 1660s, Antonie van Leeuwenhoek observed living cells using a _____-lens microscope with _____ magnification.",
      choices: ["single; 270×", "double; 270×", "single; 1,000,000×", "double; 9×"],
      answer: 0,
      explain: "Leeuwenhoek crafted over 500 single-lens microscopes reaching 270× magnification, becoming the first to observe living cells and single-celled organisms."
    },
    {
      id: "t3_04", topic: "t3",
      prompt: "In which year were chloroplasts first observed within green plant cells?",
      choices: ["1665", "1831", "1837", "1886"],
      answer: 2,
      explain: "Timeline anchor: 1831 = nucleus, 1837 = chloroplasts, 1839 = Cell Theory proposed, 1886 = mitochondrion.",
      lesmis: "1832 is the Paris Barricades in Les Misérables — Nucleus came 1 year before (1831) and Chloroplasts 5 years after (1837)!"
    },
    {
      id: "t3_05", topic: "t3",
      prompt: "Invented in the late 1930s (1938), the electron microscope greatly improves magnifying power (up to 1,000,000×) and ______.",
      choices: ["colour saturation", "brightness", "resolution", "specimen warmth"],
      answer: 2,
      explain: "Electron microscopes use beams of electrons to greatly improve both magnifying power and resolution."
    },
    {
      id: "t3_06", topic: "t3",
      prompt: "Why is an electron microscope NOT suitable for viewing the colour distribution of blood cells?",
      choices: [
        "Blood cells are too small for an electron microscope",
        "Electron microscopes cannot render full colour (images are black & white only)",
        "Electron microscopes have lower magnification than light microscopes",
        "Electrons make red blood cells turn green"
      ],
      answer: 1,
      explain: "Electron microscopes produce black-and-white images only and cannot render full colour (Microscope Test Q1f!)."
    },
    {
      id: "t3_07", topic: "t3",
      prompt: "Which microscope was most likely used to capture a high-detail 3D surface image of an insect's compound eye?",
      choices: [
        "Compound light microscope",
        "Scanning electron microscope (SEM)",
        "Phase-contrast microscope",
        "Ultramicroscope"
      ],
      answer: 1,
      explain: "Developed in the 1980s, the Scanning Electron Microscope (SEM) produces detailed 3D surface images at very high magnification."
    },
    {
      id: "t3_08", topic: "t3",
      prompt: "When switching from low power to high power, how do the brightness and area of field of view change?",
      choices: [
        "Brighter image; larger field of view",
        "Dimmer image; smaller field of view",
        "Brighter image; smaller field of view",
        "Dimmer image; larger field of view"
      ],
      answer: 1,
      explain: "High power = greater magnification, MORE detail, SMALLER field of view, and DIMMER image (so increase light intensity!)."
    },
    {
      id: "t3_09", topic: "t3",
      prompt: "True or False: 'We should increase the light intensity when observing a specimen under low power.'",
      choices: [
        "True — low power blocks more light",
        "False — low power allows more light in, so light intensity should be decreased",
        "True — specimens are invisible at low power without max light",
        "False — light intensity never changes"
      ],
      answer: 1,
      explain: "FALSE! Low power lets MORE light in, making the image brighter, so you should DECREASE light intensity (Test Q1e!)."
    },
    {
      id: "t3_10", topic: "t3",
      prompt: "Why should the coarse adjustment knob NOT be used in the final stage of focusing at 600× (high power)?",
      choices: [
        "It turns off the mirror",
        "It moves the body tube too fast/far and may crush the glass slide or damage the objective lens",
        "It only rotates the eyepiece",
        "It decreases the magnification back to 50×"
      ],
      answer: 1,
      explain: "At high power, the objective lens is very close to the slide. Turning the coarse knob moves it too rapidly, risking crushing the slide/specimen or breaking the lens — use the FINE adjustment knob only!"
    },
    {
      id: "t3_11", topic: "t3",
      prompt: "When preparing an onion epidermis slide, why do we lower the coverslip slowly at a 45° angle with a needle?",
      choices: [
        "To stain the nucleus dark blue",
        "To avoid trapping air bubbles under the coverslip",
        "To increase the magnification to 400×",
        "To dissolve the cellulose cell wall"
      ],
      answer: 1,
      explain: "Lowering the coverslip gently at an angle prevents trapping air bubbles, which would obstruct observation of the cells.",
      lesmis: "Lower it as gently as Bishop Myriel handing Valjean the silver candlesticks!"
    },

    // --- TOPIC 4: BASIC STRUCTURE OF A CELL (11) ---
    {
      id: "t4_01", topic: "t4",
      prompt: "Which of the following statements about the Cell Theory is FALSE?",
      choices: [
        "All organisms are made up of more than one cell",
        "The cell is the basic unit of structure and function in all living things",
        "Every cell originates from another pre-existing cell",
        "The development of microscopes led to the formulation of the Cell Theory"
      ],
      answer: 0,
      explain: "Unicellular organisms (like Amoeba & Paramecium) consist of only ONE cell! The Cell Theory states all living things consist of cells (one or more)."
    },
    {
      id: "t4_02", topic: "t4",
      prompt: "In the Revision Paper classification drill, which of these is classified as a TISSUE (not a cell or organ)?",
      choices: ["Sperm", "Blood", "Lung", "Leaf"],
      answer: 1,
      explain: "Blood (and muscle) = TISSUES; rods & cones, sperm = CELLS; leaf, lung = ORGANS; cotton tree, lizard = ORGANISMS."
    },
    {
      id: "t4_03", topic: "t4",
      prompt: "Which of the following organs does NOT belong to the human digestive system?",
      choices: ["Stomach", "Diaphragm", "Tongue", "Small intestine"],
      answer: 1,
      explain: "The diaphragm belongs to the RESPIRATORY system, not the digestive system (Cell Test Bonus Q1!)."
    },
    {
      id: "t4_04", topic: "t4",
      prompt: "What is the permeability of the plant cell wall vs. the cell membrane?",
      choices: [
        "Cell wall: differentially permeable; Cell membrane: fully permeable",
        "Cell wall: fully permeable; Cell membrane: differentially permeable",
        "Both are completely impermeable",
        "Both are fully permeable"
      ],
      answer: 1,
      explain: "Cell wall (cellulose) is rigid and FULLY permeable; cell membrane is thin and DIFFERENTIALLY permeable (controls movement of substances in & out)."
    },
    {
      id: "t4_05", topic: "t4",
      prompt: "Which set lists ALL THREE double-membrane organelles in our syllabus?",
      choices: [
        "Nucleus, Mitochondrion, Chloroplast",
        "Vacuole, Ribosome, Cell membrane",
        "Rough ER, Smooth ER, Cytoplasm",
        "Cell wall, Nucleus, Vacuole"
      ],
      answer: 0,
      explain: "The 3 double-membrane organelles are: Nucleus (nuclear membrane), Mitochondrion, and Chloroplast (in green plant cells)."
    },
    {
      id: "t4_06", topic: "t4",
      prompt: "Rough endoplasmic reticulum is covered by tiny particles. Name these particles and their function.",
      choices: [
        "Glucose; helps grip proteins",
        "Ribosomes; make (synthesize) proteins",
        "Chlorophyll; absorb sunlight",
        "Lipids; store energy"
      ],
      answer: 1,
      explain: "Ribosomes (~25 nm) sit on Rough ER and MAKE PROTEINS; Rough ER then transports those proteins (Cell Test Q1c!)."
    },
    {
      id: "t4_07", topic: "t4",
      prompt: "What is the exact function of Smooth Endoplasmic Reticulum (Smooth ER)?",
      choices: [
        "Production and transport of sugars and fats",
        "Production and transport of lipids",
        "Breaking down food to release energy",
        "Storing cell sap and water"
      ],
      answer: 1,
      explain: "Smooth ER is involved in the production and transport of LIPIDS (never write 'sugars and fats'!)."
    },
    {
      id: "t4_08", topic: "t4",
      prompt: "What are the food reserves stored in plant cells vs. animal cells?",
      choices: [
        "Plant: Glycogen · Animal: Starch",
        "Plant: Cellulose · Animal: Protein",
        "Plant: Starch · Animal: Glycogen",
        "Plant: Cell sap · Animal: Glucose"
      ],
      answer: 2,
      explain: "Plant cells store food reserves as STARCH; animal cells store food reserves as GLYCOGEN.",
      lesmis: "Plant = Starch (think of Jean Valjean's fateful loaf of bread!)."
    },
    {
      id: "t4_09", topic: "t4",
      prompt: "Which cell type — skin cell or muscle cell — contains MORE mitochondria, and why?",
      choices: [
        "Skin cell, because it protects the whole body",
        "Muscle cell, because it requires more energy for contraction",
        "Skin cell, because it divides under sunlight",
        "Both have the exact same number of mitochondria"
      ],
      answer: 1,
      explain: "Muscle cells contain more mitochondria because they require more energy for CONTRACTION (teacher preferred 'contraction' over 'to move'!).",
      lesmis: "Think of Valjean's muscle cells powering him while carrying Marius through the Paris sewers!"
    },
    {
      id: "t4_10", topic: "t4",
      prompt: "How can you prove a cell diagram was observed under an ELECTRON microscope rather than a light microscope?",
      choices: [
        "It shows a cell wall and a nucleus",
        "It is coloured green",
        "Smaller organelles like mitochondria and rough/smooth ER are clearly visible (light microscopes have limited magnification & resolution)",
        "The cell looks rectangular"
      ],
      answer: 2,
      explain: "Light microscopes lack the magnification and resolution to show tiny ultrastructures like mitochondria, rough ER, smooth ER, and ribosomes."
    },
    {
      id: "t4_11", topic: "t4",
      prompt: "When are chromosomes visible inside the nucleus of a cell?",
      choices: [
        "Only when the cell is dividing",
        "Only at night during respiration",
        "Only in plant cells",
        "Only under a 50× light microscope"
      ],
      answer: 0,
      explain: "Genes (made of DNA) are found on chromosomes, and chromosomes appear only in a DIVIDING cell (Booklet p.20)."
    },

    // --- TOPIC 5: TRANSPORT IN HUMANS (11) ---
    {
      id: "t5_01", topic: "t5",
      prompt: "Why do unicellular organisms like Amoeba NOT need a transport system?",
      choices: [
        "They do not need oxygen or food",
        "No cells are far from the outside, so diffusion is efficient enough for exchange of materials",
        "They have a tiny two-chamber heart",
        "Their cell wall pumps blood"
      ],
      answer: 1,
      explain: "In small organisms, substances only travel tiny distances, so diffusion alone efficiently brings in O₂ and removes CO₂/wastes."
    },
    {
      id: "t5_02", topic: "t5",
      prompt: "Which of the following is NOT one of the three components of the human transport system?",
      choices: ["Heart", "Blood vessels", "Lungs", "Blood"],
      answer: 2,
      explain: "The 3 components are Heart, Blood vessels, and Blood. Lungs belong to the respiratory system (Rev Paper Q9!)."
    },
    {
      id: "t5_03", topic: "t5",
      prompt: "Which pair of great blood vessels BOTH carry OXYGENATED blood?",
      choices: [
        "Pulmonary artery and Vena cava",
        "Pulmonary vein and Aorta",
        "Pulmonary artery and Aorta",
        "Vena cava and Pulmonary vein"
      ],
      answer: 1,
      explain: "Pulmonary veins (lungs → left atrium) and the Aorta (left ventricle → whole body) both carry OXYGENATED blood!",
      lesmis: "Plot twist like 24601 being Mayor Madeleine: Pulmonary VEINS carry oxygenated blood!"
    },
    {
      id: "t5_04", topic: "t5",
      prompt: "When blood is being pumped from the right ventricle into the pulmonary artery, which statements are correct?",
      choices: [
        "Right ventricle contracts, tricuspid valve OPEN, semilunar valves CLOSED",
        "Right ventricle contracts, tricuspid valve CLOSED, semilunar valves OPEN",
        "Right ventricle relaxes, tricuspid valve CLOSED, semilunar valves OPEN",
        "Left ventricle contracts, bicuspid valve OPEN, semilunar valves CLOSED"
      ],
      answer: 1,
      explain: "When the right ventricle contracts, pressure forces the semilunar valve OPEN into the pulmonary artery while slamming the tricuspid valve CLOSED to prevent backflow (Enrichment Q2!)."
    },
    {
      id: "t5_05", topic: "t5",
      prompt: "Why does the left ventricle have a much thicker muscular wall than the right ventricle?",
      choices: [
        "To store more deoxygenated blood",
        "To produce a greater force / higher pressure to pump blood to the whole body",
        "Because the lungs are farther away than the legs",
        "To prevent blood from mixing between left and right sides"
      ],
      answer: 1,
      explain: "The left ventricle must generate a much greater pumping force to push blood a long distance to the WHOLE BODY (except lungs), whereas the right ventricle only pumps a short distance to the nearby lungs.",
      lesmis: "The Left Ventricle is the Jean Valjean of the heart — strongest muscle wall doing the heaviest lifting!"
    },
    {
      id: "t5_06", topic: "t5",
      prompt: "What is the exact function of heart tendons (chordae tendineae)?",
      choices: [
        "Pump blood into the aorta",
        "Hold the heart valves to prevent them from turning inside out (prolapsing)",
        "Filter urea out of the blood",
        "Supply oxygen to heart muscle cells"
      ],
      answer: 1,
      explain: "Heart tendons (chordae tendineae) anchor the tricuspid and bicuspid valves so high ventricular contraction pressure cannot turn them inside out (prolapse)."
    },
    {
      id: "t5_07", topic: "t5",
      prompt: "Which combination correctly matches blood pressures (mmHg) in Pulmonary Artery (P), Vena Cava (Q), and Aorta (S)?",
      choices: [
        "P = 15, Q = 10, S = 100",
        "P = 10, Q = 15, S = 100",
        "P = 15, Q = 100, S = 10",
        "P = 100, Q = 8, S = 15"
      ],
      answer: 0,
      explain: "Pressure ranking: Aorta (S ≈ 100 mmHg, highest!) > Pulmonary artery (P ≈ 15 mmHg) > Vena cava (Q ≈ 10 mmHg, lowest) (Enrichment Q8!)."
    },
    {
      id: "t5_08", topic: "t5",
      prompt: "After a heavy meal, which liver-connected blood vessels have the highest GLUCOSE, OXYGEN, and UREA respectively?",
      choices: [
        "Glucose: Hepatic vein · Oxygen: Hepatic portal vein · Urea: Hepatic artery",
        "Glucose: Hepatic portal vein (Y) · Oxygen: Hepatic artery (Z) · Urea: Hepatic vein (X)",
        "Glucose: Hepatic artery (Z) · Oxygen: Hepatic vein (X) · Urea: Hepatic portal vein (Y)",
        "Glucose: Vena cava · Oxygen: Pulmonary artery · Urea: Aorta"
      ],
      answer: 1,
      explain: "Small intestine absorbs glucose → Hepatic portal vein (Y, max glucose) → Liver; Hepatic artery (Z) brings oxygenated blood from aorta (max O₂); Liver makes urea → Hepatic vein (X, max urea)!"
    },
    {
      id: "t5_09", topic: "t5",
      prompt: "In the Enrichment table, Vessel Y (1.1 mm wall) and Vessel X (0.5 mm wall) connect the heart and lungs. Which is the pulmonary artery?",
      choices: [
        "Vessel X, because arteries have thinner walls",
        "Vessel Y, because the pulmonary artery needs a thicker wall to withstand higher blood pressure pumped by the right ventricle",
        "Both are veins",
        "Neither — both are capillaries"
      ],
      answer: 1,
      explain: "Vessel Y (1.1 mm) is the pulmonary artery (thicker muscular/elastic wall for higher pressure from RV); Vessel X (0.5 mm) is the pulmonary vein."
    },
    {
      id: "t5_10", topic: "t5",
      prompt: "Why does the wall thickness of the aorta vary greatly (±1.2 mm) in every single heartbeat?",
      choices: [
        "Its wall is one-cell thick and leaks fluid",
        "Its wall is rich in elastic tissue — it stretches (thins) under high pressure when LV contracts, and recoils (thickens) when LV relaxes",
        "Valves inside the aorta open and close the wall",
        "It absorbs food from the small intestine"
      ],
      answer: 1,
      explain: "The aorta's thick elastic wall stretches/expands (becomes thinner) when the left ventricle forces high-pressure blood in, then recoils (becomes thicker) as LV relaxes to maintain continuous blood flow."
    },
    {
      id: "t5_11", topic: "t5",
      prompt: "A patient's bicuspid valve cannot close tightly. Why do they often feel tired easily?",
      choices: [
        "Blood flows back into the left atrium when LV contracts → less oxygenated blood is pumped out via the aorta → less oxygen for respiration/energy",
        "Too much oxygenated blood enters the lungs",
        "Deoxygenated blood flows backwards into the vena cava",
        "The kidneys stop filtering urea"
      ],
      answer: 0,
      explain: "Backflow into the left atrium means LESS VOLUME of oxygenated blood leaves through the aorta → muscles/organs get less O₂ → less respiration/energy released → fatigue! (Enrichment Q2b & Rev Q7g iv!)."
    }
  ],

  /* ==================== MODE 2: 3 INTERACTIVE LAB BLUEPRINTS ==================== */
  BLUEPRINTS: {
    microscope: {
      title: "Compound Light Microscope",
      topic: "t3",
      viewBox: "0 0 420 340",
      targets: [
        { id: "eyepiece", name: "Eyepiece", func: "Top lens for magnification (NOT 'to look at image'!)", hint: "Top of the body tube" },
        { id: "bodytube", name: "Body tube", func: "Connects eyepiece to nosepiece and maintains optical distance", hint: "Main tilted cylinder" },
        { id: "nosepiece", name: "Revolving nosepiece", func: "Rotated to switch between low-power and high-power objective lenses", hint: "Rotating turret above objectives" },
        { id: "objective", name: "Objective lenses", func: "Lower lenses for magnification (4×, 10×, 40×)", hint: "Lenses pointing toward the slide" },
        { id: "coarse", name: "Coarse adjustment knob", func: "Rough focusing at low power only (NEVER use at high power!)", hint: "Larger upper focus wheel" },
        { id: "fine", name: "Fine adjustment knob", func: "Sharp focusing at high magnification", hint: "Smaller lower gold-rimmed wheel" },
        { id: "stage", name: "Stage", func: "Flat platform supporting the glass slide", hint: "Horizontal black platform" },
        { id: "clip", name: "Stage clip", func: "Holds / fixes the glass slide in place", hint: "Gold clip resting on the stage" },
        { id: "diaphragm", name: "Diaphragm", func: "Controls the amount of light entering the microscope", hint: "Blue disc directly beneath the stage" },
        { id: "mirror", name: "Mirror", func: "Reflects light into the microscope to illuminate the specimen", hint: "Tilted oval reflector near the base" }
      ],
      svg: `
        <!-- Base & Arm (non-target frame) -->
        <path d="M 110 302 L 305 302 L 295 322 L 100 322 Z" fill="#0D254F" stroke="#07152E" stroke-width="2"/>
        <path d="M 248 302 L 264 260 C 296 212, 296 138, 236 96 L 214 114 C 258 146, 258 210, 228 254 L 208 302 Z" fill="#1D57B0" stroke="#0D254F" stroke-width="2"/>
        <text x="278" y="294" fill="#4A607D" font-size="10" font-weight="700">Arm &amp; Base</text>

        <!-- Hotspots -->
        <g class="bp-hotspot" data-id="bodytube">
          <rect x="172" y="54" width="34" height="86" rx="4" fill="#2973D9" stroke="#0D254F" stroke-width="2" transform="rotate(-12 189 97)"/>
        </g>
        <g class="bp-hotspot" data-id="eyepiece">
          <rect x="168" y="16" width="26" height="40" rx="3" fill="#0D254F" stroke="#07152E" stroke-width="2" transform="rotate(-12 181 36)"/>
          <rect x="163" y="14" width="36" height="9" rx="2" fill="#4C96F2" stroke="#0D254F" stroke-width="1.5" transform="rotate(-12 181 18)"/>
        </g>
        <g class="bp-hotspot" data-id="nosepiece">
          <ellipse cx="197" cy="142" rx="28" ry="10" fill="#0D254F" stroke="#4C96F2" stroke-width="1.5" transform="rotate(-12 197 142)"/>
        </g>
        <g class="bp-hotspot" data-id="objective">
          <rect x="190" y="147" width="15" height="32" rx="3" fill="#7CB5FA" stroke="#0D254F" stroke-width="1.8" transform="rotate(-12 197 163)"/>
          <rect x="166" y="144" width="13" height="24" rx="3" fill="#A9D0FC" stroke="#0D254F" stroke-width="1.5" transform="rotate(24 172 156)"/>
        </g>
        <g class="bp-hotspot" data-id="stage">
          <rect x="115" y="198" width="128" height="14" rx="3" fill="#0D254F" stroke="#4C96F2" stroke-width="1.5"/>
          <rect x="136" y="193" width="76" height="5" fill="#A9D0FC" stroke="#153D7E" stroke-width="1"/>
        </g>
        <g class="bp-hotspot" data-id="clip">
          <path d="M 214 198 L 214 182 L 186 186" fill="none" stroke="#D99B26" stroke-width="5" stroke-linecap="round"/>
          <circle cx="204" cy="186" r="12" fill="transparent"/>
        </g>
        <g class="bp-hotspot" data-id="diaphragm">
          <rect x="150" y="214" width="56" height="14" rx="4" fill="#4C96F2" stroke="#0D254F" stroke-width="1.8"/>
        </g>
        <g class="bp-hotspot" data-id="mirror">
          <line x1="178" y1="268" x2="178" y2="302" stroke="#0D254F" stroke-width="4"/>
          <ellipse cx="178" cy="260" rx="30" ry="11" fill="#DCEBFF" stroke="#153D7E" stroke-width="2.5" transform="rotate(-20 178 260)"/>
        </g>
        <g class="bp-hotspot" data-id="coarse">
          <circle cx="264" cy="134" r="18" fill="#E8F2FF" stroke="#0D254F" stroke-width="2.5"/>
          <circle cx="264" cy="134" r="7" fill="#1D57B0"/>
        </g>
        <g class="bp-hotspot" data-id="fine">
          <circle cx="274" cy="174" r="13" fill="#FFF9EC" stroke="#D99B26" stroke-width="2.6"/>
          <circle cx="274" cy="174" r="4.5" fill="#D99B26"/>
        </g>
      `
    },

    cell: {
      title: "Plant Cell Ultrastructure (Electron Microscope)",
      topic: "t4",
      viewBox: "0 0 420 310",
      targets: [
        { id: "cellwall", name: "Cell wall", func: "Made of cellulose; fully permeable; gives shape and support", hint: "Thick outermost green border" },
        { id: "membrane", name: "Cell membrane", func: "Thin, differentially permeable; controls movement of substances in and out", hint: "Inner blue boundary right inside the cell wall" },
        { id: "vacuole", name: "Large central vacuole", func: "Contains cell sap; stores water/nutrients/waste & provides support", hint: "Huge light-blue sac on the left" },
        { id: "nucleus", name: "Nucleus", func: "Double nuclear membrane; stores genetic info (DNA) & controls cell activities", hint: "Large round organelle with dark nucleolus" },
        { id: "chloroplast", name: "Chloroplast", func: "Double membrane; contains chlorophyll to absorb light for photosynthesis", hint: "Green ovals with stacked grana lines" },
        { id: "mitochondrion", name: "Mitochondrion", func: "Double membrane; site of respiration to release energy", hint: "Gold bean-shaped organelle with folded inner membrane" },
        { id: "rougher", name: "Rough endoplasmic reticulum", func: "Studded with ribosomes (make proteins); transports proteins", hint: "Ribosome-dotted arcs hugging the nucleus" },
        { id: "smoother", name: "Smooth endoplasmic reticulum", func: "No ribosomes; production and transport of lipids", hint: "Wavy blue tubules without dots" },
        { id: "cytoplasm", name: "Cytoplasm", func: "Clear jelly-like medium for chemical reactions inside the cell", hint: "Click open pale background space inside the cell" }
      ],
      svg: `
        <!-- Outer Cell Wall -->
        <g class="bp-hotspot" data-id="cellwall">
          <rect x="26" y="20" width="368" height="270" rx="24" fill="#B8EBD2" stroke="#185C41" stroke-width="8"/>
        </g>
        <!-- Cell Membrane -->
        <g class="bp-hotspot" data-id="membrane">
          <rect x="40" y="34" width="340" height="242" rx="16" fill="#DCEBFF" stroke="#153D7E" stroke-width="5"/>
        </g>
        <!-- Cytoplasm interior -->
        <g class="bp-hotspot" data-id="cytoplasm">
          <rect x="46" y="40" width="328" height="230" rx="13" fill="#F4F9FF"/>
        </g>
        <!-- Large Central Vacuole -->
        <g class="bp-hotspot" data-id="vacuole">
          <path d="M 64 62 C 62 52, 198 52, 206 72 C 218 102, 218 220, 196 244 C 174 260, 72 256, 64 236 Z" fill="#C9E3FF" stroke="#2973D9" stroke-width="2.5"/>
        </g>
        <!-- Nucleus -->
        <g class="bp-hotspot" data-id="nucleus">
          <circle cx="294" cy="142" r="40" fill="#CBE2FE" stroke="#0D254F" stroke-width="3" stroke-dasharray="8 2"/>
          <circle cx="294" cy="142" r="33" fill="#E8F2FF" stroke="#153D7E" stroke-width="1.5"/>
          <circle cx="300" cy="138" r="12" fill="#153D7E"/>
        </g>
        <!-- Rough ER -->
        <g class="bp-hotspot" data-id="rougher">
          <path d="M 244 96 Q 294 74 344 98" fill="none" stroke="#1D57B0" stroke-width="6" stroke-linecap="round"/>
          <path d="M 244 188 Q 294 206 344 184" fill="none" stroke="#1D57B0" stroke-width="6" stroke-linecap="round"/>
          <g fill="#07152E">
            <circle cx="256" cy="91" r="3"/><circle cx="275" cy="85" r="3"/><circle cx="295" cy="84" r="3"/><circle cx="315" cy="86" r="3"/><circle cx="333" cy="93" r="3"/>
            <circle cx="256" cy="193" r="3"/><circle cx="276" cy="197" r="3"/><circle cx="296" cy="197" r="3"/><circle cx="316" cy="195" r="3"/><circle cx="334" cy="189" r="3"/>
          </g>
        </g>
        <!-- Smooth ER -->
        <g class="bp-hotspot" data-id="smoother">
          <path d="M 234 218 Q 254 206 270 222 Q 286 238 302 220 Q 316 208 328 222" fill="none" stroke="#4C96F2" stroke-width="7" stroke-linecap="round"/>
        </g>
        <!-- Chloroplasts -->
        <g class="bp-hotspot" data-id="chloroplast">
          <g transform="translate(292,62)">
            <ellipse cx="0" cy="0" rx="28" ry="14" fill="#8CD4B2" stroke="#185C41" stroke-width="2.2"/>
            <line x1="-13" y1="-6" x2="-13" y2="6" stroke="#185C41" stroke-width="4"/>
            <line x1="0" y1="-7" x2="0" y2="7" stroke="#185C41" stroke-width="4"/>
            <line x1="13" y1="-6" x2="13" y2="6" stroke="#185C41" stroke-width="4"/>
          </g>
          <g transform="translate(332,248)">
            <ellipse cx="0" cy="0" rx="26" ry="13" fill="#8CD4B2" stroke="#185C41" stroke-width="2.2"/>
            <line x1="-10" y1="-5" x2="-10" y2="5" stroke="#185C41" stroke-width="3.5"/>
            <line x1="3" y1="-6" x2="3" y2="6" stroke="#185C41" stroke-width="3.5"/>
          </g>
        </g>
        <!-- Mitochondrion -->
        <g class="bp-hotspot" data-id="mitochondrion">
          <g transform="translate(248,250) rotate(-10)">
            <ellipse cx="0" cy="0" rx="26" ry="13" fill="#FFF1D6" stroke="#B87A14" stroke-width="2.4"/>
            <path d="M -17 0 Q -11 -7 -5 0 Q 0 7 5 0 Q 11 -7 17 0" fill="none" stroke="#B87A14" stroke-width="2.2"/>
          </g>
        </g>
      `
    },

    heart: {
      title: "Human Heart (Internal Section)",
      topic: "t5",
      viewBox: "0 0 420 330",
      targets: [
        { id: "venacava", name: "Venae cavae (Superior & Inferior)", func: "Carry deoxygenated blood from the rest of the body into the right atrium", hint: "Blue vertical vessels on the diagram's LEFT" },
        { id: "ra", name: "Right atrium", func: "Upper right chamber receiving deoxygenated blood from venae cavae", hint: "Upper blue chamber" },
        { id: "rv", name: "Right ventricle", func: "Lower right chamber pumping deoxygenated blood to the lungs", hint: "Lower blue chamber" },
        { id: "pa", name: "Pulmonary artery", func: "ONLY artery carrying deoxygenated blood (RV → lungs, ~15 mmHg)", hint: "Blue T-shaped vessel exiting upward" },
        { id: "pv", name: "Pulmonary veins", func: "ONLY veins carrying oxygenated blood (lungs → left atrium)", hint: "Red horizontal vessels entering right side" },
        { id: "la", name: "Left atrium", func: "Upper left chamber receiving oxygenated blood from the lungs", hint: "Upper red chamber" },
        { id: "lv", name: "Left ventricle", func: "Thickest muscular wall! Pumps oxygenated blood at high pressure to the whole body", hint: "Lower red chamber with thick outer wall" },
        { id: "aorta", name: "Aorta", func: "Largest artery (~100 mmHg) carrying oxygenated blood to whole body except lungs", hint: "Red arching vessel at the top" },
        { id: "tricuspid", name: "Tricuspid valve", func: "3-flap valve between right atrium & right ventricle preventing backflow", hint: "Gold valve flaps on the blue (right) side" },
        { id: "bicuspid", name: "Bicuspid valve", func: "2-flap valve between left atrium & left ventricle preventing backflow", hint: "Gold valve flaps on the red (left) side" },
        { id: "septum", name: "Septum", func: "Muscular dividing wall separating oxygenated & deoxygenated blood", hint: "Central vertical divider between the two ventricles" }
      ],
      svg: `
        <text x="12" y="18" fill="#153D7E" font-size="10.5" font-weight="800">Blue = Deoxygenated (Heart's RIGHT)</text>
        <text x="230" y="18" fill="#A62B38" font-size="10.5" font-weight="800">Red = Oxygenated (Heart's LEFT)</text>

        <!-- Venae Cavae -->
        <g class="bp-hotspot" data-id="venacava">
          <rect x="118" y="34" width="26" height="72" rx="4" fill="#CBE2FE" stroke="#153D7E" stroke-width="2"/>
          <rect x="114" y="210" width="26" height="94" rx="4" fill="#CBE2FE" stroke="#153D7E" stroke-width="2"/>
        </g>
        <!-- Aorta -->
        <g class="bp-hotspot" data-id="aorta">
          <path d="M 212 152 L 212 64 C 212 28, 282 28, 282 72 L 282 104 L 256 104 L 256 72 C 256 54, 236 54, 236 68 L 236 152 Z" fill="#F9CDD2" stroke="#A62B38" stroke-width="2.2"/>
        </g>
        <!-- Pulmonary Artery -->
        <g class="bp-hotspot" data-id="pa">
          <path d="M 180 162 L 180 76 L 122 76 L 122 56 L 266 56 L 266 76 L 204 76 L 204 162 Z" fill="#9AC4F8" stroke="#153D7E" stroke-width="2"/>
        </g>
        <!-- Pulmonary Veins -->
        <g class="bp-hotspot" data-id="pv">
          <rect x="296" y="114" width="66" height="16" rx="3" fill="#F9CDD2" stroke="#A62B38" stroke-width="2"/>
          <rect x="296" y="138" width="66" height="16" rx="3" fill="#F9CDD2" stroke="#A62B38" stroke-width="2"/>
        </g>

        <!-- Outer Heart Shell -->
        <path d="M 106 104 C 82 128, 88 230, 136 278 C 174 314, 250 316, 294 268 C 330 228, 334 150, 306 110 C 288 88, 126 88, 106 104 Z" fill="#B8D4FA" stroke="#0D254F" stroke-width="2.5"/>
        <!-- Thick LV outer muscle wall -->
        <path d="M 222 302 C 262 302, 300 274, 316 218 C 324 184, 318 148, 300 132 L 284 148 C 296 178, 290 232, 266 262 C 248 280, 230 286, 222 286 Z" fill="#D96B78" stroke="#8C232F" stroke-width="1.8"/>

        <!-- Right Atrium -->
        <g class="bp-hotspot" data-id="ra">
          <ellipse cx="140" cy="138" rx="36" ry="32" fill="#E8F2FF" stroke="#153D7E" stroke-width="2.2"/>
        </g>
        <!-- Right Ventricle -->
        <g class="bp-hotspot" data-id="rv">
          <path d="M 118 178 L 194 178 L 198 278 C 166 278, 130 248, 118 178 Z" fill="#DCEBFF" stroke="#153D7E" stroke-width="2.2"/>
        </g>
        <!-- Septum -->
        <g class="bp-hotspot" data-id="septum">
          <rect x="198" y="158" width="18" height="126" rx="6" fill="#6F8CB5" stroke="#0D254F" stroke-width="2"/>
        </g>
        <!-- Left Atrium -->
        <g class="bp-hotspot" data-id="la">
          <ellipse cx="268" cy="136" rx="34" ry="30" fill="#FDECEE" stroke="#A62B38" stroke-width="2.2"/>
        </g>
        <!-- Left Ventricle -->
        <g class="bp-hotspot" data-id="lv">
          <path d="M 222 176 L 286 176 C 288 228, 268 270, 222 278 Z" fill="#FAD7DC" stroke="#A62B38" stroke-width="2.2"/>
        </g>
        <!-- Tricuspid Valve -->
        <g class="bp-hotspot" data-id="tricuspid">
          <path d="M 126 168 L 146 188 M 170 168 L 152 188" stroke="#D99B26" stroke-width="5.5" stroke-linecap="round"/>
          <circle cx="148" cy="178" r="18" fill="transparent"/>
        </g>
        <!-- Bicuspid Valve -->
        <g class="bp-hotspot" data-id="bicuspid">
          <path d="M 238 166 L 254 186 M 280 166 L 260 186" stroke="#D99B26" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="254" y1="186" x2="242" y2="212" stroke="#7A4F06" stroke-width="2"/>
          <line x1="260" y1="186" x2="272" y2="212" stroke="#7A4F06" stroke-width="2"/>
          <circle cx="258" cy="178" r="18" fill="transparent"/>
        </g>
      `
    }
  },

  /* ==================== MODE 3: 6 SEQUENCE & PATHWAY BUILDERS ==================== */
  SEQUENCES: [
    {
      id: "seq_micro_use",
      tab: "Microscope Order",
      topic: "t3",
      title: "Correct Order to Use a Light Microscope",
      desc: "From your Microscope Exercise Q2 (Teacher-corrected sequence: c → d → e → a → b → f). Click steps in exact order!",
      steps: [
        "Remove the microscope from the box",
        "Turn the smallest (low-power) objective into position",
        "Adjust the mirror and diaphragm for light",
        "Place the glass slide on the stage",
        "Focus by moving the objective upwards (coarse knob)",
        "Turn the fine adjustment knob for sharp focus"
      ],
      lesmis: "Follow this order with Javert-level discipline — adjust light BEFORE putting the slide on the stage!"
    },
    {
      id: "seq_low_high",
      tab: "Low → High Power",
      topic: "t3",
      title: "Switching from Low Power to High Power (Microscope Test Bonus)",
      desc: "Arrange the exact 3 steps to zoom in on a peripheral structure like the stem vascular bundle.",
      steps: [
        "Adjust the position of the specimen on the stage to centre it",
        "Turn the nosepiece to select an objective of higher magnification",
        "Turn the fine adjustment knob (and increase light intensity)"
      ]
    },
    {
      id: "seq_org7",
      tab: "7 Org. Levels",
      topic: "t4",
      title: "7 Levels of Biological Organization (Smallest → Largest)",
      desc: "From Figs. 3.29 & 3.30 (Human: DNA → Human; Plant: Chlorophyll → Whole Plant).",
      steps: [
        "Molecule (DNA / Chlorophyll)",
        "Organelle (Nucleus / Chloroplast)",
        "Cell (Heart muscle / Mesophyll cell)",
        "Tissue (Muscle / Mesophyll tissue)",
        "Organ (Heart / Leaf)",
        "System (Circulatory / Reproductive)",
        "Organism (Human / Flowering plant)"
      ],
      lesmis: "From single students to the full Friends of the ABC movement — every level builds on the one below!"
    },
    {
      id: "seq_sci",
      tab: "Scientific Enquiry",
      topic: "t2",
      title: "Steps of a Scientific Investigation",
      desc: "Arrange the standard scientific enquiry sequence (when the hypothesis is supported by evidence).",
      steps: [
        "Making observations",
        "Asking a question",
        "Making a hypothesis",
        "Doing experiments",
        "Drawing a conclusion",
        "Developing a theory (with increased evidence)"
      ]
    },
    {
      id: "seq_onion",
      tab: "Onion Slide Prep",
      topic: "t3",
      title: "Preparing an Onion Epidermis Slide (Revision Paper Q6)",
      desc: "Put the 4 wet-mount slide preparation steps in order.",
      steps: [
        "Peel a thin piece of epidermis from an onion scale leaf",
        "Place the epidermis flat on a clean glass slide",
        "Add a drop of Solution A (iodine solution) to stain structures",
        "Lower a coverslip slowly at 45° with a needle to avoid air bubbles"
      ]
    },
    {
      id: "seq_blood",
      tab: "Double Circulation",
      topic: "t5",
      title: "Complete Double Circulation Blood Pathway (Start: Body → Back to Body)",
      desc: "Trace a red blood cell through BOTH loops (Pulmonary + Systemic) including heart chambers, valves, and great vessels!",
      steps: [
        "Venae cavae (deoxygenated from body)",
        "Right atrium → Tricuspid valve → Right ventricle",
        "Semilunar valve → Pulmonary artery",
        "Lungs (+O₂ absorbed, −CO₂ removed)",
        "Pulmonary veins (oxygenated blood!)",
        "Left atrium → Bicuspid valve → Left ventricle",
        "Semilunar valve → Aorta → Rest of body"
      ],
      lesmis: "Remember the 24601 plot twist right after the lungs: Pulmonary VEINS carry oxygenated blood!"
    }
  ],

  /* ==================== MODE 4: MICROSCOPE SIMULATOR LAB ==================== */
  MICRO_LAB: {
    slide: [
      { pos: "right", x: 80, y: 50, correctDir: "right", prompt: "Cell Y is near the RIGHT edge of the eyepiece view (Revision Paper Q10!). Which way should you move the glass slide to centre Cell Y?", explain: "Microscope images are laterally inverted! Moving the slide to the RIGHT shifts the image to the LEFT into the centre." },
      { pos: "left", x: 20, y: 50, correctDir: "left", prompt: "Cell Y is near the LEFT edge of the field of view. Which way must you move the slide to bring it to the centre?", explain: "Move the slide to the LEFT so the inverted image shifts RIGHT into the centre." },
      { pos: "top", x: 50, y: 20, correctDir: "up", prompt: "Cell Y is near the TOP edge of the eyepiece view. Which direction should you push the glass slide?", explain: "Microscope images are upside down! Push the slide UP (away from you) so the image moves DOWN into the centre." },
      { pos: "bottom", x: 50, y: 80, correctDir: "down", prompt: "Cell Y is near the BOTTOM edge of the viewport. Which way do you move the slide to centre it?", explain: "Move the slide DOWN (toward you) so the inverted image rises UP into the centre." },
      { pos: "top-right", x: 76, y: 24, correctDir: "up-right", prompt: "Cell Y is in the TOP-RIGHT corner. Which diagonal direction should you move the glass slide to centre it?", explain: "Always move the slide TOWARD where the cell appears! Top-right image → move slide UP-RIGHT so the image travels down-left to the centre." },
      { pos: "bottom-left", x: 24, y: 76, correctDir: "down-left", prompt: "Cell Y is in the BOTTOM-LEFT corner. Which way should you move the slide?", explain: "Move the slide DOWN-LEFT → the inverted image moves up-right straight into the centre!" }
    ],
    invert: [
      {
        label: "Soar",
        prompt: "If the word 'Soar' is placed upright on the slide (Exercise Q5), how does it appear under the microscope?",
        renderSvg: `<text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-size="44" font-weight="900" fill="#0D254F">Soar</text>`,
        options: [
          { desc: "Rotated 180° (upside down + left-right flipped)", transform: "rotate(180)", correct: true },
          { desc: "Flipped upside down only (vertical mirror)", transform: "scale(1,-1)", correct: false },
          { desc: "Flipped left-right only (horizontal mirror)", transform: "scale(-1,1)", correct: false },
          { desc: "Unchanged (upright)", transform: "none", correct: false }
        ],
        explain: "A compound light microscope forms an image that is BOTH upside down AND laterally inverted (identical to rotating 180°)."
      },
      {
        label: "≥",
        prompt: "If the symbol '≥' is placed on the slide (Revision Paper Q3d), which image appears under the microscope?",
        renderSvg: `<text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" font-size="68" font-weight="900" fill="#0D254F">≥</text>`,
        options: [
          { desc: "Flipped left-right only", transform: "scale(-1,1)", correct: false },
          { desc: "Rotated 180° (pointing left with bar on top)", transform: "rotate(180)", correct: true },
          { desc: "Flipped upside down only", transform: "scale(1,-1)", correct: false },
          { desc: "Rotated 90° clockwise", transform: "rotate(90)", correct: false }
        ],
        explain: "Rotating '≥' by 180° flips the '>' to '<' AND moves the parallel bar to the top!"
      },
      {
        label: "3-Way T-Arrow",
        prompt: "Microscope Test Q1(c): An upward inverted-T 3-way arrow is placed on the slide. What does the image look like?",
        renderSvg: `<g stroke="#0D254F" stroke-width="5" fill="none" stroke-linecap="round"><line x1="120" y1="162" x2="120" y2="74"/><polyline points="106,90 120,74 134,90"/><line x1="66" y1="162" x2="174" y2="162"/><polyline points="82,148 66,162 82,176"/><polyline points="158,148 174,162 158,176"/></g>`,
        options: [
          { desc: "Rotated 180° (T pointing DOWN, bar at top)", transform: "rotate(180)", correct: true },
          { desc: "Unchanged (pointing UP)", transform: "none", correct: false },
          { desc: "Rotated 90° left", transform: "rotate(-90)", correct: false },
          { desc: "Rotated 90° right", transform: "rotate(90)", correct: false }
        ],
        explain: "Rotating the symmetric inverted-T 180° turns it into a downward-pointing T (horizontal double arrow on top, vertical arrow pointing down)."
      },
      {
        label: "b",
        prompt: "If a lowercase letter 'b' is placed upright on a glass slide, what letter does it look like through the eyepiece?",
        renderSvg: `<text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" font-size="76" font-weight="900" fill="#0D254F" font-family="Georgia, serif">b</text>`,
        options: [
          { desc: "Looks like 'q' (180° rotated)", transform: "rotate(180)", correct: true },
          { desc: "Looks like 'd' (left-right only)", transform: "scale(-1,1)", correct: false },
          { desc: "Looks like 'p' (upside down only)", transform: "scale(1,-1)", correct: false },
          { desc: "Stays 'b'", transform: "none", correct: false }
        ],
        explain: "Flipping 'b' both vertically AND horizontally (180° rotation) turns 'b' into 'q'!"
      }
    ],
    mag: [
      { eye: "5×", obj: "10×", prompt: "Eyepiece = 5×, Objective = 10×. What is the total magnification?", choices: ["15×", "50×", "100×", "500×"], answer: 1, explain: "Total magnification = Eyepiece × Objective = 5 × 10 = 50×." },
      { eye: "5×", obj: "40×", prompt: "Eyepiece = 5×, Objective = 40×. What is the total magnification?", choices: ["45×", "200×", "400×", "80×"], answer: 1, explain: "5 × 40 = 200×." },
      { eye: "15×", obj: "40×", prompt: "Revision Paper Q3(c): Eyepiece = 15×, Objective = 40×. Total magnification?", choices: ["55×", "400×", "600×", "150×"], answer: 2, explain: "15 × 40 = 600× (highest school light-microscope power!)." },
      { eye: "10×", obj: "?", prompt: "Eyepiece = 10× and Total Magnification = 100×. What is the objective magnification?", choices: ["10×", "40×", "90×", "1000×"], answer: 0, explain: "Objective = Total ÷ Eyepiece = 100 ÷ 10 = 10×." },
      { eye: "?", obj: "40×", prompt: "Objective = 40× and Total Magnification = 600×. What eyepiece is being used?", choices: ["5×", "10×", "15×", "20×"], answer: 2, explain: "Eyepiece = 600 ÷ 40 = 15× (from Booklet p.13 table!)." },
      { eye: "15×", obj: "4×", prompt: "Using the 15× eyepiece and 4× scanning objective, what is the total magnification?", choices: ["19×", "40×", "60×", "120×"], answer: 2, explain: "15 × 4 = 60×." }
    ]
  },

  /* ==================== MODE 5: 12 TEACHER RED-PEN BOSS TRAPS ==================== */
  BOSS_TRAPS: [
    {
      id: "boss_01", topic: "t3",
      examQ: "Microscope Ex. Q1: State the function of Part A (Eyepiece).",
      studentAns: "\"To look at the image.\"",
      choices: [
        "RED-PEN TRAP! Must write: 'For magnification.'",
        "FULL MARKS — 'to look at the image' is accepted.",
        "RED-PEN TRAP! Must write: 'To reflect light into the microscope.'",
        "RED-PEN TRAP! Must write: 'To hold the slide in place.'"
      ],
      answer: 0,
      explain: "Teacher crossed out 'To look at the image' and wrote 'Magnification' above it! Both eyepiece and objective are for MAGNIFICATION."
    },
    {
      id: "boss_02", topic: "t3",
      examQ: "Microscope Ex. Q1: Which part adjusts focus at HIGH magnification?",
      studentAns: "\"Part B (Coarse adjustment knob).\"",
      choices: [
        "FULL MARKS — coarse knob works at all magnifications.",
        "RED-PEN TRAP! Must be Part C (Fine adjustment knob) — NEVER use coarse at high power!",
        "RED-PEN TRAP! Must be the diaphragm.",
        "RED-PEN TRAP! Must be the nosepiece."
      ],
      answer: 1,
      explain: "At high magnification, always use the FINE adjustment knob (Part C) so you don't crush the slide or break the objective lens."
    },
    {
      id: "boss_03", topic: "t3",
      examQ: "Microscope Ex. Q4: Why do we cover the specimen with a coverslip?",
      studentAns: "\"It flattens the specimen and protects the objective lens.\"",
      choices: [
        "FULL MARKS — both points earned ticks.",
        "RED-PEN TRAP! Keep 'flattens', but replace the 2nd part with: 'prevents damage and drying up of the specimen.'",
        "RED-PEN TRAP! Coverslips stain the nucleus.",
        "RED-PEN TRAP! Coverslips magnify the image 10×."
      ],
      answer: 1,
      explain: "Teacher ticked 'flattens' but crossed out 'protects objective lens' and required: 'prevent damage and drying up of specimen'!"
    },
    {
      id: "boss_04", topic: "t4",
      examQ: "Cell Test Q1(e): Label the small green ovals inside a green plant cell drawing.",
      studentAns: "\"chlorophyll\"",
      choices: [
        "FULL MARKS — chlorophyll and chloroplast mean the same thing.",
        "RED-PEN TRAP! Chlorophyll is the pigment; the organelle MUST be labelled 'chloroplast'!",
        "RED-PEN TRAP! Should be labelled 'mitochondrion'.",
        "RED-PEN TRAP! Should be labelled 'vacuole'."
      ],
      answer: 1,
      explain: "Teacher circled & crossed out 'chlorophyll' in red pen on the Cell Test and wrote 'chloroplast' — never confuse the pigment with the organelle!"
    },
    {
      id: "boss_05", topic: "t4",
      examQ: "Cell Test Q1(b): State the function of structure F (Mitochondrion). (2 marks)",
      studentAns: "\"To provide site for respiration.\"",
      choices: [
        "FULL MARKS (2/2).",
        "RED-PEN TRAP (Only 1/2)! Must add 'to release energy' (produces energy by respiration)!",
        "RED-PEN TRAP (0/2)! Mitochondria perform photosynthesis.",
        "RED-PEN TRAP (0/2)! Mitochondria make proteins."
      ],
      answer: 1,
      explain: "Teacher placed a red caret after 'respiration' and deducted 1 mark! Always write the complete phrase: 'site of respiration TO RELEASE ENERGY'."
    },
    {
      id: "boss_06", topic: "t4",
      examQ: "Cell Ex. Q2(e): Why do muscle cells have more mitochondria than skin cells?",
      studentAns: "\"Muscle cells need more energy to move.\"",
      choices: [
        "FULL MARKS — 'to move' is the ideal biology term.",
        "RED-PEN TRAP! Teacher circled 'to move' — write: 'require more energy for CONTRACTION.'",
        "RED-PEN TRAP! Skin cells actually have more mitochondria.",
        "RED-PEN TRAP! Mitochondria do not release energy."
      ],
      answer: 1,
      explain: "Use precise biological terminology: muscle cells require more energy for CONTRACTION."
    },
    {
      id: "boss_07", topic: "t4",
      examQ: "Cell Ex. Q2(d): State the functions of Cell Wall (E) and Nucleus (G).",
      studentAns: "\"Cell wall gives structure; Nucleus stores genetic information.\"",
      choices: [
        "FULL MARKS on both.",
        "RED-PEN TRAP! Cell wall gives 'shape and support' (not just structure); Nucleus stores genetic info AND 'controls cell activities'!",
        "RED-PEN TRAP! Cell wall controls substances in and out.",
        "RED-PEN TRAP! Nucleus performs respiration."
      ],
      answer: 1,
      explain: "Teacher corrected 'structure' → 'give shape and support to plant cell' and added 'control activities' beside Nucleus!"
    },
    {
      id: "boss_08", topic: "t4",
      examQ: "Cell Ex. Q2(c–d) & Test Q1(c): Name structure H (rough ER), its particles, and Smooth ER's function.",
      studentAns: "\"Endoplasmic reticulum; particles are glucose; Smooth ER produces sugars and fats.\"",
      choices: [
        "FULL MARKS — close enough.",
        "TRIPLE RED-PEN TRAP! Specify 'ROUGH endoplasmic reticulum'; particles = 'Ribosomes (make proteins)'; Smooth ER = 'production & transport of LIPIDS'!",
        "RED-PEN TRAP! Smooth ER makes proteins.",
        "RED-PEN TRAP! Particles are starch grains."
      ],
      answer: 1,
      explain: "Always specify ROUGH vs. SMOOTH ER! Ribosomes make proteins; Smooth ER produces and transports LIPIDS (not sugars/fats)."
    },
    {
      id: "boss_09", topic: "t5",
      examQ: "Booklet p.25 Q6: The ______ carry oxygenated blood from the lungs to the heart.",
      studentAns: "\"pulmonary artery\"",
      choices: [
        "FULL MARKS — arteries always carry oxygenated blood.",
        "RED-PEN TRAP! Must be 'pulmonary VEINS' (lungs → left atrium = oxygenated!).",
        "RED-PEN TRAP! Must be 'venae cavae'.",
        "RED-PEN TRAP! Must be 'aorta'."
      ],
      answer: 1,
      explain: "Pulmonary ARTERY carries deoxygenated blood to the lungs; Pulmonary VEINS carry OXYGENATED blood back from the lungs to the left atrium!"
    },
    {
      id: "boss_10", topic: "t2",
      examQ: "Test 1 Q13: Why is suggesting an explanation right after asking a question NOT a scientific way of study? (2 marks)",
      studentAns: "\"Because the experiment may not be designed to explain the question as it was asked after.\"",
      choices: [
        "FULL MARKS (2/2).",
        "RED-PEN TRAP (1/2)! Exact model answer: 'No experiments are done, therefore no evidence to support the explanation.'",
        "RED-PEN TRAP! Scientists never ask questions.",
        "RED-PEN TRAP! Hypotheses cannot be tested."
      ],
      answer: 1,
      explain: "Teacher's exact 2-mark correction: (1) No experiments are done; (2) Therefore, no evidence to support the explanation."
    },
    {
      id: "boss_11", topic: "t3",
      examQ: "Test 1 Q16: A person sees near objects clearly but distant objects blurry. Eye defect & corrective lens?",
      studentAns: "\"Short sight; convex lens.\"",
      choices: [
        "FULL MARKS — short sight needs a convex lens.",
        "RED-PEN TRAP! Short sight is correct, but it requires a CONCAVE lens (NOT convex)!",
        "RED-PEN TRAP! This is long sight.",
        "RED-PEN TRAP! Needs a plane mirror."
      ],
      answer: 1,
      explain: "Short sight (myopia) is corrected with a CONCAVE lens (diverges light rays). Long sight uses a convex lens."
    },
    {
      id: "boss_12", topic: "t5",
      examQ: "Enrichment Q2(b)(i): What happens when the bicuspid valve cannot close completely? (2 marks)",
      studentAns: "\"It may cause blood to backflow when LV contracts, leading to lower blood pressure.\"",
      choices: [
        "FULL MARKS — no extra detail needed.",
        "RED-PEN TRAP! Specify backflow 'TO THE LEFT ATRIUM' + 'LESS VOLUME of oxygenated blood is pumped out through the aorta'!",
        "RED-PEN TRAP! Blood flows back into the right atrium.",
        "RED-PEN TRAP! More oxygenated blood leaves the aorta."
      ],
      answer: 1,
      explain: "Teacher added red carets requiring BOTH exact locations/effects: blood flows back TO THE LEFT ATRIUM → LESS VOLUME of oxygenated blood pumped out through the aorta!"
    }
  ]
};
