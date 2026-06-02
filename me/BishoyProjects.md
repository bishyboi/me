# Bishoy Pramanik — Complete Project List
> **Purpose**: This document is a structured reference for Claude Code and other AI tools. Each entry includes a unique ID, category, technical description, tech stack, outcomes, and link(s).
> **Last updated**: June 2026

---

## HOW TO READ THIS DOCUMENT

Each entry follows this schema:
```
PROJECT_ID        : Unique short identifier (snake_case)
TITLE             : Full project name
CATEGORY          : [Research | Software | Publication | Hardware | Data Science | Web]
STATUS            : [Completed | In Progress | Published | In Review]
DATE              : Approximate timeframe
TECH_STACK        : Comma-separated list of tools, languages, and frameworks
DESCRIPTION       : Multi-paragraph technical summary of what was built, why, and how it works
OUTCOMES          : Bullet list of measurable or notable results
LINK              : URL(s); multiple links separated by `|`
```

---

## ── RESEARCH & DATA SCIENCE PROJECTS ──

---

### PROJECT: mayo_autonomic_ml
```
PROJECT_ID   : mayo_autonomic_ml
TITLE        : Autonomic Dysfunction Phenotyping in Spinal Cord Injury (UMAP + Geodesic ML Pipeline)
CATEGORY     : Research / Data Science / Computational Geometry
STATUS       : In Progress (ongoing Mayo Clinic research; formal report submitted April 2026 for Computational Geometry course)
DATE         : May 2024 – Present
TECH_STACK   : Python, UMAP (umap-learn), PCA, scikit-learn (KMeans, DBSCAN, HDBSCAN, StandardScaler, silhouette_score),
               SciPy (sparse.csgraph, Dijkstra shortest-path), pandas, NumPy, pynndescent, giotto-tda,
               Topological Data Analysis (persistent homology, relative neighborhood graphs)
DESCRIPTION  : This project addresses a fundamental open problem in spinal cord injury (SCI) clinical research: identifying
               stable, interpretable phenotypic subgroups of autonomic dysfunction from high-dimensional physiologic data.
               Patients with SCI experience highly variable autonomic complications (orthostatic hypotension, autonomic
               dysreflexia, recurrent UTIs, pressure injuries), but no validated framework exists to identify physiological
               subtypes. The dataset consists of 65 participants (32 controls, 27 SCI) who each completed six standardized
               physiologic tests assessing sympathetic recruitment — heart rate and blood pressure variability, IV phenylephrine
               responses, Valsalva maneuvers, hand/foot cold pressor tests, and a bladder pressor test — yielding 18 quantitative
               features per participant.

               The full pipeline: group-wise median imputation (separate for Controls/SCI with global median fallback) →
               z-score normalization → UMAP dimensionality reduction (Manhattan distance metric) → clustering
               (KMeans, DBSCAN, HDBSCAN) → post-hoc validation against held-out autonomic symptom scores (ADFSCI-AD,
               ADFSCI-OH, ADFSCI-total, COMPASS-31, UTI frequency, 1-year hospitalization count). A full silhouette grid
               search over 1,664 hyperparameter combinations (n_neighbors × min_dist × k) was conducted to identify optimal
               settings, with UMAP fit once per (n_neighbors, min_dist) pair for efficiency. Three clustering algorithms were
               evaluated: DBSCAN collapsed to a single cluster (UMAP embedding lacked sharp density boundaries); HDBSCAN
               in 3D produced a clean 2-cluster solution with one SCI-exclusive cluster; KMeans (k=4) produced the most
               interpretable solution.

               The novel theoretical contribution is computing geodesic distances on UMAP's internal fuzzy simplicial set graph
               rather than Euclidean distances in the 2D embedding. UMAP edge weights w_ij (membership strengths in [0,1])
               are converted to graph lengths via d_ij = -log(w_ij), then Dijkstra's shortest-path algorithm computes pairwise
               manifold distances. This was extended with a manifold-grafting method that injects unseen hypothetical patients
               into the graph using pynndescent for k-NN search in the original feature space and UMAP's σ/ρ binary-search
               smoothing for fuzzy edge weights — enabling geodesic positioning of new patients without refitting the model.

               The formal 24-page Computational Geometry report covers literature review (UMAP theory, persistent homology,
               relative neighborhood graphs as alternatives to fixed-k NN search), methodology, theoretical observations on
               graph connectivity requirements for geodesic computation, and detailed critical limitations — including
               a documented silhouette circularity bias where the metric used to select UMAP hyperparameters optimizes the
               same local-compactness criterion the parameters maximize, biasing the search toward tight embeddings rather
               than clinically meaningful structure.
OUTCOMES     : - KMeans (k=4) produced an SCI-exclusive Cluster 0 (24/27 SCI, 0 Controls) with highest dysfunction scores
                 (ADFSCI-total mean: 50.50 vs 9.56 for lowest-severity cluster; UTI frequency 1.92/year vs 0.17/year)
               - Silhouette grid search over 1,664 combinations identified optimal config: k=4, n_neighbors=5, min_dist=0.0,
                 silhouette score = 0.572
               - Mean silhouette = 0.410 in production embedding; all 4 clusters predominantly positive coefficients
               - HDBSCAN: 2-cluster solution, mean ADFSCI-total 50.50 (SCI cluster, 24 SCI/0 Controls) vs 17.63 (mixed)
               - DBSCAN: collapsed to single cluster (documented as density-boundary limitation of this dataset)
               - Cluster 0 (SCI-only) most distant from Cluster 2 (Euclidean centroid distance: 2.474)
               - Geodesic distances finite only between Clusters 1 and 2 (geodesic dist: 0.424); all other cluster pairs
                 returned ∞ — formally documented as Observation 1 (disconnected components in UMAP graph)
               - Observation 2: Euclidean and geodesic distance orderings disagree among connected clusters, reflecting
                 non-linear manifold compression in the low-dimensional embedding
               - Implemented unseen-patient manifold grafting via pynndescent + Dijkstra extension for future patient phenotyping
               - Identified and formally documented silhouette circularity bias in UMAP hyperparameter selection
               - Identified SCI population collapse limitation: tight embeddings prioritize Control-vs-SCI separation over
                 within-SCI phenotype variation (future work: within-SCI subgroup analysis)
               - Future directions documented: bridging-edge construction for connected UMAP graphs, bootstrap cluster
                 stability, adaptive k-NN graph construction via local intrinsic dimensionality
               - Informed prevention strategies for UTIs, pressure injuries, bowel dysfunction, autonomic dysreflexia
               - Formal 24-page written report with full theoretical background, experimental methodology, and limitations analysis
LINK         : https://drive.google.com/file/d/1Is7qNjDChzTrS04Ef8szCadFNy4k3jxv/view?usp=sharing
```

---

