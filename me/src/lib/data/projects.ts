import type { Project } from '$lib/types';

// Source of truth: bishoy_projects.md (Claude project). Keep public text to aggregate numbers only.
export const projects: Project[] = [
	{
		id: "tandem",
		figure: { kind: "tandem", caption: "TANDEM finds every heartbeat, sets aside artifacts like the weak beat outlined here, and picks the cleanest 60-second window exactly instead of by eye. Illustration, not patient data." },
		short: "TANDEM",
		name: "TANDEM: cardiovascular signal analysis platform",
		tagline: "Turns raw heart-rate and blood-pressure recordings into reproducible research metrics, in minutes instead of days.",
		icon: "pulse",
		areas: ["software", "research"],
		featured: true,
		pinned: true,
		status: "Internal tool",
		statusTone: "active",
		date: "2024 – 2026",
		role: "Associate Data Science Analyst, Mayo Clinic. Primary developer",
		metrics: [
			{ value: "2.5 days → 5 min", label: "per-participant processing time (lab estimate)" },
			{ value: "399", label: "unit tests across 22 modules" },
			{ value: "637", label: "values checked against the lab’s Excel and MATLAB results" }
		],
		pipeline: ["Parse LabChart binary files", "Align events and notes", "Detect and flag heartbeats", "Run 6 test protocols", "Save results with their settings", "Build population reports"],
		highlights: [
			"Automated a spreadsheet workflow that took about 2.5 working days per participant. It now takes about 5 minutes.",
			"A Python port of the lab’s MATLAB spectral code reproduced all 16 heart-rate and blood-pressure variability metrics exactly.",
			"Checking results against the lab’s spreadsheets turned up about 20 errors in the spreadsheets themselves.",
			"Every result is saved with the settings that produced it, so any number can be traced and recomputed.",
			"Ships as a single-file Windows app, so researchers don’t install Python."
		],
		stack: ["Python", "Streamlit", "pandas", "NumPy", "SciPy", "Parquet", "Altair", "ECharts", "PyInstaller"],
		note: "Internal tool, so there is no public link. Results were checked against the lab’s prior analyses; it is not clinically validated.",
		longDesc: `The lab studies the autonomic nervous system, which controls heart rate and blood pressure without conscious effort. Each participant completes a set of standardized tests while instruments record ECG, continuous blood pressure, blood flow and breathing strain. Turning those recordings into research numbers used to be manual: export to spreadsheets, pick rows by eye, type in averages, and estimate areas with rectangle sums. That took about 2.5 working days per participant.

The first version of this project was a NiceGUI web app (2024 – 2026). It introduced a custom parser for the lab's proprietary LabChart binary files, applied the physiologists' formulas per test, and kept cohort-wide z-scores and comparison graphs up to date automatically. The 18-measure dataset it produced became the input for the autonomic phenotyping work.

TANDEM is the full rebuild in Streamlit, and the version that has been validated. It reads the binary format in chunks, finds recording boundaries the format doesn't mark, and lines researcher notes up with the right block. It detects heartbeats, labels bad beats, falls back on blood pressure when the ECG drops out, and runs six protocols: heart-rate and blood-pressure variability, hand and foot cold pressor, bladder pressor, phenylephrine, and Valsalva. The spectral analysis is a Python port of the lab's MATLAB code, areas use the trapezoid rule on real timestamps, and the best 60-second window is found exactly rather than by eye.

Results are stored per participant as Parquet, CSV and JSON, written atomically, with a snapshot of the settings used and a method version. Stale results clear automatically when inputs change. A report builder, population dashboard and radar profiles export to PNG and SVG.

To validate it, 637 values were compared with the lab's Excel and MATLAB results across all six protocols. Every saved result reproduced exactly when recomputed, the MATLAB port matched all 16 variability metrics on MATLAB's own beat markers, and each remaining difference was traced to a cause, including about 20 errors in the original spreadsheets. Processing now takes about 5 minutes per participant.`,
		links: []
	},
	{
		id: "bwave_fmd_tool",
		figure: { kind: "bwave", caption: "BWave measures the artery wall to wall in every frame. When the cuff is released the vessel widens, and that change is flow-mediated dilation. Illustration; the real change is a few percent." },
		short: "BWave.US",
		name: "BWave.US: open-source flow-mediated dilation tool",
		tagline: "Measures artery diameter in ultrasound video, frame by frame, to quantify blood-vessel health.",
		icon: "artery",
		areas: ["research", "software"],
		featured: true,
		pinned: true,
		status: "Preprint · v1.0.0",
		statusTone: "published",
		date: "2024 – 2026",
		role: "Sole developer. First author of the preprint",
		metrics: [
			{ value: "74% → 94%", label: "complete usable trials vs. FloWave.US (p = 0.02)" },
			{ value: "0.82 vs 0.51", label: "baseline interrater reliability (ICC)" },
			{ value: "38", label: "participants in the validation study" }
		],
		pipeline: ["Lock the region of interest", "Denoise each frame", "Find edges (Sobel + Otsu)", "Segment walls (watershed)", "Fit walls by least squares", "Filter and compute %FMD"],
		highlights: [
			"First-author preprint on medRxiv. BWave was also the measurement engine for a published PM&R study.",
			"Version 1.0.0 (Dec 2026) rebuilt the 224-line script as a tested 2,300-line package with a browser interface.",
			"Filters are now optional and supervised by the user, so good frames aren’t dropped automatically and more of each recording is kept.",
			"Each removed frame is labeled with one of 7 reasons, and 15 defects in the original script were fixed.",
			"Presented at the BMES 2024 Annual Meeting in Baltimore."
		],
		stack: ["Python", "OpenCV", "scikit-image", "SciPy", "NumPy", "pandas", "Streamlit", "JavaScript", "PyInstaller", "pytest"],
		longDesc: `Flow-mediated dilation (FMD) measures how much the brachial artery widens after a cuff on the arm is released. It is a non-invasive marker of blood-vessel health, but the change is only a few percent, and ultrasound video is noisy. The leading open-source tool, FloWave.US, struggles with motion, which limits accurate measurement to labs where the arm and probe are held still. That matters for people with spinal cord injury, who carry higher cardiovascular risk and are often assessed in ordinary clinical settings.

BWave.US measures the artery wall to wall in every frame. A locked region of interest keeps measurements consistent. Each frame is equalized and smoothed, Sobel edges and Otsu thresholding separate the walls from background, and watershed segmentation finds continuous wall regions. A least-squares fit of the walls gives the diameter. Post-processing removes slow drift with a high-pass Butterworth filter and drops outliers, then computes FMD from the baseline and the five largest post-release beats, with allometric scaling for differences in baseline size.

In the preprint's validation on 38 participants (24 with SCI, 14 controls), BWave.US raised the share of complete, usable post-occlusion trials from 74% to 94% (p = 0.02) and improved baseline interrater reliability (ICC 0.82 vs. 0.51). It showed a fixed offset against FloWave.US but no proportional bias, so FMD percentages stay valid. It was the measurement engine for a published PM&R study linking autonomic symptoms to vascular dysfunction after SCI.

Version 1.0.0 (December 2026) turns the original 224-line script into a tested Python package with a Streamlit interface: a canvas region editor with a magnifier, live per-frame preview, re-measuring a single section with a new region, MATLAB and NumPy export, and a single-file Windows app. In the original, the filter chain always ran, so frames were always lost to it. Now every filter is optional, the user sees its effect live, and each removed frame is labeled with one of 7 reasons, so more of each recording is kept. Version 1.0.0 has not yet been re-run against the preprint's comparison.`,
		links: [{ label: "GitHub", url: "https://github.com/bishyboi/BWave" }, { label: "medRxiv preprint", url: "https://doi.org/10.1101/2025.03.18.25324231" }]
	},
	{
		id: "mayo_autonomic_ml",
		figure: { kind: "pheno", caption: "Each dot is a patient, placed by UMAP and grouped with K-means. In Phase 1 one group contained only people with spinal cord injury and carried the highest symptom burden. Schematic, not study data." },
		short: "Autonomic phenotyping",
		name: "Finding subtypes of autonomic dysfunction after spinal cord injury",
		tagline: "Clusters patients on 18 autonomic test measures to see whether they fall into meaningful subtypes.",
		icon: "scatter",
		areas: ["research"],
		featured: true,
		status: "In progress",
		statusTone: "active",
		date: "2024 – present",
		role: "Research intern, then Associate Data Science Analyst, Mayo Clinic",
		metrics: [
			{ value: "59", label: "participants, 18 autonomic measures each" },
			{ value: "1,664", label: "configurations in the hyperparameter search" },
			{ value: "11 → 3", label: "outcome differences after Holm correction" }
		],
		pipeline: ["Impute within each group", "Standardize features", "Reduce with PCA / UMAP", "Cluster with K-means", "Test clusters against outcomes"],
		highlights: [
			"Phase 1 found a cluster made up only of SCI patients, with the highest symptom scores (ADFSCI 50.5 vs. 9.6) and UTI rates (1.92 vs. 0.17 per year).",
			"Computed geodesic distances on UMAP’s internal graph, plus a way to place new patients without refitting the model.",
			"Documented the method’s limits in a 24-page report, including a bias in using silhouette scores to pick UMAP settings.",
			"Phase 2 (Nov–Dec 2026) imputed within each group, keeping all 59 participants instead of the 21 with complete data.",
			"Every exported clustering carries a metadata file with its seeds, settings and processing steps."
		],
		stack: ["Python", "UMAP", "scikit-learn", "SciPy", "pandas", "pynndescent", "Plotly", "Jupyter"],
		note: "Phase 2 is exploratory and unpublished. Clusters are not clinically validated.",
		longDesc: `Autonomic complications after spinal cord injury, such as blood-pressure crashes, dangerous spikes, recurrent UTIs and pressure injuries, vary widely between patients, and there is no validated way to group patients into physiological subtypes. This project asks whether data-driven clustering on 18 autonomic test measures can find subtypes that line up with clinical outcomes. The cohort is 59 participants (31 controls, 28 with SCI).

Phase 1 (May 2024 – April 2026) standardized the measures, embedded them with UMAP, and compared K-means, DBSCAN and HDBSCAN, choosing settings with a silhouette grid search over 1,664 combinations. K-means with four clusters gave the clearest result: one cluster contained only SCI patients and had the highest symptom scores and UTI rates. DBSCAN collapsed to a single cluster, which is documented as a limit of this embedding.

The more unusual part of Phase 1 is measuring distance on UMAP's internal graph rather than in the flattened 2D picture. Edge weights become lengths, and shortest paths give geodesic distances that respect the shape of the data. A grafting method places a new, unseen patient into that graph without refitting. The 24-page report for UF's Computational Geometry course covers the theory and the limits: most cluster pairs are disconnected in the graph, Euclidean and geodesic orderings disagree, and choosing UMAP settings by silhouette score biases the search toward tight embeddings.

Phase 2 (November – December 2026) rebuilt the pipeline as a small tested package with eight notebooks. Missing values are filled with the median of the participant's own group, which keeps all 59 participants instead of the 21 with complete data. Features go through PCA and optionally UMAP, K-means runs for K = 3 to 8, and any solution with a one-person cluster is rejected. Clusters are then compared on demographics and outcomes with ANOVA and pairwise Welch t-tests with Holm correction. Every exported clustering ships with a metadata file recording seeds, settings and processing steps. Phase 2 is exploratory and unpublished.`,
		links: [{ label: "Phase 1 report (PDF)", url: "https://drive.google.com/file/d/1Is7qNjDChzTrS04Ef8szCadFNy4k3jxv/view?usp=sharing" }]
	},
	{
		id: "ignite_spell_caster",
		figure: { kind: "ignite", caption: "Draw a chevron in the air: IGNITE resamples the stroke, recognizes its shape and casts Lumos." },
		short: "IGNITE",
		name: "IGNITE: cast spells by drawing in the air",
		tagline: "A browser app that recognizes shapes drawn in front of a webcam and casts spells with particle effects.",
		icon: "wand",
		areas: ["software"],
		featured: true,
		pinned: true,
		status: "Live demo",
		statusTone: "published",
		date: "2025 – 2026",
		metrics: [
			{ value: "0", label: "servers: everything runs in the browser" },
			{ value: "100", label: "training epochs for custom spells, on-device" },
			{ value: "7", label: "particle effect systems" }
		],
		pipeline: ["Track hand or wand", "Resample and normalize the stroke", "Match built-in spells by geometry", "Classify custom spells (1D CNN)", "Cast the effect"],
		highlights: [
			"Users can teach it new spells: a 1D CNN trains in the browser and the weights stay on the device in IndexedDB.",
			"Built-in spells are recognized instantly by geometry, without a model.",
			"Ports BALDI’s gesture tracking to the browser with TensorFlow.js and MediaPipe."
		],
		stack: ["JavaScript", "TensorFlow.js", "MediaPipe", "Canvas", "IndexedDB"],
		longDesc: `IGNITE takes the gesture recognition pipeline built for BALDI and asks: what if instead of evaluating handwriting, it cast magic spells? The result is a fully client-side browser application — no server, no backend — where users draw shapes in the air using a webcam and trigger Harry Potter-themed particle effects. Draw an upward chevron (^) for Lumos to fill the screen with light, a downward chevron (v) for Nox to darken it, or the letter R for Revelio to reveal a hidden inscription.

The entire BALDI architecture is ported to the browser: MediaPipe Hands via CDN with EMA smoothing and hysteresis pinch detection, an EMA-based background model for IR stylus tracking (with a novel still-based draw toggle — hold the wand motionless for ≥1 second to start/stop drawing, with a visual progress arc giving feedback), arc-length resampling to 64 points, and centroid normalization. What changes is how recognition works. IGNITE runs two recognizers in parallel: a rule-based geometric classifier that identifies the three built-in spells instantly without any model, using corner counts, Y-reversals, apex/valley positions, and spatial geometry; and a TensorFlow.js 1D CNN that handles user-defined custom spells, with three Conv1D blocks (32→64→128 filters) plus BatchNormalization, GlobalAveragePooling, and a softmax output.

The in-browser training pipeline is particularly interesting. Users enter a training mode, draw examples of a custom spell, and label them with a name and an inline SVG preview of the trajectory. When training starts, each example is augmented 4× through ±15% scale jitter, σ=0.03 Gaussian noise, and 50% time-reversal. The model trains for 100 epochs entirely in the browser, and the trained weights are persisted to IndexedDB — so custom spells survive across browser sessions without ever leaving the device. All training data stays in localStorage. Privacy is structural, not policy.

When a spell is recognized, one of seven particle effect systems fires: each particle has its own gravity, velocity damping, and lifetime decay, producing effects that range from spiraling sparks to cascading glitter. The visual design uses glassmorphism with backdrop filters and Cinzel and IM Fell English typefaces to commit fully to the Harry Potter aesthetic.`,
		links: [{ label: "Try the live demo", url: "https://bishyboi.github.io/IGNITE" }, { label: "GitHub", url: "https://github.com/bishyboi/IGNITE" }, { label: "Slides", url: "https://docs.google.com/presentation/d/1UlxjqH60OKSlLVXjyVvgAeZdjClexNPi4gJrKc7libo/edit?usp=sharing" }]
	},
	{
		id: "scene_graph_generation",
		short: "Scene graphs from video",
		name: "Scene graph generation from video",
		tagline: "Extracts “who is doing what to what” from video clips using object detection and vision-language models.",
		icon: "graph",
		areas: ["research"],
		featured: true,
		status: "Completed",
		statusTone: "done",
		date: "Fall 2024",
		role: "UF Data Science Lab",
		metrics: [
			{ value: "+46.9%", label: "precision vs. baselines" },
			{ value: "+35.4%", label: "F1-score vs. baselines" },
			{ value: "500+", label: "STAR dataset videos" }
		],
		pipeline: ["LLaVA lists key objects", "GroundingDINO boxes them", "LLaVA proposes relations", "Clean and validate triples", "Add motion cues to prompts"],
		highlights: [
			"Combined open-vocabulary detection with a vision-language model to produce subject–relation–object triples.",
			"A cleaning pass removes duplicate and contradictory triples and enforces the dataset’s relation schema.",
			"Turned box distances across frames into plain-language motion hints, which helped separate actions under camera movement."
		],
		stack: ["Python", "GroundingDINO", "LLaVA", "Llama"],
		longDesc: `Scene graph generation — automatically extracting structured subject–predicate–object relationship triples from video — is a foundational problem in video understanding. A system that can reliably produce representations like "(man, sitting_on, chair)" or "(water bottle, on, table)" turns raw, unstructured visual data into something a downstream reasoning system can actually work with. This project built a multi-stage pipeline combining open-vocabulary object detection and vision-language models to tackle that problem on short video clips from the STAR dataset.

The architecture has three stages. In the first, LLaVA is prompted across frames to identify the main objects that persist throughout a video, then again to identify context objects that interact with them. That combined object list is fed to GroundingDINO, which accepts a text prompt alongside each image frame and returns precise bounding boxes for every named object. This tiered approach grounds the detection in the specific scene rather than relying on a fixed object vocabulary.

The second stage prompts LLaVA with the detected objects and a predefined set of STAR-dataset spatial and interaction relations (wearing, sitting_on, leaning_on, left_of, above, in_contact_with, and others) to generate candidate relationship triples. The third stage is a critical cleaning pass: it removes duplicate and contradictory triples, standardizes object names through synonym mapping, enforces strict formatting, and validates that each triple's subject belongs to the main-objects set and its relation is valid per the STAR schema. Without this filter, LLaVA outputs contain substantial noise — the same triple repeated, or directly contradictory claims about the same object pair.

On top of this, a compositional reasoning extension converts pairwise bounding-box distances across frames into natural-language descriptions for LLaVA to interpret ("The man is further from the water bottle"). This tracklet-like representation captures motion information and helps differentiate actions even under camera movement. Benchmarked against RelTR and a LLaVA+Llama text-only baseline on 500+ STAR videos, the full pipeline achieved a 46.9% improvement in precision and 35.4% improvement in F1-score.`,
		links: [{ label: "Report (PDF)", url: "https://drive.google.com/file/d/1bv_xDqrIXosyNBFrQru5BjAOIDl7DmT_/view?usp=sharing" }]
	},
	{
		id: "baldi_handwriting",
		short: "BALDI",
		name: "BALDI: handwriting practice in free space",
		tagline: "Write letters in the air in front of a camera and get live feedback on accuracy.",
		icon: "pen",
		areas: ["software", "research"],
		status: "Completed",
		statusTone: "done",
		date: "2025 – 2026",
		metrics: [
			{ value: "2", label: "tracking modes: pinch gesture and IR stylus" },
			{ value: "2", label: "recognizers in parallel: DTW and a CNN" }
		],
		pipeline: ["Detect pinch or stylus", "Capture the stroke", "Normalize size, position, rotation", "Score with DTW and CNN", "Show the top 3 matches"],
		highlights: [
			"Pinch detection uses a hysteresis band so strokes don’t flicker on and off at the threshold.",
			"Generates starter letter templates from system fonts, then improves them with crowdsourced strokes.",
			"Logs every attempt for per-stroke analysis."
		],
		stack: ["Python", "OpenCV", "MediaPipe", "TensorFlow", "NiceGUI", "FastAPI"],
		longDesc: `BALDI is a handwriting evaluation system built around a simple idea: what if you could practice writing characters in free space in front of a camera and get real-time feedback on accuracy? The target use case is multi-writing-system language learning — building muscle memory for Arabic, Hangul, or kanji by drawing characters in the air without any physical surface.

The system supports two parallel tracking modalities. The primary input is a hand pinch gesture detected via MediaPipe hand landmark tracking: when the user brings their thumb and index finger together past a normalized threshold of 0.042 (hand size), a stroke begins; it ends when they separate past 0.062. This hysteresis band prevents oscillation at the boundary — a subtle but necessary engineering detail that makes the gesture feel stable rather than jittery. The secondary modality is an IR-tipped stylus tracked through background subtraction, using an exponential moving average adaptive background model (bg ← 0.97·bg + 0.03·frame), morphological filtering, circularity gating, and a 120-pixel maximum inter-frame jump constraint.

Once a stroke is captured, a four-stage normalization pipeline reduces it to a canonical representation invariant to size, position, speed, and rotation: arc-length resampling to 100 points, mean-centering, scaling to unit max-norm, and SVD-based principal-axis rotation. This representation is then evaluated two ways in parallel. DTW template matching compares the normalized trajectory against every stored letter template, with confidence computed as exp(−2.0 × dtw_dist). A CNN image classifier independently renders the trajectory to a 64×64 grayscale image and passes it through a 2D convolutional stack with a 26-class softmax output. Both results are displayed live in the NiceGUI interface alongside a top-3 prediction ladder with confidence meters.

For cold-start template generation — before any real user samples exist — the system generates synthetic letter templates from matplotlib's TextPath API, which extracts glyph outlines from system fonts. A separate crowdsource collector app lets team members record their own strokes, which are curated into the main template set over time. All evaluation results are logged to JSONL for per-stroke analysis.`,
		links: [{ label: "GitHub", url: "https://github.com/AaryanAn/BALDI" }, { label: "Slides", url: "https://docs.google.com/presentation/d/1UlxjqH60OKSlLVXjyVvgAeZdjClexNPi4gJrKc7libo/edit?usp=sharing" }]
	},
	{
		id: "schizophrenia_bioinformatics",
		short: "Schizophrenia RNA-seq",
		name: "Classifying schizophrenia from RNA-seq data",
		tagline: "Classifies schizophrenia vs. controls from gene expression, with far more features than patients.",
		icon: "dna",
		areas: ["research"],
		status: "Completed",
		statusTone: "done",
		date: "Fall 2023",
		metrics: [
			{ value: "~83%", label: "AUC, best classifier" },
			{ value: "29K", label: "genes per sample" },
			{ value: "55", label: "patients" }
		],
		pipeline: ["Normalize counts (DESeq2)", "Filter low-quality genes", "Visualize with PCA / UMAP", "Train SVM, KNN, Naive Bayes", "Evaluate with nested CV"],
		highlights: [
			"Used nested cross-validation so tuning never saw the evaluation folds.",
			"Stratified folds kept the class balance stable with only 55 samples."
		],
		stack: ["R", "DESeq2", "caret", "tidyverse", "ggplot2"],
		longDesc: `This project is a study in high-dimensional classification under severe data constraints. The dataset consists of RNA-sequencing profiles from 55 patients — roughly 29,000 gene expression features per sample, with only 55 samples total. That p ≫ n ratio is a fundamental challenge: standard classifiers will overfit nearly any training set of this size, and standard validation approaches can inadvertently leak information across folds if not designed carefully.

The preprocessing pipeline used DESeq2 for raw count normalization (median-of-ratios method), variance-stabilizing transformations, and quality-control filtering of low-expression and outlier genes — the standard rigorous approach for RNA-seq data before any downstream analysis. With a cleaned and normalized expression matrix, PCA and UMAP were applied to visualize whether schizophrenia and control samples separate in lower-dimensional projections of the expression space. The cluster structure visible in those projections informed confidence that the 29K-dimensional data contains a real schizophrenia signal, before any classifier saw it.

Three machine learning classifiers were then developed using the caret framework: Support Vector Machine (with linear and radial kernels), K-Nearest Neighbors, and Naive Bayes. All were evaluated under stratified k-fold cross-validation to preserve class balance across folds given the small sample size, with hyperparameter tuning conducted within nested cross-validation loops to prevent the optimistic bias that arises when the same data is used for both tuning and evaluation. Final performance was reported across AUC, sensitivity, specificity, and confusion matrices. The best-performing approach achieved approximately 83% AUC — competitive for this dataset size — with the full workflow version-controlled on GitHub and documented in a formal written report covering methodology, results, and the small-sample limitations that any reader should keep in mind when interpreting results.`,
		links: [{ label: "GitHub", url: "https://github.com/rqian239/bioinformatics-project" }, { label: "Report", url: "https://docs.google.com/document/d/1H_WzE0txwWHN8vnuQCHgzM5h3a34JmQzCmN43IuIMxg/edit?tab=t.0#heading=h.n20rhmonrfx6" }, { label: "Slides", url: "https://docs.google.com/presentation/d/18EJo9LPVhRuSxwOfjyw32d62_LEJOGSLHnHfXFVA5Wk/edit?usp=sharing" }]
	},
	{
		id: "eeg_motor_research",
		short: "EEG in table tennis",
		name: "Brain connectivity during competitive table tennis",
		tagline: "Compares how brain regions talk to each other when playing a human vs. a ball machine.",
		icon: "waves",
		areas: ["research"],
		status: "Completed",
		statusTone: "done",
		date: "2022 – 2024",
		role: "UF Human Neuromechanics Lab",
		metrics: [
			{ value: "25", label: "participants" },
			{ value: "248", label: "channels: EEG, noise and EMG" },
			{ value: "2 yrs", label: "in the lab" }
		],
		pipeline: ["Record dual-layer EEG", "Clean with ICA", "Localize sources", "Epoch around each hit", "Estimate directed connectivity"],
		highlights: [
			"Ball-machine play showed more visual–parietal connectivity, consistent with relying on the ball’s path when no body cues are available.",
			"Automated the multi-stage preprocessing with Bash scripts and GitHub workflows.",
			"Co-built Arduino biofeedback devices for the lab’s outreach events."
		],
		stack: ["MATLAB", "EEGLAB", "SIFT", "Bash"],
		longDesc: `For two years I worked in the University of Florida's Human Neuromechanics Laboratory studying how the brain coordinates its own activity during dynamic physical tasks — specifically table tennis, which involves split-second visual processing, motor planning, and social prediction all happening simultaneously. The central research question was whether the pattern of effective connectivity between cortical regions changes when a player competes against a human opponent versus a predictable ball machine.

The hypothesis driving this was intuitive: a human opponent provides postural and body-language cues that might reduce the brain's reliance on purely visual trajectory processing. If that's true, we'd expect lower parietal–occipital connectivity (visual-spatial) during human-opponent play, because some of the predictive work gets offloaded to social inference rather than raw ball tracking. Testing that required getting clean EEG from people actively playing table tennis — a notably hard mobile brain imaging problem, since the participant is moving continuously during data collection.

The solution was a dual-layer high-density EEG setup (120 scalp electrodes + 120 noise electrodes + 8 EMG channels) developed by the Studnicki et al. paradigm, where the noise layer enables sophisticated motion-artifact removal that standard single-layer rigs can't achieve. With 25 participants' data in hand, the analysis pipeline ran through EEGLAB: channel preprocessing, Independent Component Analysis decomposition, source localization, and epoching around discrete hit events for each condition. Effective connectivity — directed, causal influence between brain regions — was estimated using SIFT's sliding-window multivariate autoregressive modeling with direct Directed Transfer Function (dDTF), which distinguishes direct connections from indirect ones and gives asymmetric directional estimates. MVAR model orders were selected under both the Hannan-Quinn and Akaike Information Criteria.

The preliminary results showed increased connectivity during ball-machine trials between the cuneus and right posterior parietal regions — consistent with heightened visuo-spatial processing when human body cues are absent — and enhanced connectivity in the left supplementary motor cortex, suggesting greater motor planning demand. Alongside the analysis work, I built automated Bash scripting and GitHub workflows to standardize the multi-stage preprocessing pipeline across participants, and co-developed Arduino-based EMG and heart rate biofeedback devices for the lab's public outreach events.`,
		links: []
	},
	{
		id: "uf_team_formation_ml",
		short: "Team formation",
		name: "Building diverse student teams with clustering",
		tagline: "Finds student archetypes with K-means, then builds teams with one of each.",
		icon: "users",
		areas: ["research", "software"],
		status: "Completed",
		statusTone: "done",
		date: "2023 – 2025",
		role: "UF engineering education",
		metrics: [
			{ value: "+30%", label: "classroom satisfaction" },
			{ value: "10", label: "teams from ~50 students" }
		],
		pipeline: ["Encode survey answers", "Standardize features", "Find 5 archetypes (K-means)", "Deal one of each per team"],
		highlights: [
			"Inverts the usual use of clustering: clusters define what to mix, not who to group.",
			"Follow-up analysis linked diverse teams and hands-on work to student confidence and retention."
		],
		stack: ["Python", "pandas", "scikit-learn"],
		longDesc: `The conventional approach to student team formation — grouping people by similarity — tends to produce teams where everyone has the same strengths and the same blind spots. This project inverts that logic: it uses K-means clustering not to assign teams, but to detect student archetypes, then builds diverse teams by ensuring each group contains one student from each archetype.

The system ingests raw Canvas survey exports from UF's EGN2020C engineering education course. The preprocessing pipeline handles two categories of Likert-style responses with custom ordinal encoders: experience questions (Expert → Advanced → Moderate → Hobbyist) and agreement questions encoded on a −2 to +2 bipolar scale rather than treated nominally, which preserves the signed structure of the response. Categorical fields like primary major and student organizations are one-hot encoded, and the full feature matrix is standardized for unit variance per feature.

The key algorithmic insight is the inversion of standard clustering use. K-means runs with k=5 on the standardized features to identify five latent student archetypes. Then a stratified round-robin team-builder iterates through those clusters, popping one student from each per team until the team reaches size 5, then starting a new team. The result is that every team of five contains exactly one student from each archetype — maximizing within-team diversity. A naive use of clustering would have assigned each cluster as its own team, which is precisely what we wanted to avoid.

Deployed in the Spring 2025 section of approximately 50 students, the system produced 10 teams and contributed to a 30% increase in classroom satisfaction compared to prior sections. Additional statistical analysis on the survey data identified the specific factors — diverse teams and hands-on learning experiences — that most strongly predict student confidence and retention in the engineering program, informing curriculum changes and project-based workshop design. I also produced training materials and instructional videos to standardize TA onboarding for future sections.`,
		links: []
	},
	{
		id: "biomimetic_bird_robot",
		short: "Bird robot",
		name: "Biomimetic flying bird robot",
		tagline: "A flapping-wing robot inspired by FESTO’s BionicSwift, designed for 3D printing.",
		icon: "bird",
		areas: ["hardware"],
		status: "Design complete",
		statusTone: "active",
		date: "2022 – 2024",
		role: "Team lead, UF Experimental 3D-Printing Design Team",
		metrics: [
			{ value: "Nylon 66", label: "filament chosen from a material study" }
		],
		pipeline: ["Model the airframe (Fusion 360)", "Design the wing mechanism", "Specify the electronics", "Choose the material"],
		highlights: [
			"Led a team across mechanical, aerospace and materials engineering.",
			"Compared filaments on stiffness, weight and cost; the team reused the method on later airborne projects.",
			"CAD and electronics were complete; the team graduated before the first print and flight."
		],
		stack: ["Fusion 360", "3D printing", "Arduino", "Raspberry Pi"],
		longDesc: `As Team Lead of UF's Experimental 3D-Printing Design Team, I led a multi-year effort to design a biomimetic flying bird robot inspired by FESTO's BionicSwift. The team spanned mechanical, aerospace, and materials engineering disciplines, and the challenge was ambitious: design an airframe and wing mechanism that could be manufactured with additive manufacturing and carry its own electronics for autonomous flight.

The mechanical design — modeled fully in Fusion 360 — covers the articulated wing structure, fuselage, and the attachment and control mechanisms that translate servo actuation into wing flapping. The electronics package includes Arduino and Raspberry Pi controllers, motors with appropriate ESCs, cameras, and RC control hardware. By the time the team's graduation timeline caught up with the project, the CAD was complete, the electronics were fully specified, and the system was ready to print and assemble for a first flight test. That final step — printing, assembling, and flying — wasn't completed before the team graduated.

Despite not reaching flight, the project produced two durable outputs. The Fusion 360 CAD model stands as a complete design artifact that a future team could pick up directly. More broadly reusable was the material-selection methodology developed to decide what filament to print the structural components from: nylon, glass fiber composites, carbon fiber composites, and Nylon 66 were systematically evaluated across flexural modulus, weight, and material cost. Nylon 66 emerged as the optimal choice based on its strength-to-weight ratio and cost efficiency — a selection criterion the design team has applied to subsequent airborne projects.`,
		links: []
	},
	{
		id: "bb8_robot",
		short: "BB-8",
		name: "BB-8 rolling robot",
		tagline: "A working BB-8: a rolling sphere with a head that stays upright.",
		icon: "sphere",
		areas: ["hardware"],
		status: "Completed",
		statusTone: "done",
		date: "2022 – 2024",
		role: "UF Experimental 3D-Printing Design Team",
		pipeline: ["Design in CAD", "Print multi-part shell", "Wire IMU and motor drivers", "Add RC control"],
		highlights: [
			"Iterated the head coupling across several prints to get the fit right.",
			"Uses an IMU to keep the head oriented while the body rolls."
		],
		stack: ["Arduino", "Raspberry Pi", "CAD", "3D printing", "Python"],
		longDesc: `Built as part of UF's Experimental 3D-Printing Design Team, this project set out to reproduce the BB-8 rolling sphere and detachable head from Star Wars as a functional robotic platform — which turns out to be a genuinely non-trivial control problem. The spherical body needs to roll freely in any direction while the head stays oriented upright, requiring a balance between the rolling mechanism and the magnetic/mechanical coupling that keeps the head attached without locking its rotation.

The structural components were designed in CAD and manufactured through multi-component 3D printing workflows, with the chassis geometry and head attachment mechanism both iterated across several prints to get tolerances and part fit right. The electronics integrate motor drivers, an IMU for orientation sensing, and an RC control receiver, all coordinated by an Arduino and Raspberry Pi. The result is a functional rolling prototype with a stabilized head — a demonstration that desktop additive manufacturing can produce structural parts precise enough for a mechatronic system with real balance and control requirements.`,
		links: [{ label: "GitHub", url: "https://github.com/bishyboi/bb8" }]
	},
	{
		id: "openai_chatbot_hardware",
		short: "Julito-D2",
		name: "Julito-D2: a talking AI droid",
		tagline: "A Raspberry Pi droid you talk to, and it talks back.",
		icon: "chat",
		areas: ["hardware", "software"],
		status: "Completed",
		statusTone: "done",
		date: "2023 – 2024",
		pipeline: ["Capture speech", "Transcribe", "Ask the OpenAI API", "Speak the reply"],
		highlights: [
			"Runs the whole voice loop on a single-board computer.",
			"Tuned audio buffering to keep the round trip conversational."
		],
		stack: ["Python", "Raspberry Pi", "OpenAI API", "TTS"],
		longDesc: `Julito-D2 is a self-contained physical AI chatbot built around a Raspberry Pi: you speak to it, it responds in synthesized voice, and the whole interaction loop runs on embedded hardware without a dedicated computer nearby. The device captures spoken input via microphone, transcribes it through a speech-to-text engine, sends the text to the OpenAI chat completions API, receives the response, and synthesizes spoken audio output through a speaker.

The interesting engineering challenge here is latency and integration: chaining microphone capture, STT, an API call, and TTS synthesis on a single-board computer requires careful attention to audio I/O buffering and the round-trip time of the OpenAI call. The result is a device that behaves like a conversational AI companion in physical form — built as part of the 3D-Printing Design Team's work exploring embedded AI integration, and named in the Star Wars droid tradition alongside the BB-8 project.`,
		links: [{ label: "GitHub", url: "https://github.com/bishyboi/Julito-D2" }]
	},
	{
		id: "emg_biofeedback_device",
		short: "Biofeedback devices",
		name: "Muscle and heart-rate biofeedback devices",
		tagline: "Two Arduino devices that let visitors see their own muscle and heart signals.",
		icon: "zap",
		areas: ["hardware"],
		status: "Completed",
		statusTone: "done",
		date: "2022 – 2024",
		role: "UF Human Neuromechanics Lab outreach",
		pipeline: ["Read EMG or pulse sensor", "Process on Arduino", "Drive a servo or LED tower"],
		highlights: [
			"Flex your bicep and a servo turns in proportion.",
			"A fingertip pulse sensor lights up a carnival-style LED tower as heart rate rises.",
			"Used at repeated community outreach events."
		],
		stack: ["Arduino", "EMG sensors", "PPG sensors"],
		longDesc: `These two devices were built for one purpose: making physiology tangible to non-expert audiences at UF Human Neuromechanics Lab outreach events. Abstract signals like muscle activation and heart rate don't mean much to most people until they can see them respond to their own body in real time.

The first device reads an EMG sensor placed on the user's bicep, processes the electromyographic signal on an Arduino, and drives a servo motor that rotates proportionally to detected muscle contraction. When someone flexes, the motor visibly turns. The mechanical feedback makes the invisible electrical activity of a muscle immediately concrete — visitors can explore the signal by changing how hard they flex, how fast, or what happens when they fatigue.

The second device is built around a fingertip photoplethysmography (PPG) optical sensor that measures pulse through blood-volume-modulated light absorption. An Arduino extracts heart rate from the signal in real time and drives a progressive LED display in the style of a carnival strength game — as heart rate increases from exercise or excitement, more lights illuminate. This format turns cardiovascular monitoring into something people actively want to interact with rather than passively observe.

Both devices were used repeatedly in HNL community outreach events and required reliable real-time embedded signal processing across varied lighting, noise, and participant conditions.`,
		links: []
	}
];
