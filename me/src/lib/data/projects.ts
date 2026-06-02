import type { Project } from '$lib/types';

export const projects: Project[] = [
	{
		id: 'mayo_autonomic_ml',
		name: 'Understanding Autonomic Dysfunction Phenotyping: UMAP Topology + Geodesic ML',
		stack: 'Python · UMAP · HDBSCAN · KMeans · TDA · scikit-learn · SciPy',
		desc: 'UMAP + clustering pipeline on high-dimensional SCI clinical data. Identified SCI-dominant patient clusters correlated with autonomic dysfunction severity.',
		category: 'Research / Data Science / Computational Geometry',
		status: 'In Progress',
		date: 'May 2024 – Present',
		longDesc: `One of the most persistent problems in spinal cord injury (SCI) clinical research is that autonomic complications — orthostatic hypotension, autonomic dysreflexia, recurrent UTIs, pressure injuries — vary enormously across patients, yet there's no validated framework for identifying meaningful physiological subtypes. This project asks whether a topological manifold approach can surface stable, interpretable phenotypic clusters of autonomic dysfunction from high-dimensional physiologic data.

The dataset comes from 65 participants (32 uninjured controls, 27 SCI patients) who each completed six standardized physiologic tests — heart rate and blood pressure variability, IV phenylephrine responses, Valsalva maneuvers, cold pressor tests, and a bladder pressor test — yielding 18 quantitative features per person. After group-wise median imputation and z-score normalization, I applied UMAP dimensionality reduction with a Manhattan distance metric, then evaluated three clustering algorithms: KMeans, DBSCAN, and HDBSCAN. To systematically find the best configuration, I ran a full silhouette grid search over 1,664 hyperparameter combinations (varying n_neighbors, min_dist, and k), fitting UMAP once per unique (n_neighbors, min_dist) pair for efficiency.

KMeans with k=4 produced the most interpretable result — an SCI-exclusive Cluster 0 containing 24 of 27 SCI patients and zero controls, with the highest dysfunction scores across every held-out clinical metric (ADFSCI-total mean 50.50 vs. 9.56 for the lowest-severity cluster; UTI frequency 1.92/year vs. 0.17/year). HDBSCAN converged on a clean 2-cluster solution in 3D with similar SCI-control separation, while DBSCAN collapsed to a single cluster — which I documented as a density-boundary limitation of this particular embedding geometry.

The more novel contribution is computing geodesic distances on UMAP's internal fuzzy simplicial set graph rather than in the 2D embedded space. UMAP edge weights encode manifold proximity, and converting them to graph lengths via d = −log(w) then running Dijkstra's algorithm gives pairwise distances that respect the non-linear structure of the manifold. I also built a manifold-grafting method that injects unseen hypothetical patients into the existing graph using pynndescent for k-NN search and UMAP's σ/ρ binary-search smoothing to compute fuzzy edge weights — allowing new patients to be positioned geodesically without refitting the entire model.

This work was also submitted as a formal 24-page report for a Computational Geometry course at UF (April 2026). That writeup covers the full theoretical background — UMAP's construction as a fuzzy simplicial set, persistent homology, relative neighborhood graphs as alternatives to fixed-k NN search — as well as two documented formal observations: Observation 1, that geodesic distances between most cluster pairs are infinite because the UMAP graph consists of disconnected components; and Observation 2, that Euclidean and geodesic distance orderings disagree among connected clusters, reflecting the non-linear compression that UMAP applies to the low-dimensional embedding. The report also explicitly documents a silhouette circularity bias in the hyperparameter selection process — where the metric used to choose UMAP parameters optimizes the same local-compactness criterion those parameters maximize, biasing the grid search toward tight embeddings rather than necessarily clinically meaningful ones.`,
		links: [
			{ label: 'Report (PDF)', url: 'https://drive.google.com/file/d/1Is7qNjDChzTrS04Ef8szCadFNy4k3jxv/view?usp=sharing' }
		]
	},
	{
		id: 'bwave_fmd_tool',
		name: 'BWave.US: An Open-Source FMD Assessment Tool',
		stack: 'Python · OpenCV · SciPy · NumPy · pandas · signal processing',
		desc: 'Open-source brachial ultrasound edge-detection pipeline for flow mediated dilation assessment. Improved automated vessel wall detection. Published at medRxiv.',
		category: 'Research / Software',
		status: 'Published',
		date: '2024 – 2025',
		longDesc: `Flow mediated dilation (FMD) — the percentage increase in brachial artery diameter after a brief arm cuff occlusion — is a non-invasive biomarker for cardiovascular endothelial health. Measuring it accurately requires tracking the artery's wall positions precisely across hundreds of ultrasound frames, and the leading open-source tool for this, FloWave.US, struggles with motion artifact and noise in anything other than a carefully controlled lab environment. That restriction matters clinically: SCI patients, who face disproportionate cardiovascular risk, are often assessed in clinical settings where the arm and probe can't be mechanically immobilized.

BWave.US was built to close that gap. The processing pipeline starts with per-frame contrast equalization and Gaussian blur to normalize ultrasound speckle noise, then applies Sobel edge detection to extract vessel wall gradients, Otsu binary thresholding to separate wall pixels from background, and watershed image segmentation to identify continuous wall regions and resolve overlapping structures. Continuous wall pixel outlines are fit with a linear least-squares approximation of arterial walls, producing a per-frame diameter measurement. A reproducibly-defined region of interest is locked across all video frames, removing the variability that comes from users manually selecting the measurement zone each time.

Post-processing applies a second-order Butterworth high-pass filter (cutoff 0.05 Hz) to remove low-frequency baseline drift, followed by two rounds of outlier removal. Peak FMD is calculated by averaging diameters over the 10-second baseline and over the five maximal post-occlusion dilation beats, then applying consensus-recommended allometric scaling to account for baseline diameter differences between participants.

Validated against FloWave.US on 38 participants (24 SCI, 14 controls), BWave.US increased the rate of complete, usable post-occlusion trials from 74% to 94% (p=0.02) and improved interrater reliability at baseline (ICC 0.82 vs. 0.51, RMSE 0.38mm vs. 0.76mm). Bland-Altman analysis identified a fixed positive bias of 4.43 pixels relative to FloWave.US with no proportional bias, meaning FMD percentage calculations remain valid despite the raw diameter offset. BWave.US went on to serve as the measurement engine for a published PM&R study that found a significant negative correlation between ADFSCI autonomic symptom scores and allometrically-scaled %FMD in SCI patients (R²=0.24, p=0.03) — the first study to directly link blood pressure instability symptoms to objective vascular endothelial dysfunction in this population. The tool and its annotated Jupyter walkthrough notebooks are fully open-source on GitHub.`,
		links: [
			{ label: 'GitHub', url: 'https://github.com/bishyboi/BWave' },
			{ label: 'medRxiv', url: 'https://doi.org/10.1101/2025.03.18.25324231' }
		]
	},
	{
		id: 'mayo_patient_data_webapp',
		name: 'Patient Data Analysis Web App (Mayo Clinic)',
		stack: 'Python · NiceGUI · FastAPI · pandas · NumPy · matplotlib',
		desc: 'Secure internal web application to interface clinical patient data with Python-based analysis pipelines at the Mayo Clinic.',
		category: 'Research / Software',
		status: 'Completed',
		date: '2024 – Present',
		longDesc: `Before any machine learning could be applied to SCI vascular data at Mayo Clinic, the raw data needed to be processable at all. The lab's data acquisition equipment outputs LabChart binary files — a proprietary format that isn't directly readable by standard data science tools — and each participant's session spans 18 distinct physiologic tests. The first engineering task was building a custom parser to convert those raw binary recordings into clean NumPy arrays and pandas DataFrames, which became the foundation for everything downstream.

The NiceGUI-based web application was built on top of that parser to give researchers an interactive, auditable way to run analyses without executing ad-hoc scripts. Researchers can load any patient's ingested recordings, apply the physiologist-defined calculation formulas for each of the 18 tests, and generate the derived metrics that feed into downstream studies. Results are persisted to a per-patient database, so every figure and analysis can be reproduced exactly.

One of the more important architectural decisions was adding a live population statistics layer. Previously, adding a new participant meant manually re-running analyses and regenerating cohort-level comparison graphs for everyone. The app handles this automatically: every new patient entry triggers an update to a separate file maintaining z-scores and population-level statistics across the full cohort, then automatically regenerates all population-comparison figures. What had been a tedious manual recomputation became a one-click operation.

The 18-feature per-participant dataset produced by this tool became the direct input for the UMAP and geodesic phenotyping pipeline that followed roughly six months later. The application itself remains internal — it handles identifiable clinical data and was built to meet the confidentiality and integrity standards required for active IRB-governed research.`,
		links: []
	},
	{
		id: 'scene_graph_generation',
		name: 'Scene Graph Generation from Video (UF DSL)',
		stack: 'Python · GroundingDINO · LLaVA · Llama · spatiotemporal feature engineering',
		desc: 'Automated visual-to-relational dataset pipeline integrating object detection and vision-language models to generate structured relationship triples. Improved precision by 46.9%.',
		category: 'Research / Data Science',
		status: 'Completed',
		date: 'August 2024 – December 2024',
		longDesc: `Scene graph generation — automatically extracting structured subject–predicate–object relationship triples from video — is a foundational problem in video understanding. A system that can reliably produce representations like "(man, sitting_on, chair)" or "(water bottle, on, table)" turns raw, unstructured visual data into something a downstream reasoning system can actually work with. This project built a multi-stage pipeline combining open-vocabulary object detection and vision-language models to tackle that problem on short video clips from the STAR dataset.

The architecture has three stages. In the first, LLaVA is prompted across frames to identify the main objects that persist throughout a video, then again to identify context objects that interact with them. That combined object list is fed to GroundingDINO, which accepts a text prompt alongside each image frame and returns precise bounding boxes for every named object. This tiered approach grounds the detection in the specific scene rather than relying on a fixed object vocabulary.

The second stage prompts LLaVA with the detected objects and a predefined set of STAR-dataset spatial and interaction relations (wearing, sitting_on, leaning_on, left_of, above, in_contact_with, and others) to generate candidate relationship triples. The third stage is a critical cleaning pass: it removes duplicate and contradictory triples, standardizes object names through synonym mapping, enforces strict formatting, and validates that each triple's subject belongs to the main-objects set and its relation is valid per the STAR schema. Without this filter, LLaVA outputs contain substantial noise — the same triple repeated, or directly contradictory claims about the same object pair.

On top of this, a compositional reasoning extension converts pairwise bounding-box distances across frames into natural-language descriptions for LLaVA to interpret ("The man is further from the water bottle"). This tracklet-like representation captures motion information and helps differentiate actions even under camera movement. Benchmarked against RelTR and a LLaVA+Llama text-only baseline on 500+ STAR videos, the full pipeline achieved a 46.9% improvement in precision and 35.4% improvement in F1-score.`,
		links: [
			{ label: 'Report (PDF)', url: 'https://drive.google.com/file/d/1bv_xDqrIXosyNBFrQru5BjAOIDl7DmT_/view?usp=sharing' }
		]
	},
	{
		id: 'schizophrenia_bioinformatics',
		name: 'Bioinformatic Analysis of Schizophrenia (RNA-seq + ML)',
		stack: 'R · DESeq2 · tidyverse · caret · SVM · KNN · Naive Bayes · PCA · UMAP · ggplot2',
		desc: 'Analyzed RNA-seq data from 55 patients (29K+ genes) to classify schizophrenia vs controls. Achieved ~83% AUC via cross-validated ML classifiers.',
		category: 'Research / Data Science',
		status: 'Completed',
		date: 'August 2023 – December 2023',
		longDesc: `This project is a study in high-dimensional classification under severe data constraints. The dataset consists of RNA-sequencing profiles from 55 patients — roughly 29,000 gene expression features per sample, with only 55 samples total. That p ≫ n ratio is a fundamental challenge: standard classifiers will overfit nearly any training set of this size, and standard validation approaches can inadvertently leak information across folds if not designed carefully.

The preprocessing pipeline used DESeq2 for raw count normalization (median-of-ratios method), variance-stabilizing transformations, and quality-control filtering of low-expression and outlier genes — the standard rigorous approach for RNA-seq data before any downstream analysis. With a cleaned and normalized expression matrix, PCA and UMAP were applied to visualize whether schizophrenia and control samples separate in lower-dimensional projections of the expression space. The cluster structure visible in those projections informed confidence that the 29K-dimensional data contains a real schizophrenia signal, before any classifier saw it.

Three machine learning classifiers were then developed using the caret framework: Support Vector Machine (with linear and radial kernels), K-Nearest Neighbors, and Naive Bayes. All were evaluated under stratified k-fold cross-validation to preserve class balance across folds given the small sample size, with hyperparameter tuning conducted within nested cross-validation loops to prevent the optimistic bias that arises when the same data is used for both tuning and evaluation. Final performance was reported across AUC, sensitivity, specificity, and confusion matrices. The best-performing approach achieved approximately 83% AUC — competitive for this dataset size — with the full workflow version-controlled on GitHub and documented in a formal written report covering methodology, results, and the small-sample limitations that any reader should keep in mind when interpreting results.`,
		links: [
			{ label: 'GitHub', url: 'https://github.com/rqian239/bioinformatics-project' },
			{ label: 'Report (Google Docs)', url: 'https://docs.google.com/document/d/1H_WzE0txwWHN8vnuQCHgzM5h3a34JmQzCmN43IuIMxg/edit?tab=t.0#heading=h.n20rhmonrfx6' },
			{ label: 'Presentation (Google Slides)', url: 'https://docs.google.com/presentation/d/18EJo9LPVhRuSxwOfjyw32d62_LEJOGSLHnHfXFVA5Wk/edit?usp=sharing' }
		]
	},
	{
		id: 'eeg_motor_research',
		name: 'EEG Functional Connectivity: Cooperative/Competitive Motor Tasks',
		stack: 'MATLAB · EEGLAB · SIFT · Bash · EEG · heart rate sensors · force sensors',
		desc: 'Functional connectivity analysis of EEG data during cooperative and competitive motor tasks (table tennis) at UF\'s Human Neuromechanics Lab.',
		category: 'Research / Data Science',
		status: 'Completed',
		date: 'August 2022 – August 2024',
		longDesc: `For two years I worked in the University of Florida's Human Neuromechanics Laboratory studying how the brain coordinates its own activity during dynamic physical tasks — specifically table tennis, which involves split-second visual processing, motor planning, and social prediction all happening simultaneously. The central research question was whether the pattern of effective connectivity between cortical regions changes when a player competes against a human opponent versus a predictable ball machine.

The hypothesis driving this was intuitive: a human opponent provides postural and body-language cues that might reduce the brain's reliance on purely visual trajectory processing. If that's true, we'd expect lower parietal–occipital connectivity (visual-spatial) during human-opponent play, because some of the predictive work gets offloaded to social inference rather than raw ball tracking. Testing that required getting clean EEG from people actively playing table tennis — a notably hard mobile brain imaging problem, since the participant is moving continuously during data collection.

The solution was a dual-layer high-density EEG setup (120 scalp electrodes + 120 noise electrodes + 8 EMG channels) developed by the Studnicki et al. paradigm, where the noise layer enables sophisticated motion-artifact removal that standard single-layer rigs can't achieve. With 25 participants' data in hand, the analysis pipeline ran through EEGLAB: channel preprocessing, Independent Component Analysis decomposition, source localization, and epoching around discrete hit events for each condition. Effective connectivity — directed, causal influence between brain regions — was estimated using SIFT's sliding-window multivariate autoregressive modeling with direct Directed Transfer Function (dDTF), which distinguishes direct connections from indirect ones and gives asymmetric directional estimates. MVAR model orders were selected under both the Hannan-Quinn and Akaike Information Criteria.

The preliminary results showed increased connectivity during ball-machine trials between the cuneus and right posterior parietal regions — consistent with heightened visuo-spatial processing when human body cues are absent — and enhanced connectivity in the left supplementary motor cortex, suggesting greater motor planning demand. Alongside the analysis work, I built automated Bash scripting and GitHub workflows to standardize the multi-stage preprocessing pipeline across participants, and co-developed Arduino-based EMG and heart rate biofeedback devices for the lab's public outreach events.`,
		links: []
	},
	{
		id: 'uf_team_formation_ml',
		name: 'ML-Optimized Student Team Formation (UF Engineering Education Research)',
		stack: 'Python · K-means clustering · pandas · survey data processing',
		desc: 'Modified K-means clustering model to optimize student team assignments in UF engineering courses. Increased classroom satisfaction by 30%.',
		category: 'Data Science / Software',
		status: 'Completed',
		date: 'August 2023 – Present',
		longDesc: `The conventional approach to student team formation — grouping people by similarity — tends to produce teams where everyone has the same strengths and the same blind spots. This project inverts that logic: it uses K-means clustering not to assign teams, but to detect student archetypes, then builds diverse teams by ensuring each group contains one student from each archetype.

The system ingests raw Canvas survey exports from UF's EGN2020C engineering education course. The preprocessing pipeline handles two categories of Likert-style responses with custom ordinal encoders: experience questions (Expert → Advanced → Moderate → Hobbyist) and agreement questions encoded on a −2 to +2 bipolar scale rather than treated nominally, which preserves the signed structure of the response. Categorical fields like primary major and student organizations are one-hot encoded, and the full feature matrix is standardized for unit variance per feature.

The key algorithmic insight is the inversion of standard clustering use. K-means runs with k=5 on the standardized features to identify five latent student archetypes. Then a stratified round-robin team-builder iterates through those clusters, popping one student from each per team until the team reaches size 5, then starting a new team. The result is that every team of five contains exactly one student from each archetype — maximizing within-team diversity. A naive use of clustering would have assigned each cluster as its own team, which is precisely what we wanted to avoid.

Deployed in the Spring 2025 section of approximately 50 students, the system produced 10 teams and contributed to a 30% increase in classroom satisfaction compared to prior sections. Additional statistical analysis on the survey data identified the specific factors — diverse teams and hands-on learning experiences — that most strongly predict student confidence and retention in the engineering program, informing curriculum changes and project-based workshop design. I also produced training materials and instructional videos to standardize TA onboarding for future sections.`,
		links: []
	},
	{
		id: 'baldi_handwriting',
		name: 'BALDI: Free-Space Handwriting Evaluation System',
		stack: 'Python · OpenCV · MediaPipe · TensorFlow · Keras · NiceGUI · FastAPI · DTW',
		desc: 'Educational free-space handwriting evaluation system using pinch gesture or IR stylus tracking, DTW template matching, and CNN classification.',
		category: 'Software / Computer Vision / Machine Learning',
		status: 'Completed',
		date: '2025 – 2026',
		longDesc: `BALDI is a handwriting evaluation system built around a simple idea: what if you could practice writing characters in free space in front of a camera and get real-time feedback on accuracy? The target use case is multi-writing-system language learning — building muscle memory for Arabic, Hangul, or kanji by drawing characters in the air without any physical surface.

The system supports two parallel tracking modalities. The primary input is a hand pinch gesture detected via MediaPipe hand landmark tracking: when the user brings their thumb and index finger together past a normalized threshold of 0.042 (hand size), a stroke begins; it ends when they separate past 0.062. This hysteresis band prevents oscillation at the boundary — a subtle but necessary engineering detail that makes the gesture feel stable rather than jittery. The secondary modality is an IR-tipped stylus tracked through background subtraction, using an exponential moving average adaptive background model (bg ← 0.97·bg + 0.03·frame), morphological filtering, circularity gating, and a 120-pixel maximum inter-frame jump constraint.

Once a stroke is captured, a four-stage normalization pipeline reduces it to a canonical representation invariant to size, position, speed, and rotation: arc-length resampling to 100 points, mean-centering, scaling to unit max-norm, and SVD-based principal-axis rotation. This representation is then evaluated two ways in parallel. DTW template matching compares the normalized trajectory against every stored letter template, with confidence computed as exp(−2.0 × dtw_dist). A CNN image classifier independently renders the trajectory to a 64×64 grayscale image and passes it through a 2D convolutional stack with a 26-class softmax output. Both results are displayed live in the NiceGUI interface alongside a top-3 prediction ladder with confidence meters.

For cold-start template generation — before any real user samples exist — the system generates synthetic letter templates from matplotlib's TextPath API, which extracts glyph outlines from system fonts. A separate crowdsource collector app lets team members record their own strokes, which are curated into the main template set over time. All evaluation results are logged to JSONL for per-stroke analysis.`,
		links: [
			{ label: 'GitHub', url: 'https://github.com/AaryanAn/BALDI' },
			{ label: 'Presentation (Google Slides)', url: 'https://docs.google.com/presentation/d/1UlxjqH60OKSlLVXjyVvgAeZdjClexNPi4gJrKc7libo/edit?usp=sharing' }
		]
	},
	{
		id: 'ignite_spell_caster',
		name: 'IGNITE: Interactive Magic Spell Caster',
		stack: 'Vanilla JS · TensorFlow.js · MediaPipe Hands · HTML5 Canvas · CSS3 · IndexedDB',
		desc: 'Harry Potter-themed spell-casting browser app. Draw shapes in the air to trigger particle animations. Fully client-side with in-browser CNN training for custom spells.',
		category: 'Software / Computer Vision / Machine Learning / Web',
		status: 'Completed',
		date: '2025 – 2026',
		longDesc: `IGNITE takes the gesture recognition pipeline built for BALDI and asks: what if instead of evaluating handwriting, it cast magic spells? The result is a fully client-side browser application — no server, no backend — where users draw shapes in the air using a webcam and trigger Harry Potter-themed particle effects. Draw an upward chevron (^) for Lumos to fill the screen with light, a downward chevron (v) for Nox to darken it, or the letter R for Revelio to reveal a hidden inscription.

The entire BALDI architecture is ported to the browser: MediaPipe Hands via CDN with EMA smoothing and hysteresis pinch detection, an EMA-based background model for IR stylus tracking (with a novel still-based draw toggle — hold the wand motionless for ≥1 second to start/stop drawing, with a visual progress arc giving feedback), arc-length resampling to 64 points, and centroid normalization. What changes is how recognition works. IGNITE runs two recognizers in parallel: a rule-based geometric classifier that identifies the three built-in spells instantly without any model, using corner counts, Y-reversals, apex/valley positions, and spatial geometry; and a TensorFlow.js 1D CNN that handles user-defined custom spells, with three Conv1D blocks (32→64→128 filters) plus BatchNormalization, GlobalAveragePooling, and a softmax output.

The in-browser training pipeline is particularly interesting. Users enter a training mode, draw examples of a custom spell, and label them with a name and an inline SVG preview of the trajectory. When training starts, each example is augmented 4× through ±15% scale jitter, σ=0.03 Gaussian noise, and 50% time-reversal. The model trains for 100 epochs entirely in the browser, and the trained weights are persisted to IndexedDB — so custom spells survive across browser sessions without ever leaving the device. All training data stays in localStorage. Privacy is structural, not policy.

When a spell is recognized, one of seven particle effect systems fires: each particle has its own gravity, velocity damping, and lifetime decay, producing effects that range from spiraling sparks to cascading glitter. The visual design uses glassmorphism with backdrop filters and Cinzel and IM Fell English typefaces to commit fully to the Harry Potter aesthetic.`,
		links: [
			{ label: 'Live Demo', url: 'https://bishyboi.github.io/IGNITE' },
			{ label: 'GitHub', url: 'https://github.com/bishyboi/IGNITE' },
			{ label: 'Presentation (Google Slides)', url: 'https://docs.google.com/presentation/d/1UlxjqH60OKSlLVXjyVvgAeZdjClexNPi4gJrKc7libo/edit?usp=sharing' }
		]
	},
	{
		id: 'biomimetic_bird_robot',
		name: 'Biomimetic Bird Robot (BionicSwift-inspired)',
		stack: 'Arduino · Raspberry Pi · CAD · 3D printing · RC electronics · Python',
		desc: 'Led interdisciplinary team to design and prototype a biomimetic bird robot. Identified Nylon 66 as optimal filament via systematic material analysis.',
		category: 'Hardware / Robotics',
		status: 'In Progress',
		date: 'August 2022 – Present',
		longDesc: `As Team Lead of UF's Experimental 3D-Printing Design Team, I led a multi-year effort to design a biomimetic flying bird robot inspired by FESTO's BionicSwift. The team spanned mechanical, aerospace, and materials engineering disciplines, and the challenge was ambitious: design an airframe and wing mechanism that could be manufactured with additive manufacturing and carry its own electronics for autonomous flight.

The mechanical design — modeled fully in Fusion 360 — covers the articulated wing structure, fuselage, and the attachment and control mechanisms that translate servo actuation into wing flapping. The electronics package includes Arduino and Raspberry Pi controllers, motors with appropriate ESCs, cameras, and RC control hardware. By the time the team's graduation timeline caught up with the project, the CAD was complete, the electronics were fully specified, and the system was ready to print and assemble for a first flight test. That final step — printing, assembling, and flying — wasn't completed before the team graduated.

Despite not reaching flight, the project produced two durable outputs. The Fusion 360 CAD model stands as a complete design artifact that a future team could pick up directly. More broadly reusable was the material-selection methodology developed to decide what filament to print the structural components from: nylon, glass fiber composites, carbon fiber composites, and Nylon 66 were systematically evaluated across flexural modulus, weight, and material cost. Nylon 66 emerged as the optimal choice based on its strength-to-weight ratio and cost efficiency — a selection criterion the design team has applied to subsequent airborne projects.`,
		links: []
	},
	{
		id: 'bb8_robot',
		name: 'BB-8 Robotic Platform',
		stack: 'Arduino · Raspberry Pi · CAD · 3D printing · RC electronics · Python',
		desc: 'Designed and built a functional BB-8 inspired robotic platform as part of UF\'s Experimental 3D-Printing Design Team.',
		category: 'Hardware / Robotics',
		status: 'Completed',
		date: 'August 2022 – Present',
		longDesc: `Built as part of UF's Experimental 3D-Printing Design Team, this project set out to reproduce the BB-8 rolling sphere and detachable head from Star Wars as a functional robotic platform — which turns out to be a genuinely non-trivial control problem. The spherical body needs to roll freely in any direction while the head stays oriented upright, requiring a balance between the rolling mechanism and the magnetic/mechanical coupling that keeps the head attached without locking its rotation.

The structural components were designed in CAD and manufactured through multi-component 3D printing workflows, with the chassis geometry and head attachment mechanism both iterated across several prints to get tolerances and part fit right. The electronics integrate motor drivers, an IMU for orientation sensing, and an RC control receiver, all coordinated by an Arduino and Raspberry Pi. The result is a functional rolling prototype with a stabilized head — a demonstration that desktop additive manufacturing can produce structural parts precise enough for a mechatronic system with real balance and control requirements.`,
		links: [
			{ label: 'GitHub', url: 'https://github.com/bishyboi/bb8' }
		]
	},
	{
		id: 'openai_chatbot_hardware',
		name: 'Julito-D2: Embedded Voice-to-Voice AI Chatbot',
		stack: 'Python · OpenAI API · Raspberry Pi · TTS · audio hardware',
		desc: 'Deployed the OpenAI API on a Raspberry Pi to create an interactive physical chatbot with real-time voice responses.',
		category: 'Hardware / Software',
		status: 'Completed',
		date: '2023 – 2024',
		longDesc: `Julito-D2 is a self-contained physical AI chatbot built around a Raspberry Pi: you speak to it, it responds in synthesized voice, and the whole interaction loop runs on embedded hardware without a dedicated computer nearby. The device captures spoken input via microphone, transcribes it through a speech-to-text engine, sends the text to the OpenAI chat completions API, receives the response, and synthesizes spoken audio output through a speaker.

The interesting engineering challenge here is latency and integration: chaining microphone capture, STT, an API call, and TTS synthesis on a single-board computer requires careful attention to audio I/O buffering and the round-trip time of the OpenAI call. The result is a device that behaves like a conversational AI companion in physical form — built as part of the 3D-Printing Design Team's work exploring embedded AI integration, and named in the Star Wars droid tradition alongside the BB-8 project.`,
		links: [
			{ label: 'GitHub', url: 'https://github.com/bishyboi/Julito-D2' }
		]
	},
	{
		id: 'emg_biofeedback_device',
		name: 'Arduino EMG/Heart Rate Biofeedback Device',
		stack: 'Arduino · EMG sensors · heart rate sensors · real-time signal processing',
		desc: 'Interactive biofeedback device using Arduino and EMG/heart rate sensors for real-time physiological signal demonstrations at community outreach events.',
		category: 'Hardware / Research',
		status: 'Completed',
		date: '2022 – 2024',
		longDesc: `These two devices were built for one purpose: making physiology tangible to non-expert audiences at UF Human Neuromechanics Lab outreach events. Abstract signals like muscle activation and heart rate don't mean much to most people until they can see them respond to their own body in real time.

The first device reads an EMG sensor placed on the user's bicep, processes the electromyographic signal on an Arduino, and drives a servo motor that rotates proportionally to detected muscle contraction. When someone flexes, the motor visibly turns. The mechanical feedback makes the invisible electrical activity of a muscle immediately concrete — visitors can explore the signal by changing how hard they flex, how fast, or what happens when they fatigue.

The second device is built around a fingertip photoplethysmography (PPG) optical sensor that measures pulse through blood-volume-modulated light absorption. An Arduino extracts heart rate from the signal in real time and drives a progressive LED display in the style of a carnival strength game — as heart rate increases from exercise or excitement, more lights illuminate. This format turns cardiovascular monitoring into something people actively want to interact with rather than passively observe.

Both devices were used repeatedly in HNL community outreach events and required reliable real-time embedded signal processing across varied lighting, noise, and participant conditions.`,
		links: []
	}
];