### PROJECT: bwave_fmd_tool
```
PROJECT_ID   : bwave_fmd_tool
TITLE        : BWave.US — Open-Source Flow Mediated Dilation Assessment Tool
CATEGORY     : Research / Software / Medical Imaging
STATUS       : Published (medRxiv preprint, in journal review)
DATE         : 2024 – 2025
TECH_STACK   : Python, OpenCV, scikit-image, SciPy (signal processing, Butterworth filtering), NumPy, pandas,
               Sobel edge detection, Otsu binary thresholding, Watershed segmentation, allometric scaling
DESCRIPTION  : BWave.US is a novel open-source software package for automated brachial artery edge detection in clinical
               B-mode ultrasound recordings, designed to measure vessel diameter changes and quantify flow mediated
               dilation (FMD) — a non-invasive biomarker for cardiovascular endothelial health. Existing FMD software
               (notably FloWave.US) is highly susceptible to motion artifact and visual noise, which traditionally restricts
               accurate measurement to formal laboratory environments where the arm and ultrasound probe are mechanically
               constrained. BWave.US was built specifically to overcome this restriction and enable FMD assessment in
               clinical settings using standard clinical equipment.

               The processing pipeline begins with per-frame preprocessing — contrast equalization and Gaussian blur to
               normalize ultrasound speckle. Sobel edge detection extracts vessel wall gradients, Otsu binary thresholding
               separates wall pixels from background, and watershed image segmentation identifies continuous wall regions
               and resolves overlapping structures. Continuous wall pixel outlines from the watershed are then fit with a
               linear approximation of arterial walls using minimized sum of least squares, producing per-frame arterial
               diameter measurements. A reproducibly-defined region of interest is saved and locked across all frames in a
               video, removing variability from manual user input across measurements. Raw, unfiltered diameter time series
               are saved by default, giving downstream users flexibility to apply their own filtering or allometric scaling.

               Post-processing applies a second-order Butterworth high-pass filter (cutoff 0.05 Hz) to eliminate low-frequency
               noise and baseline drift, then two rounds of outlier removal: first removing time points exceeding 0.9 SDs
               from zero, then removing points exceeding 2 SDs from the mean of the filtered signal. Peak detection averages
               diameters over the 10-second baseline recording and over the five maximal post-occlusion dilation beats. FMD
               percentage is calculated and consensus-recommended allometric scaling is applied to account for baseline
               diameter variability between participants. Shear rate is independently quantified as peak post-occlusion
               velocity divided by mean diameter, providing a metric of endothelial mechanical stimulation.

               BWave.US was validated against FloWave.US (current laboratory gold standard) on a dataset of 38 individuals
               (24 SCI, 14 controls) with diverse vascular pathology. The software was the measurement engine for a
               published PM&R clinical study correlating blood pressure instability symptoms with objective vascular
               endothelial dysfunction in SCI patients.
OUTCOMES     : - Increased complete usable post-occlusion trial rate from 74% (FloWave.US) to 94% (BWave.US), p=0.02
               - Improved frame read threshold compliance: 76% → 97% of post-occlusion videos meeting 70% frame-read
                 threshold (p=0.01)
               - Higher interrater reliability: baseline ICC=0.82 (BWave.US) vs 0.51 (FloWave.US), RMSE 0.38mm vs 0.76mm (p=0.01)
               - Post-occlusion interrater reliability: ICC=0.77 vs 0.69
               - Documented fixed positive 4.43-pixel diameter bias vs FloWave.US (Bland-Altman analysis, R²=0.28); no
                 proportional bias detected, so % FMD calculations remain valid
               - Validated on 38 participants (24 SCI with traumatic injury ≥1 year prior, AIS A–D, NLI ≥T6; 14 controls)
               - Used as the measurement engine for published PM&R study (R²=0.24, p=0.03 correlation between ADFSCI
                 scores and allometrically-scaled %FMD in SCI cohort)
               - Open-source release on GitHub with annotated Jupyter walkthrough notebooks
               - Presented at BMES 2024 Annual Meeting, Baltimore, MD
LINK         : https://github.com/bishyboi/BWave | medRxiv: https://doi.org/10.1101/2025.03.18.25324231
```

---

### PROJECT: mayo_patient_data_webapp
```
PROJECT_ID   : mayo_patient_data_webapp
TITLE        : Patient Data Analysis Web Application (Mayo Clinic)
CATEGORY     : Research / Software / Internal Tool
STATUS       : Completed (internal use; code not public)
DATE         : 2024 – Present
TECH_STACK   : Python, NiceGUI (FastAPI + Quasar), NumPy, pandas, custom LabChart parser, file-based database,
               matplotlib/plotly for visualization
DESCRIPTION  : Built an internal full-stack research web application for the Mayo Clinic SCI vascular health study.
               The system ingests, processes, and visualizes time-series physiological recordings collected during
               18 distinct laboratory tests designed to assess vascular health in spinal cord injury patients. The
               foundational engineering work was building a custom parser to read raw LabChart binary files — the
               proprietary format produced by the lab's data acquisition equipment — and convert them to clean,
               structured NumPy arrays and pandas DataFrames suitable for downstream analysis.

               The NiceGUI-based web application provides researchers with an interactive interface to load ingested
               patient recordings, apply researcher-defined calculation formulas (provided by collaborating
               physiologists), and run per-patient analysis pipelines. Results are persisted to a per-patient database
               so downstream analyses can pull consistent values. Each patient's data triggers generation of individualized
               diagnostic graphs visualizing their physiological responses across the 18 tests.

               A critical population-statistics layer maintains cohort-wide reference values: with every new patient
               entry, the system updates a separate file maintaining z-scores and other population-level statistics
               across the full cohort, then automatically regenerates all associated population-comparison graphs.
               This auto-update workflow replaced ad-hoc manual recomputation that previously had to be repeated by
               researchers any time a new participant completed testing.

               The processed 18-feature dataset produced by this tool became the foundational input for the downstream
               UMAP/geodesic phenotyping research conducted ~6 months later (see: mayo_autonomic_ml). The web application
               itself remains an internal-only tool, used to maintain data confidentiality and integrity standards
               required for active clinical research.
OUTCOMES     : - Custom LabChart binary file parser that converts raw acquisition output to NumPy/pandas-ready format
               - Per-patient interactive analysis interface replacing ad-hoc script execution
               - Database-backed persistence of calculated metrics for reproducibility and downstream pipelines
               - Automated per-patient diagnostic graph generation
               - Automated population-level z-score and statistics maintenance with each new entry
               - Auto-regenerating population-comparison graphs eliminating manual update burden on researchers
               - Maintained data confidentiality and integrity standards required for active clinical research
               - Produced the 18-feature dataset that fed into the autonomic dysfunction phenotyping ML pipeline
LINK         : (internal tool, not public)
```

---

### PROJECT: scene_graph_generation
```
PROJECT_ID   : scene_graph_generation
TITLE        : Scene Graph Generation from Video (UF Data Science Research Laboratory)
CATEGORY     : Research / Data Science / Computer Vision / Multimodal ML
STATUS       : Completed
DATE         : August 2024 – December 2024
TECH_STACK   : Python, GroundingDINO (open-vocabulary object detection), LLaVA (Large Language-and-Vision Assistant),
               Llama (text-based reasoning), spatiotemporal feature engineering, bounding-box geometry, pandas
DESCRIPTION  : Built a multi-stage scene graph generation pipeline that integrates open-vocabulary object detection
               (GroundingDINO) with vision-language models (LLaVA, Llama) to automatically extract structured
               subject–predicate–object relationship triples from short video clips. Scene graph generation is a
               foundational task in video understanding: given a video, produce a structured representation of which
               objects exist in the scene and how they relate to each other (e.g., "(man, sitting_on, chair)").
               The pipeline transforms raw, unstructured visual data into clean, analysis-ready relational datasets.

               The pipeline has three architectural stages. **Stage 1 — Object Detection** is itself three-tiered:
               (1) LLaVA is prompted across frames to identify main objects based on their persistence/occurrence
               throughout the video (~40% occurrence threshold); (2) LLaVA is re-prompted to identify context objects
               that interact with the main objects; (3) the combined object list is fed to GroundingDINO, which accepts
               an image + text input and produces precise bounding boxes for each named object.

               **Stage 2 — Relation Detection** prompts LLaVA again with the detected objects and a predefined set of
               STAR-dataset relations (e.g., wearing, sitting_on, leaning_on, drinking_from, on, behind, in_contact_with,
               left_of, right_of, above, below). LLaVA generates candidate (obj1, relation, obj2) triples.

               **Stage 3 — Relation Detection Filter** is a critical cleaning layer that removes duplicates and invalid
               relations, standardizes object names via synonym mapping (e.g., "sofa" → "sofa/couch"), enforces strict
               (obj1, relation, obj2) formatting, and validates that obj1 belongs to the main_objects set and that the
               relationship is valid per the STAR schema. Without this filter, LLaVA outputs contain many duplicate
               and contradictory triples (e.g., "(water bottle, on, table)" repeated, "(water bottle, on, floor)"
               immediately after).

               A novel compositional reasoning extension was added on top: bounding boxes from GroundingDINO are
               compared pairwise across frames, and their compositional relationships (distance, relative position)
               are converted into natural-language sentences for LLaVA to interpret (e.g., "The man is further from
               the water bottle. The man is further from the table."). This 'tracklet-like' representation captures
               movement information and helps differentiate actions even under camera movement and motion artifact.

               Evaluation was conducted on the STAR (Situated Reasoning in Real-World Videos) dataset, which provides
               question-answering tasks, symbolic situation descriptions, and logic-grounded diagnosis on short
               (<1 minute) videos of daily activities. The pipeline was benchmarked against RelTR (a one-stage direct
               scene graph generation method) and a LLaVA+Llama text-only baseline.
OUTCOMES     : - 46.9% improvement in precision over baseline models (0.0923 → 0.1356 with full pipeline)
               - 35.4% improvement in F1-score over baseline (0.1169 → 0.1583)
               - Recall improvement: 0.1999 → 0.2437 (21.9% gain)
               - Relation filter alone (551 videos): precision 0.1314, F1 0.1536, recall 0.2378
               - Full pipeline with compositional reasoning (120 videos): precision 0.1356, F1 0.1583, recall 0.2437
               - Evaluated on 500+ video samples from STAR dataset
               - Identified spatial reasoning limitations and proposed SpatialRGPT integration as future direction
                 (3D analysis, in-contact-with detection, clock-position relations)
               - Designed for reproducible data pipelines and scalable analytics
               - Presented at Projects in Data Science workshop, UF 2024
LINK         : https://docs.google.com/presentation/d/1s7W5RSWDYs7Rz_YBAuFjCYU7vluc3yqDN1YfyxHTFdQ/edit?usp=sharing | Report: https://drive.google.com/file/d/1bv_xDqrIXosyNBFrQru5BjAOIDl7DmT_/view?usp=sharing
```

---

### PROJECT: schizophrenia_bioinformatics
```
PROJECT_ID   : schizophrenia_bioinformatics
TITLE        : Bioinformatic Analysis of Schizophrenia (RNA-seq + ML Classification)
CATEGORY     : Research / Data Science / Bioinformatics
STATUS       : Completed
DATE         : August 2023 – December 2023
TECH_STACK   : R, DESeq2, tidyverse, caret, SVM (e1071), KNN, Naive Bayes, PCA, UMAP, ggplot2, GitHub for version control
DESCRIPTION  : End-to-end bioinformatic analysis pipeline for schizophrenia classification from RNA-sequencing data.
               The dataset consisted of high-dimensional gene expression profiles (29,000+ genes per participant) from
               55 patients, including both schizophrenia cases and matched controls. The fundamental challenge is the
               classic p ≫ n problem: ~29,000 features and only 55 samples, which makes standard classification
               approaches prone to severe overfitting and the curse of dimensionality.

               The R-based preprocessing pipeline used DESeq2 for raw count normalization (median-of-ratios method),
               variance-stabilizing transformations, and quality control filtering of low-expression and outlier genes.
               The tidyverse stack provided the data wrangling layer to reshape expression matrices, join sample
               metadata, and prepare design matrices for downstream modeling. Dimensionality reduction via PCA and UMAP
               was applied to visualize cluster separability between schizophrenia and control groups in 2D, and to
               examine the global structure of the expression manifold.

               Three machine learning classifiers were developed and cross-validated using the caret framework: Support
               Vector Machine (with both linear and radial kernels), K-Nearest Neighbors, and Naive Bayes. Stratified
               k-fold cross-validation ensured class balance was preserved across folds given the small sample size.
               Hyperparameters were tuned via grid search within nested cross-validation loops to prevent optimistic
               bias from same-data tuning. Final model performance was evaluated using AUC, sensitivity, specificity,
               and confusion matrices.

               The entire workflow was version-controlled on GitHub with reproducible R scripts and a formal written
               report (Google Docs) covering methodology, results, and limitations.
OUTCOMES     : - Achieved ~83% AUC via cross-validated classification on schizophrenia vs control
               - Built reproducible R workflows with GitHub version control and formal documentation
               - Applied PCA and UMAP for cluster visualization of 29K+ dimensional gene expression data
               - Compared three classifier families (SVM, KNN, Naive Bayes) under identical CV protocol
               - Identified and documented small-sample limitations (n=55) and p ≫ n overfitting concerns
LINK         : https://github.com/rqian239/bioinformatics-project | Report: https://docs.google.com/document/d/1H_WzE0txwWHN8vnuQCHgzM5h3a34JmQzCmN43IuIMxg/edit | Slides: https://docs.google.com/presentation/d/18EJo9LPVhRuSxwOfjyw32d62_LEJOGSLHnHfXFVA5Wk/edit?usp=sharing
```

---

### PROJECT: eeg_motor_research
```
PROJECT_ID   : eeg_motor_research
TITLE        : Effective Connectivity Analysis of EEG Dynamics during Table Tennis (UF Human Neuromechanics Lab)
CATEGORY     : Research / Data Science / Neuroscience
STATUS       : Completed (poster presented)
DATE         : August 2022 – August 2024
TECH_STACK   : MATLAB R2020b, EEGLAB v2022.1, SIFT (Source Information Flow Toolbox) — sliding-window MVAR with
               direct Directed Transfer Function (dDTF), Independent Component Analysis (ICA), source localization,
               Hannan-Quinn and Akaike Information Criterion (HQ/AIC) for model order selection, ANOVA,
               Bash automation, GitHub version control, dual-layer high-density EEG, EMG sensors, Arduino
               (biofeedback outreach)
DESCRIPTION  : Two-year undergraduate research role at the University of Florida's Human Neuromechanics Laboratory
               (Daniel Ferris lab) studying brain electrocortical dynamics during table tennis play. The specific
               research question was how effective connectivity between cortical regions differs when a participant
               plays against a human opponent versus a ball machine. The hypothesis was that parietal–occipital
               connectivity would be lower during human-opponent play than ball-machine play, because human-opponent
               play provides body-language cues that reduce reliance on pure visuo-spatial processing of ball
               trajectory. Co-authored with Jacob Salminen, Amanda Studnicki, and Daniel Ferris, extending the
               Studnicki et al. (2022, 2023) dual-layer EEG table tennis paradigm.

               The dataset comprised 25 participants (23.5 ± 6.7 years) playing table tennis while wearing
               high-density dual-layer EEG (120 scalp + 120 noise + 8 EMG electrodes) — the dual-layer setup enables
               sophisticated motion-artifact removal critical for mobile brain imaging during dynamic whole-body
               sport tasks. Participants played against either a human opponent or a ball machine.

               The analysis pipeline (MATLAB R2020b, EEGLAB v2022.1) followed the empirically-validated Studnicki
               preprocessing pipeline: channel-level EEG preprocessing → Independent Component Analysis (ICA)
               decomposition of component activations → source localization to regions within the brain → epoching
               around discrete hit events for each condition (human-opponent vs ball-machine). Effective connectivity
               — the directional, causal influence of one brain region on another — was computed using SIFT's
               sliding-window multivariate autoregressive (MVAR) modeling with direct Directed Transfer Function
               (dDTF) as the connectivity measure. dDTF was chosen because it discriminates between direct and
               indirect (mediated) connectivity and produces asymmetric, directional estimates. MVAR model orders
               were determined by fitting under both the Hannan-Quinn and Akaike Information Criteria. After model
               fitting and validation, an analysis of variance (ANOVA, α > 0.01) identified significant
               between-region connections differing across the two opponent conditions.

               Significant infrastructure engineering work went into data processing automation: Bash scripting and
               GitHub version control standardized the multi-stage preprocessing workflow across many participants,
               improving organization, reproducibility, and reducing manual error. Experimental support work included
               instrumenting participants with dual-layer EEG and physiological sensors and ensuring data quality
               standards throughout collection. A parallel community-outreach project (see: emg_biofeedback_device)
               developed interactive Arduino-based EMG and heart rate biofeedback devices for HNL public engagement
               events.
OUTCOMES     : - Preliminary effective-connectivity findings on ball-machine vs human-opponent table tennis play
                 in 25 participants
               - Increased connectivity during ball machine trials between cuneus and right posterior parietal
                 regions — interpreted as heightened reliance on visuo-spatial processing in the absence of human
                 body cues
               - Enhanced connectivity in left supplementary motor cortex during ball machine trials — interpreted
                 as increased motor planning relative to human-opponent play
               - End-to-end dDTF MVAR connectivity pipeline integrated with ICA + source localization on
                 dual-layer high-density EEG (120 scalp + 120 noise + 8 EMG electrodes)
               - MVAR model order selection via Hannan-Quinn and Akaike Information Criteria; ANOVA at α > 0.01
                 for significance testing
               - Designed automated multimodal data processing pipelines using Bash and GitHub for reproducibility
               - Supported data collection by instrumenting participants with dual-layer EEG and physiological sensors
               - Built Arduino-based EMG and heart rate biofeedback devices for lab outreach
                 (see: emg_biofeedback_device)
               - Two-year continuous involvement with the lab from undergraduate sophomore through senior year
               - Co-authored research with Jacob Salminen, Amanda Studnicki, Daniel Ferris
LINK         : (poster — unpublished HNL research output)
```

---

### PROJECT: uf_team_formation_ml
```
PROJECT_ID   : uf_team_formation_ml
TITLE        : ML-Optimized Student Team Formation (UF Engineering Education Research)
CATEGORY     : Data Science / Software / Education Research
STATUS       : Completed (deployed in Spring 2025 section EGN2020C-EED2)
DATE         : August 2023 – Present
TECH_STACK   : Python, pandas, NumPy, scikit-learn (KMeans, StandardScaler), Jupyter, Excel I/O,
               custom ordinal encoders, one-hot encoding, stratified round-robin assignment
DESCRIPTION  : Developed a clustering-based student team formation system used to automatically assign students
               in a UF engineering education course (EGN2020C-EED2) into project teams optimized for diversity
               rather than similarity. The system was deployed in the Spring 2025 section of ~50 students, producing
               10 teams of 5 from raw Canvas survey data.

               The pipeline starts by loading the Canvas-exported survey CSV, filtering to a target section, and
               dropping non-feature columns (Canvas IDs, submission timestamps, scoring metadata). Custom ordinal
               encoders convert two categories of free-form Likert responses to numerical values: (a) three
               "experience" questions are mapped Expert→0, Advanced→1, Moderate→2, Hobbyist→3 by string-matching
               the response's first character; (b) two "agreement" Likert questions (e.g., "I view myself as a maker")
               are mapped 1→-2, 2→-1, 3→0, 4→+1, 5→+2 — preserving the bipolar structure rather than treating the
               scale as nominal. Remaining categorical fields (UF student organizations, primary major) are one-hot
               encoded with pandas.get_dummies, and the resulting feature matrix is standardized via StandardScaler
               for unit variance per feature.

               The key algorithmic insight — and the "modification" of standard K-means — is that **K-means is used
               as an archetype detector, not as a team assignment mechanism**. The algorithm runs KMeans with k=5
               and a fixed random_state on the standardized feature matrix to identify 5 latent student archetypes
               (clusters of students with similar profiles). Then a stratified round-robin team-builder consumes the
               clustering: it iterates through clusters 0..4, popping one student from each cluster per team, until
               the team reaches size 5, then starts a new team. The result is that each team of 5 contains exactly
               one student from each of the 5 archetypes — maximizing intra-team diversity rather than intra-team
               similarity. This inverts the conventional use of clustering for team formation, where naive use would
               assign each cluster as its own team (producing maximally homogeneous teams).

               Final team assignments are joined back to the survey roster by student name and exported to Excel
               (TeamAssignments_Spring2025.xlsx) for instructor handoff. Additional statistical analysis was conducted
               on survey response data to evaluate factors influencing student confidence and retention in the
               engineering program, identifying the impact of diverse teams and hands-on learning experiences on
               classroom satisfaction. Findings informed curriculum improvements and project-based workshop design.
OUTCOMES     : - 30% increase in classroom satisfaction from data-driven, diversity-optimized team groupings
               - Deployed in Spring 2025 EGN2020C-EED2 section (~50 students → 10 teams of 5)
               - Modified K-means: clustering used for archetype detection, then round-robin team building for diversity
                 (each team contains one student from each of 5 clusters)
               - Custom ordinal encoders for experience (4-level) and agreement Likert (-2 to +2) scales
               - Automated data collection, cleaning, and processing pipelines from raw Canvas survey export to Excel output
               - Statistical analysis of survey data identified key factors in student confidence and retention
               - Findings informed curriculum improvements and project-based technical workshop design
               - Produced training materials and instructional videos to standardize TA onboarding
               - Collaborated with faculty and team of 10 teaching assistants
LINK         : (internal Jupyter notebook; code provided privately)
```

---

## ── SOFTWARE & WEB PROJECTS ──

---

### PROJECT: portfolio_website
```
PROJECT_ID   : portfolio_website
TITLE        : Technical Portfolio & Engineering Blog
CATEGORY     : Web / Software
STATUS       : Completed / Live
DATE         : 2024 – Present
TECH_STACK   : SvelteKit, TypeScript, Tailwind CSS, GitHub Actions, Markdown (MDsveX or similar), Static Site
               Generation (SSG), GitHub Pages
DESCRIPTION  : Designed, built, and deployed a personal technical portfolio and engineering blog using SvelteKit
               with Static Site Generation. The site serves as a public-facing index of research, software, and
               hardware projects (this very document's data is structured to mirror the portfolio's project schema —
               each project has an id, name, stack, description, longDesc, category, status, date, outcomes, and
               links array). SSG ensures fast load times, high availability, low hosting cost, and strong SEO. The
               TypeScript-typed `Project[]` data model in `lib/types` enforces schema consistency across every
               project entry rendered on the site.

               A CI/CD pipeline using GitHub Actions automates the deploy flow: pushes to the main branch trigger
               build, prerender, and deploy steps targeting GitHub Pages, ensuring consistent uptime and version-
               controlled releases. A dynamic routing system renders Markdown-based technical write-ups: each blog
               post or project deep-dive is authored as Markdown, parsed at build time, and rendered through a
               typed Svelte component pipeline. Tailwind CSS handles styling with a custom design system tuned for
               readability of technical content.
OUTCOMES     : - Live personal portfolio site with public project index and engineering blog
               - Automated CI/CD pipeline via GitHub Actions, auto-deploying on push to main
               - Static Site Generation for sub-second load times, high availability, and strong SEO
               - Dynamic Markdown rendering system for technical blog posts and project deep-dives
               - TypeScript-typed Project schema enforced across all entries
               - Tailwind-driven custom design system
LINK         : PLACEHOLDER (live site URL) | PLACEHOLDER (GitHub repo)
```

---

### PROJECT: baldi_handwriting
```
PROJECT_ID   : baldi_handwriting
TITLE        : BALDI — Free-Space Handwriting Evaluation System
CATEGORY     : Software / Computer Vision / Machine Learning
STATUS       : Completed (Senior Project)
DATE         : 2025 – 2026
TECH_STACK   : Python, OpenCV 4.13, MediaPipe 0.10.32 (hand landmark detection), TensorFlow 2.20, Keras 3.13,
               NiceGUI 3.7.1 (FastAPI + Quasar), NumPy, SciPy, pandas, Pillow, Matplotlib (TextPath), Dynamic
               Time Warping (DTW), Principal Component Analysis (PCA)
DESCRIPTION  : BALDI is an educational free-space handwriting evaluation system that lets users "air-write" letters
               in front of a webcam and receive real-time feedback on how closely their gesture matches a target
               letter. The system supports two parallel tracking modalities: a hand pinch gesture (using MediaPipe
               hand landmark detection to track thumb–index proximity) and an IR-tipped stylus tracked via custom
               background subtraction. The long-term vision is a practice tool for multi-writing-system language
               learning where users develop muscle memory by drawing characters in free space.

               The recognition pipeline is a four-stage architecture. **Stage 1 — Tracking**: MediaPipe hand landmarks
               are extracted per frame, with a pinch-hysteresis detector (enter threshold 0.042, exit threshold 0.062
               normalized to hand size) preventing oscillation when the user starts/stops a stroke. The parallel IR
               tracker uses an exponential moving average (EMA) adaptive background model (`bg ← 0.97·bg + 0.03·frame`),
               morphological filtering, circularity gating, and a proximity gate (max 120px jump per frame) to track
               an IR reflector tip with high precision.

               **Stage 2 — Trajectory Normalization**: raw stroke coordinates are resampled to a uniform 100 points via
               cumulative arc-length resampling (speed-invariant), mean-centered (translation-invariant), scaled to
               max-norm = 1 (scale-invariant), and rotated to canonical orientation via SVD principal-axis rotation
               (rotation-invariant). This produces a fully-canonical representation invariant to size, position, speed,
               and rotation.

               **Stage 3a — DTW Template Matching**: the normalized trajectory is compared against every stored letter
               template using Dynamic Time Warping, with the DP distance normalized by path length. Confidence is
               computed via an exponential decay: `score = exp(-2.0 · dtw_dist)`. Top-3 predictions are displayed
               live in the UI with confidence meters.

               **Stage 3b — CNN Image Classification (parallel path)**: the normalized trajectory is rendered to a
               64×64 grayscale image which is fed through a 2D convolutional stack and a softmax layer over the 26
               English letters, producing a probability distribution for comparison with the DTW result.

               **Stage 4 — UI / Data**: NiceGUI provides a 703-line single-page app with live camera preview,
               recording controls, evaluation result display, and template saving. A separate Collector App lets
               team members crowdsource training samples — these are stored in `team_templates/` and then curated
               into the main `templates/` set. JSONL evaluation logging captures per-stroke results for analysis.

               Template generation has a clever zero-data baseline: matplotlib's TextPath API extracts the outline
               of glyphs from system fonts as synthetic templates, providing usable initial letter templates before
               any user samples have been collected.

               BALDI was developed as a senior project with collaborators; the upstream repo is hosted under
               AaryanAn/BALDI on GitHub.
OUTCOMES     : - Dual tracking modalities: RGB (MediaPipe) for accessibility + IR stylus for precision
               - DTW template matching with exponential confidence scoring (score = exp(-2.0 · dtw_dist))
               - CNN image classifier: trajectory → 64×64 grayscale → 2D Conv stack → softmax over 26 letters
               - PCA-based normalization pipeline: scale/translation/rotation/speed-invariant via SVD rotation
                 and cumulative arc-length resampling
               - Pinch hysteresis system (enter=0.042, exit=0.062 normalized) prevents stroke jitter
               - EMA background subtraction (0.97/0.03) + morphological filtering + circularity gating for IR tracker
               - Synthetic font template generation from matplotlib TextPath enables zero-sample-data cold start
               - Separate crowdsource collector app for team-based training data collection
               - JSONL evaluation logging for per-stroke analysis and debugging
               - Case-insensitive letter grouping (A/a compete within same bucket) for reduced user confusion
               - Async frame capture via io_bound tasks prevents UI lag during inference
LINK         : https://github.com/AaryanAn/BALDI | Slides: https://docs.google.com/presentation/d/1UlxjqH60OKSlLVXjyVvgAeZdjClexNPi4gJrKc7libo/edit?usp=sharing
```

---

### PROJECT: ignite_spell_caster
```
PROJECT_ID   : ignite_spell_caster
TITLE        : IGNITE — Interactive Magic Spell Caster
CATEGORY     : Software / Computer Vision / Machine Learning / Web
STATUS       : Completed (Senior Project)
DATE         : 2025 – 2026
TECH_STACK   : Vanilla JavaScript (ES6+), TensorFlow.js 4.22.0, MediaPipe Hands (CDN), HTML5 Canvas 2D,
               CSS3 (glassmorphism, backdrop filters), localStorage, IndexedDB (via tf.io), Google Fonts
               (Cinzel, IM Fell English)
DESCRIPTION  : IGNITE is a creative extension of the core trajectory tracking and gesture recognition technology
               built for BALDI (see: baldi_handwriting). It ports BALDI's foundational pipeline — dual-modality
               tracking (MediaPipe hand landmarks + IR background subtraction), arc-length resampling, centroid
               normalization, DTW matching, and CNN inference — into a fully client-side browser application with
               no backend required, then layers on a Harry Potter–themed spell-casting experience where users draw
               shapes in the air to cast "magic spells" that trigger immersive particle animations and audio cues.

               The architecture is the same four-stage pipeline as BALDI (tracking → normalization → recognition →
               output), but each stage is re-implemented in the browser. **Tracking**: MediaPipe Hands via CDN with
               EMA smoothing and hysteresis pinch detection (20% hand-size enter threshold, 40% release). The IR
               tracker uses an EMA background model (`bg ← 0.99·bg + 0.01·frame`), thresholded difference, blob
               centroid detection, and a 200px proximity gate. A still-based draw toggle lets IR wand users hold
               the wand still for ≥1 second to start/stop drawing, with a visual progress arc giving feedback.

               **Normalization**: arc-length resampling to 64 points for speed invariance, then centroid translation
               and max-coordinate scaling for position and scale invariance.

               **Recognition**: dual recognizer architecture. A rule-based geometric classifier identifies the three
               built-in spells (^ for Lumos, v for Nox, R for Revelio) using corner count, Y-reversals, apex/valley
               position, and spatial stem/bulge/leg detection. In parallel, a TensorFlow.js 1D CNN handles
               user-defined custom spells: 3× Conv1D blocks with filters 32→64→128, BatchNormalization, MaxPooling,
               GlobalAveragePooling, a Dense(64) head, and a softmax output. DTW with a Sakoe-Chiba band (±20%)
               provides a separate similarity score: `exp(-dist / 4.0)`.

               **Training pipeline** (also fully in-browser): when the user enables training mode and draws a path,
               a label dialog with inline SVG preview captures the name. Normalized paths are stored in localStorage.
               When "Train Model" is clicked, data augmentation produces 4× copies per example (±15% scale jitter,
               σ=0.03 noise, 50% time-reversal); the model is built and fit for 100 epochs; trained weights are
               persisted to IndexedDB via tf.io. The model is immediately available for inference in normal mode.

               **Output stage**: recognized spells trigger one of 7 particle effect types with per-particle gravity,
               velocity damping, and lifetime decay; spell book cards highlight; toast notifications display.
               Tracker pause/resume prevents double-casting during spell animations. Visual styling uses
               glassmorphism with backdrop filters and thematic Cinzel/IM Fell English fonts for immersion.

               All training data and model weights stay on-device — there is no backend, so privacy is structural.
OUTCOMES     : - Fully client-side: all tracking, inference, and training run in-browser (no server, no backend)
               - Direct technical extension of BALDI architecture into a browser-deployable interactive experience
               - Dual recognizer: rule-based geometric classifier (instant, built-in spells) + 1D CNN (user-trainable
                 custom spells, in-browser training)
               - 1D CNN: 3× Conv1D blocks (32→64→128 filters) + BatchNorm + GlobalAvgPool → Dense(64) → Softmax
               - Data augmentation pipeline: ±15% scale jitter, σ=0.03 noise, 50% time-reversal (4× per sample)
               - Arc-length resampling to 64 points for drawing-speed invariance
               - DTW with Sakoe-Chiba band (±20%) for template similarity scoring (exp(-dist/4.0))
               - 7 distinct particle effect types with per-particle gravity, velocity damping, and lifetime decay
               - Still-based IR wand draw toggle: hold still ≥1 second to start/stop drawing, visual progress arc
               - Model persistence via IndexedDB; training data via localStorage; structurally private (no server)
               - Glassmorphism + Harry Potter aesthetic (Cinzel/IM Fell English fonts, backdrop filters)
LINK         : https://bishyboi.github.io/IGNITE | https://github.com/bishyboi/IGNITE | Slides: https://docs.google.com/presentation/d/1UlxjqH60OKSlLVXjyVvgAeZdjClexNPi4gJrKc7libo/edit?usp=sharing
```

---

## ── HARDWARE & EMBEDDED SYSTEMS PROJECTS ──

---

### PROJECT: biomimetic_bird_robot
```
PROJECT_ID   : biomimetic_bird_robot
TITLE        : Biomimetic Bird Robot (Inspired by FESTO BionicSwift)
CATEGORY     : Hardware / Robotics / Materials Engineering
STATUS       : Discontinued — fully designed but never printed or flight-tested due to team graduation timeline
DATE         : August 2022 – 2026 (development concluded)
TECH_STACK   : Fusion 360 (CAD), Arduino, Raspberry Pi, additive manufacturing (3D printing) — nylon, glass fiber,
               carbon fiber, and Nylon 66 filaments, RC electronics (motors, ESCs, receivers), embedded cameras,
               Python (control software)
DESCRIPTION  : As Team Lead of UF's Experimental 3D-Printing Design Team, led an interdisciplinary group of mechanical,
               aerospace, and materials engineering students through the multi-year design of a biomimetic flying bird
               robot inspired by FESTO's BionicSwift. The team completed full mechanical CAD design in Fusion 360
               covering the airframe and wing mechanism, fully specified the electronic system (Arduino/Raspberry Pi
               controllers, motors, cameras, RC electronics), and reached the pre-flight test phase — ready to 3D print
               and assemble parts for the first flight test — but team graduation and time constraints prevented
               completion of the print, assembly, and flight-test phases. The project is now discontinued.

               Despite not flying, the project produced two durable engineering outputs. First, a complete Fusion 360
               CAD model of the airframe and wing mechanism. Second — and more reusable for the team's downstream work
               — a systematic experimental material-selection methodology for flight-capable 3D-printed structures.
               Multiple candidate filaments (nylon, glass fiber composites, carbon fiber composites, and Nylon 66)
               were evaluated across flexural modulus, weight, and material cost; the analysis identified Nylon 66
               as the optimal filament based on its combined strength-to-weight ratio and cost efficiency, providing
               a reusable selection criterion for other airborne projects developed by the design team.

               Project management responsibilities included organizing technical meetings, tracking development
               milestones, and facilitating cross-disciplinary collaboration among mechanical, aerospace, and
               materials engineering students to improve prototyping efficiency and reduce development delays across
               concurrent design-team projects.
OUTCOMES     : - Complete Fusion 360 CAD model of airframe and wing mechanism
               - Full electronic system design (motors, cameras, RC electronics) specified and ready to assemble
               - Nylon 66 identified as optimal filament via systematic material analysis (flexural modulus, weight, cost)
               - Reusable material-selection methodology adopted by the design team for other airborne projects
               - Coordinated interdisciplinary team of mechanical, aerospace, and materials engineering students
               - Reached pre-print, pre-flight stage; print/assembly/flight phases not completed due to team graduation
LINK         : (no public repo)
```

---

### PROJECT: bb8_robot
```
PROJECT_ID   : bb8_robot
TITLE        : BB-8 Robotic Platform
CATEGORY     : Hardware / Robotics
STATUS       : Completed
DATE         : August 2022 – Present (ongoing design team)
TECH_STACK   : Arduino, Raspberry Pi, CAD, 3D printing, RC electronics (motors, ESCs, IMU), Python
DESCRIPTION  : Designed and built a functional BB-8 inspired rolling robotic platform as part of UF's Experimental
               3D-Printing Design Team. The project required integrating mechanical CAD design, additive manufacturing
               of structural components, and embedded electronics for locomotion and balance control of the spherical
               body and detachable head. Coordinated CAD development for the rolling-sphere chassis and head
               attachment mechanism, multi-component 3D printing workflows, and integration of motor drivers, IMU
               sensors, and RC control electronics. The build demonstrated end-to-end embedded systems integration
               with 3D-printed mechanical structures, including the non-trivial control challenge of stabilizing a
               head atop a free-rolling spherical body.
OUTCOMES     : - Functional rolling BB-8 robot prototype with stabilized head
               - Demonstrated embedded systems integration with 3D-printed mechanical structures
               - Coordinated multi-component CAD and 3D-print workflow
LINK         : https://github.com/bishyboi/bb8
```

---

### PROJECT: openai_chatbot_hardware
```
PROJECT_ID   : openai_chatbot_hardware
TITLE        : Julito-D2 — Embedded Voice-to-Voice AI Chatbot (OpenAI API on Raspberry Pi)
CATEGORY     : Hardware / Software / Embedded AI
STATUS       : Completed
DATE         : 2023 – 2024
TECH_STACK   : Python, OpenAI API (chat completions), Raspberry Pi (Linux), audio capture (microphone), speech-to-text
               (Whisper or platform-native STT), text-to-speech (TTS engine), speaker output, USB audio I/O
DESCRIPTION  : Julito-D2 deploys the OpenAI API on a Raspberry Pi embedded Linux system to create a self-contained
               interactive physical voice-to-voice chatbot. The device captures spoken input from a microphone,
               transcribes it via speech-to-text, sends the transcribed prompt to the OpenAI chat completions API,
               receives the model's response, and synthesizes spoken audio output via a text-to-speech engine and
               speaker — producing a fully voice-driven interaction loop on standalone embedded hardware. The build
               demonstrates the integration of cloud-hosted large language models with on-device audio I/O for
               physical AI companions, and was developed as part of UF's Experimental 3D-Printing Design Team's
               Python software integration work.
OUTCOMES     : - Functional interactive physical AI chatbot with voice-to-voice interaction loop
               - Real-time audio response generation on embedded hardware
               - Demonstrated cloud-LLM integration with on-device audio I/O on Raspberry Pi
LINK         : https://github.com/bishyboi/Julito-D2
```

---

### PROJECT: emg_biofeedback_device
```
PROJECT_ID   : emg_biofeedback_device
TITLE        : Arduino EMG and Heart Rate Biofeedback Devices (Community Outreach)
CATEGORY     : Hardware / Research / Outreach
STATUS       : Completed
DATE         : 2022 – 2024
TECH_STACK   : Arduino, EMG (electromyography) sensor, servo motor, fingertip light/photoplethysmography (PPG)
               sensor, LED array, real-time signal processing
DESCRIPTION  : Designed and built two complementary interactive biofeedback devices for community outreach events
               run by UF's Human Neuromechanics Laboratory (HNL). Both devices were engineered to make abstract
               physiological signals tangible and interactive for non-expert audiences — particularly K-12 students,
               prospective undergraduates, and public-facing lab demonstrations — by translating real-time biosignals
               into directly observable physical motion or visual feedback.

               **Device 1 — EMG-driven servo motor**: an Arduino reads an EMG sensor attached to the user's bicep,
               processes the muscle-activity signal in real time, and drives a servo motor that turns proportionally
               to detected muscle contraction. When a participant flexes their bicep, the motor visibly rotates,
               giving them immediate physical feedback on their own muscle activation. The device lets visitors see
               and physically interact with their own electrical neuromuscular signals.

               **Device 2 — Heart rate carnival game**: a fingertip light sensor (photoplethysmography-style optical
               sensor placed against the user's fingertip) measures pulse via blood-volume-modulated light absorption.
               The signal is processed on an Arduino to extract heart rate in real time, which drives a carnival-style
               progressive LED display — as the user's heart rate increases (e.g., from exercise, excitement, or
               focused attention), additional lights progressively illuminate, creating a game-like, immediately
               engaging visualization of cardiovascular activity.

               Both devices demonstrate real-time embedded signal processing on Arduino hardware and serve the HNL's
               broader mission of public engagement with human physiology and sensor-based research.
OUTCOMES     : - Two distinct functional biofeedback devices built and deployed for outreach
               - Device 1: bicep EMG → real-time servo motor rotation, demonstrating direct neuromuscular feedback
               - Device 2: fingertip optical heart rate sensor → progressive LED carnival-game display
               - Real-time embedded signal processing on Arduino with sensor-actuator and sensor-display loops
               - Used in UF Human Neuromechanics Lab community outreach events
               - Made physiology tangible and interactive for non-expert public audiences
LINK         : (no public repo)
```

---

## ── PUBLICATIONS ──
> These are peer-reviewed or preprint research outputs. Marked separately from projects.

---

### PUBLICATION: pmr_autonomic_paper
```
PUBLICATION_ID : pmr_autonomic_paper
TITLE          : Increased symptomatic autonomic dysfunction is associated with greater cardiovascular endothelial
                 dysfunction following spinal cord injury
AUTHORS        : Pramanik B, Fernandez KA, Seidel-Miller K, Park A, Solinsky R
JOURNAL        : PM&R (Physical Medicine & Rehabilitation)
STATUS         : Published
DATE           : December 25, 2025 (Epub ahead of print)
DOI            : 10.1002/pmrj.70069
PMID           : 41447129
DESCRIPTION    : Case-control study evaluating the correlation between symptomatic blood pressure instability (measured
                 via the validated Autonomic Dysfunction Following SCI / ADFSCI survey) and objective vascular endothelial
                 dysfunction (measured via brachial flow mediated dilation ultrasound with allometric scaling) in 24
                 individuals with traumatic SCI (≥1 year prior, AIS A–D, NLI ≥T12) versus 14 matched uninjured controls.

                 The study used BWave.US (see: bwave_fmd_tool) as the FMD measurement engine, with Sobel edge detection,
                 Otsu binary thresholding, and watershed segmentation extracting per-frame brachial artery diameters
                 from B-mode ultrasound. Allometric scaling per consensus recommendations corrected for baseline
                 diameter variability. Linear correlation analysis between ADFSCI total scores and allometrically-scaled
                 %FMD identified a significant moderate negative correlation in SCI patients but not in controls,
                 establishing for the first time that more severe symptoms of blood pressure instability following SCI
                 are objectively associated with greater vascular endothelial dysfunction — making management of
                 orthostatic hypotension and autonomic dysreflexia high-potential modifiable cardiovascular risk
                 factors for this population.

                 Key results: ADFSCI total scores significantly higher in SCI (median 41.0, IQR 17–75.6) vs controls
                 (median 9.0, IQR 4.75–13), p=0.002. %FMD: 6.3% ± 5.7% (SCI) vs 16.4% ± 7.6% (controls), p<0.001.
                 Allometrically-scaled FMD_A: 30.4% ± 7.5% (SCI) vs 41.1% ± 8.2% (controls), p<0.001. ADFSCI vs FMD_A
                 correlation in SCI: R²=0.24, p=0.03; no correlation in controls (R²=0.03, p=0.57).
LINK           : https://doi.org/10.1002/pmrj.70069
```

---

### PUBLICATION: medrxiv_fmd_preprint
```
PUBLICATION_ID : medrxiv_fmd_preprint
TITLE          : A translational open-source flow mediated dilation assessment tool with improved automated edge detection
AUTHORS        : Pramanik B, Veith D, Fernandez KA, Asp AJ, Solinsky R
JOURNAL        : medRxiv (preprint, in review)
STATUS         : In Review
DATE           : March 18, 2025
DOI            : 10.1101/2025.03.18.25324231
DESCRIPTION    : Describes the development and validation of BWave.US (see: bwave_fmd_tool), a novel open-source FMD
                 measurement tool, and compares its performance head-to-head against FloWave.US (the laboratory gold
                 standard) on a dataset of 38 individuals (24 SCI, 14 controls). The paper formally documents the
                 image processing pipeline (Sobel edge detection → Otsu binary thresholding → watershed segmentation
                 → linear least-squares wall approximation), the signal processing chain (second-order Butterworth
                 high-pass at 0.05 Hz, two-stage outlier removal), and the validation methodology (interrater
                 reliability via ICC and RMSE, frame-read threshold compliance, Bland-Altman bias analysis).
                 Demonstrates significant improvements in retained usable data, especially in post-occlusion frames
                 where motion artifact from vessel dilation challenges automated edge detection. Designed to enable
                 FMD measurements in clinical environments rather than constrained laboratory settings.
LINK           : https://doi.org/10.1101/2025.03.18.25324231
```

---

## ── ADDITIONAL PROJECTS (TO BE FILLED IN) ──
> Add personal/side projects below following the same schema.

```
PROJECT_ID   : [TO BE ADDED]
TITLE        : [TO BE ADDED]
CATEGORY     : [TO BE ADDED]
STATUS       : [TO BE ADDED]
DATE         : [TO BE ADDED]
TECH_STACK   : [TO BE ADDED]
DESCRIPTION  : [TO BE ADDED]
OUTCOMES     : [TO BE ADDED]
LINK         : [TO BE ADDED]
```

---

## QUICK REFERENCE INDEX

| ID | Title | Category | Status |
|---|---|---|---|
| mayo_autonomic_ml | Autonomic Dysfunction Phenotyping — UMAP + Geodesic ML | Research / Data Science / Comp. Geometry | In Progress |
| bwave_fmd_tool | BWave.US — FMD Assessment Tool | Research / Software / Medical Imaging | Published |
| mayo_patient_data_webapp | Patient Data Web App (Mayo) | Research / Software / Internal Tool | Completed |
| scene_graph_generation | Scene Graph Generation from Video | Research / Data Science / Computer Vision | Completed |
| schizophrenia_bioinformatics | Bioinformatic Analysis of Schizophrenia | Research / Data Science / Bioinformatics | Completed |
| eeg_motor_research | Effective Connectivity Analysis of EEG during Table Tennis | Research / Data Science / Neuroscience | Completed |
| uf_team_formation_ml | ML-Optimized Student Team Formation | Data Science / Software / Education Research | Completed |
| portfolio_website | Technical Portfolio & Engineering Blog | Web / Software | Live |
| baldi_handwriting | BALDI — Free-Space Handwriting Evaluation System | Software / CV / ML | Completed |
| ignite_spell_caster | IGNITE — Interactive Magic Spell Caster | Software / CV / ML / Web | Completed |
| biomimetic_bird_robot | Biomimetic Bird Robot (BionicSwift-inspired) | Hardware / Robotics / Materials | Discontinued |
| bb8_robot | BB-8 Robotic Platform | Hardware / Robotics | Completed |
| openai_chatbot_hardware | Julito-D2 — Embedded Voice-to-Voice AI Chatbot | Hardware / Software / Embedded AI | Completed |
| emg_biofeedback_device | EMG/Heart Rate Biofeedback Device | Hardware / Research / Outreach | Completed |
| pmr_autonomic_paper | PM&R Publication — Autonomic Dysfunction & FMD | Publication | Published |
| medrxiv_fmd_preprint | medRxiv Preprint — BWave.US FMD Tool | Publication | In Review |