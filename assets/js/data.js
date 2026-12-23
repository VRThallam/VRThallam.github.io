/* ==========================================================================
   Structured Academic Data — Venugopal Reddy Thallam
   Edit this file to add new publications, projects, grants, or news items.
   ========================================================================== */

const SITE_DATA = {
  news: [
    { date: "2026", text: "Awarded the <strong>Capstone Award</strong> from STINT, Sweden, and full funding for the 15th UNESCO/IOC-RTRC-ODC Training Course in Qingdao, China." },
    { date: "2026", text: "Accepted paper in <em>Earth Systems and Environment</em> on pre-monsoon Bay of Bengal cyclones Viyaru &amp; Lehar, and in <em>npj Natural Hazards</em> on navigating complexity in disaster risk reduction." },
    { date: "2025–26", text: "Nominated by KVA and STINT (Sweden) for the <strong>JSPS Postdoctoral Fellowship</strong>." },
    { date: "2025", text: "Defended PhD in Meteorology at Uppsala University (<em>Quantifying and Reducing Uncertainties in Studying Atmospheric Rivers and Moisture Transport</em>); named Top 100 Most-Cited Researcher in <em>Discover Cities</em> (Springer Nature)." },
    { date: "2025", text: "Published structural uncertainty study on Euro-Atlantic atmospheric rivers in <em>Scientific Reports</em> and accepted paper on tropical downwelling radiative fluxes in <em>Atmospheric Measurement Techniques</em>." }
  ],

  projects: [
    {
      category: "current",
      badge: "Current Research",
      title: "GREENFEEDBACK: Greenhouse Gas Fluxes and Earth System Feedbacks (EU Horizon)",
      description: "Coupled Earth system modelling and AI emulators within EC-Earth3/4 (WP6) to quantify land–atmosphere–ocean greenhouse gas fluxes, replace legacy static snow schemes in LPJ-GUESS with a dynamical snow scheme, and remap NEMO/PISCES ocean carbon fluxes onto the IFS grid across global estuaries and Arctic marginal ice zones.",
      links: [
        { label: "EU-GreenFeedback Portal", url: "https://eu-greenfeedback.com/" },
        { label: "EC-Earth3 GHG & Arctic Flux Dataset (Zenodo, 2026)", url: "https://doi.org/10.5281/zenodo.21920966" }
      ]
    },
    {
      category: "current",
      badge: "Current Research",
      title: "Atmospheric Rivers, Hydro-Meteorological Extremes & Disaster Risk",
      description: "Global and Euro-Atlantic tracking of atmospheric rivers (ARs), moisture transport dynamics, structural and parametric detection uncertainty (TECA-BARD), AR impact scaling, and compound hydro-meteorological extremes linked to early warning and disaster risk reduction.",
      links: [
        { label: "Structural uncertainty in Euro-Atlantic ARs (Sci. Rep., 2025)", url: "https://doi.org/10.1038/s41598-025-19685-1" },
        { label: "PhD Thesis — Uppsala University (DiVA, 2025)", url: "https://uu.diva-portal.org/smash/resultList.jsf?query=Venugopal+Thandlam" },
        { label: "Euro-Atlantic AR variability (Theor. Appl. Climatol., 2021)", url: "https://doi.org/10.1007/s00704-021-03776-w" },
        { label: "Rivers in the Sky Review (2022)", url: "https://doi.org/10.13140/RG.2.2.23875.58404" },
        { label: "Early Warning Systems (J. Extreme Events, 2019)", url: "https://doi.org/10.1142/S2345737619500039" }
      ],
      notes: "Also includes accepted paper in npj Natural Hazards (2025/2026) and 2026 revisions in Journal of Climate (parametric AR uncertainty) & Scientific Reports (AR scaling metrics)."
    },
    {
      category: "current",
      badge: "Current Research",
      title: "AI, Machine Learning & Data-Driven Weather and Climate Forecasting",
      description: "Develops and benchmarks physics-informed ML, deep learning ensembles, and foundation/data-driven weather models (IFS, GFS, Pangu-Weather, GraphCast) alongside NMME and CCSM4 seasonal ensembles for subseasonal-to-seasonal (S2S) Indian monsoon rainfall prediction, ocean modelling, and gap-filling satellite and buoy radiative fluxes.",
      links: [
        { label: "Soft-computing ensemble monsoon forecasting (Meteorol. Appl., 2017)", url: "https://doi.org/10.1002/met.1650" },
        { label: "ML for Ocean Modelling Workshop (Zenodo, 2025)", url: "https://doi.org/10.5281/zenodo.15827422" },
        { label: "ML4Monsoons & GTMBA-ML on GitHub", url: "https://github.com/VRThallam" }
      ],
      notes: "Includes 2026 Scientific Reports manuscript (minor revision: medium-range predictability of Indian monsoon rainfall and extremes in global data-driven models) and active manuscripts in preparation: S2S ML monsoon prediction, CERES/GTMBA ML gap-filling, NMME & CCSM4 benchmarking, and Pangu-Weather/GraphCast regional skill over India."
    },
    {
      category: "previous",
      badge: "Previous Research",
      title: "Surface Downwelling Radiative Fluxes & Tropical Ocean–Atmosphere Uncertainties",
      description: "Comprehensive validation and uncertainty quantification of satellite-derived (MODIS-CERES) and reanalysis surface shortwave and longwave downwelling radiative fluxes against Global Tropical Moored Buoy Array (GTMBA) and OMNI buoy observations to improve forcing of GCMs and Earth System Models.",
      links: [
        { label: "CERES/MODIS Flux Uncertainties (Ocean-Land-Atmosphere Res., 2022)", url: "https://doi.org/10.34133/olar.0003" },
        { label: "Tropical Ocean Radiative Flux Evaluation (SN Appl. Sci., 2019)", url: "https://doi.org/10.1007/s42452-019-1172-2" },
        { label: "MODIS/CERES Evaluation over Tropical Oceans (Proc. SPIE, 2016)", url: "https://doi.org/10.1117/12.2228041" }
      ],
      notes: "Accepted (2025): Probing the spuriousness of observed downwelling radiative fluxes over the global Tropical Oceans (Atmospheric Measurement Techniques)."
    },
    {
      category: "previous",
      badge: "Previous Research",
      title: "Indian Ocean Dynamics, Upper Ocean Heat Variability & Indian Summer Monsoon",
      description: "Investigates coupled ocean–atmosphere processes (ENSO, IOD, equatorial sea-level monopole), Southwestern Indian Ocean heat capacitance, Bay of Bengal geostrophic circulation, Indian Ocean reanalysis, and Arabian Sea biogeochemical responses controlling Indian summer monsoon variability.",
      links: [
        { label: "Southwestern Indian Ocean capacitance & ISMR (Sci. Rep., 2023)", url: "https://doi.org/10.1038/s41598-023-32840-w" },
        { label: "Equatorial Indian Ocean sea-level monopole (npj Clim. Atmos. Sci., 2020)", url: "https://doi.org/10.1038/s41612-020-0127-z" },
        { label: "Improved ocean analysis for the Indian Ocean (J. Oper. Oceanogr., 2018)", url: "https://doi.org/10.1080/1755876X.2018.1547261" },
        { label: "Statistical evidence for SWIO heat content & ISMR (Sci. Rep., 2018)", url: "https://doi.org/10.1038/s41598-018-30552-0" },
        { label: "Arabian Sea phytoplankton response (J. Marine Systems, 2018)", url: "https://doi.org/10.1016/j.jmarsys.2018.02.002" },
        { label: "Ocean mean temperatures & ISMR (Atmos. Sci. Lett., 2015)", url: "https://doi.org/10.1002/asl2.576" }
      ],
      notes: "Also includes Bay of Bengal geostrophic velocity estimation without salinity profiles (Int. J. Oceans Oceanogr., 2018) and submitted manuscript: Seasonal reversal of dust and chlorophyll associations in the Arabian Gulf (Ocean Science Journal, OSJO-D-26-00231)."
    },
    {
      category: "previous",
      badge: "Previous Research",
      title: "Satellite Remote Sensing & Neural Network Atmospheric Profile Retrieval",
      description: "Developed artificial neural network algorithms combining geostationary satellite observations with GPS Radio Occultation (GPSRO) profiles to enhance the vertical resolution of atmospheric relative humidity data (M.Tech thesis at NRSC/ISRO, Hyderabad).",
      links: [
        { label: "Enhancing vertical resolution of satellite profiles via ML (IJAR, 2018)", url: "https://doi.org/10.21474/IJAR01/7836" },
        { label: "Neural Network RH Profile Retrieval (ResearchGate, 2012)", url: "https://doi.org/10.13140/RG.2.1.4741.0966" }
      ]
    },
    {
      category: "other",
      badge: "Other Projects",
      title: "Tropical Cyclone Dynamics, Air–Sea Interactions & Lightning in the Bay of Bengal",
      description: "Investigates the life cycle, convective organization, and upper-ocean response of Bay of Bengal tropical cyclones by combining WWLLN lightning observations, onboard cruise XBT/XCTD/CTD measurements, and tropical cyclone heat potential (TCHP) datasets.",
      figure: "assets/img/cyclone_lightning_timeseries.png",
      caption: "WWLLN lightning stroke counts across radial bands (colored bars) vs. maximum sustained wind speed (black line) during Bay of Bengal cyclones Mahasen, Kyant, Roanu, and Komen (Banik, Thandlam et al., 2021).",
      links: [
        { label: "Bay of Bengal cyclone–lightning dynamics (Meteorol. Atmos. Phys., 2021)", url: "https://doi.org/10.1007/s00703-021-00824-y" },
        { label: "North Indian Ocean TCHP Atlas (2012)", url: "https://doi.org/10.13140/RG.2.1.1333.2249" }
      ],
      notes: "Accepted (2026): Stronger air–sea interactions in pre-monsoon cyclones Viyaru and Lehar (Earth Systems and Environment). In prep.: Pre-cyclone ocean state & Bay of Bengal cyclones."
    },
    {
      category: "other",
      badge: "Other Projects",
      title: "Extreme Summer Monsoon Precipitation & Regional Climate Variability",
      description: "Diagnoses large-scale circulation, vertical moisture surges, and synoptic drivers behind extreme 5-day Indian summer monsoon rainfall events across western, central, and northeastern India, alongside benchmarking CMIP6 climate variability during the recent accelerated warming epoch.",
      figure: "assets/img/monsoon_vertical_moisture_flux.png",
      caption: "Time–pressure vertical cross-section (1000–200 hPa, D-2 to D+2) of atmospheric moisture flux (kg/kg·m/s) showing intense tropospheric moisture surges during extreme Indian summer monsoon rainfall events (Kaagita, Thandlam et al., 2024).",
      links: [
        { label: "Atmospheric variability & extreme monsoon precipitation (Discover Atmosphere, 2024)", url: "https://doi.org/10.1007/s44292-024-00021-7" }
      ],
      notes: "Revision submitted: Benchmarking Regional Climate Variability in CMIP6 over India in the Recent Accelerated Global Warming Epoch. Submitted (2026): Hydroclimatic regimes and twenty-first-century changes in wet, dry, and warm extremes over the Andaman and Nicobar Islands (Discover Hazards)."
    },
    {
      category: "other",
      badge: "Other Projects",
      title: "Historical & Future Urban Climate Extremes (Indian Megacities & Tirupati)",
      description: "Examines multi-decadal meteorological trends, seasonal wind regimes, and CMIP6/IPCC AR6 projected changes in extreme precipitation, heat stress, and warm days across rapidly developing Indian urban regions to inform urban climate adaptation.",
      figure: "assets/img/urban_tmax_tmin_trends.png",
      caption: "Long-term annual and seasonal trends (1969–2022) in maximum (Tmax) and minimum (Tmin) temperatures over Tirupati, showing accelerated recent warming with regression slopes and confidence bands (Thandlam et al., Discover Cities, 2024).",
      links: [
        { label: "Long-term meteorological characteristics over Tirupati (Discover Cities, 2024)", url: "https://doi.org/10.1007/s44327-024-00013-7" }
      ],
      notes: "Also published in Mausam (2025, 76(4), 1131–1156) and 2025 National Symposium on 75 Years of Mausam (IPCC AR6 projections)."
    },
    {
      category: "other",
      badge: "Other Projects",
      title: "Astrophysics & Theoretical Physics: Graviton–Photon Mixing",
      description: "Investigated graviton–photon oscillation and mixing in magnetized astrophysical environments during a research fellowship at Novosibirsk State University and the Russian Academy of Sciences.",
      links: [
        { label: "Graviton–photon mixing (Phys. Rev. D 99, 044022, 2019)", url: "https://link.aps.org/doi/10.1103/PhysRevD.99.044022" }
      ]
    }
  ],

  publications: [
    // --- Accepted / In Review / In Prep ---
    { year: "2026", type: "preprint", status: "Preprint", title: "Carbonate variability and limits of process attribution in the Arabian Gulf and Red Sea", authors: "A. V. Chandrasekhararao, <strong>V. Thandlam</strong>", venue: "ResearchGate Preprint" },
    { year: "2026", type: "preprint", status: "Minor Revision", title: "Medium-range predictability of Indian monsoon rainfall and wet, warm and cold extremes in global data-driven weather models", authors: "P. Chand, <strong>V. Thandlam</strong>", venue: "Scientific Reports" },
    { year: "2026", type: "preprint", status: "Submitted", title: "Seasonal reversal of dust and chlorophyll associations in the Arabian Gulf: disentangling physical mixing, retrieval uncertainty, and biological fertilization", authors: "A. V. Chandrasekhararao, <strong>V. Thandlam</strong>", venue: "Ocean Science Journal (OSJO-D-26-00231)" },
    { year: "2026", type: "preprint", status: "Submitted", title: "Hydroclimatic regimes and twenty-first-century changes in wet, dry, and warm extremes over the Andaman and Nicobar Islands", authors: "V. Kaagita, <strong>V. Thandlam</strong>", venue: "Discover Hazards" },
    { year: "2026", type: "journal", status: "Accepted", title: "Stronger air–sea interactions in pre-monsoon cyclones: Contrasting upper ocean response to Viyaru and Lehar in the Bay of Bengal", authors: "<strong>V. Thandlam</strong>, T. Zhang, P. Malakar, H. Rahaman", venue: "Earth Systems and Environment (ESEV-D-26-00550R3)" },
    { year: "2026", type: "journal", title: "Unpacking and navigating complexity in disaster risk reduction", authors: "S. Lindersson, G. Di Baldassarre, C. F. Parker, …, <strong>V. Thandlam</strong>, …, D. Nohrstedt", venue: "npj Natural Hazards, 3(1), 104" },
    { year: "2026", type: "preprint", status: "Revision Submitted", title: "Domain and Background Field Configuration Drive Parametric Uncertainty in Atmospheric River Detection over the Euro-Atlantic", authors: "<strong>V. Thandlam</strong>, A. Rutgersson, E. Sahlée", venue: "Journal of Climate" },
    { year: "2026", type: "preprint", status: "Revision Submitted", title: "Improved Scaling and Impact Metrics for Euro-Atlantic Atmospheric Rivers", authors: "<strong>V. Thandlam</strong>, E. Sahlée, A. Rutgersson", venue: "Scientific Reports" },
    { year: "2026", type: "preprint", status: "Revision Submitted", title: "Benchmarking Regional Climate Variability in CMIP6 over India in the Recent Accelerated Global Warming Epoch", authors: "<strong>V. Thandlam</strong>, V. Kaagita, V. R. Sakirevupalli", venue: "Manuscript under revision" },
    { year: "2026", type: "preprint", status: "In Preparation", title: "Improving S2S Prediction of Indian Summer Monsoon Rainfall Using Machine Learning", authors: "<strong>V. Thandlam</strong>, S. Paul, V. Kaagita, Sumith", venue: "Manuscript in preparation" },
    { year: "2026", type: "preprint", status: "In Preparation", title: "Gap-filling GTMBA observed downwelling radiation fluxes using CERES satellite data and machine learning", authors: "<strong>V. Thandlam</strong>, Sumith, V. Kaagita, S. Paul", venue: "Manuscript in preparation" },
    { year: "2026", type: "preprint", status: "In Preparation", title: "Benchmarking NMME Seasonal Forecasts of Winter Monsoon Rainfall over India using Multi-Resolution Observations", authors: "<strong>V. Thandlam</strong>, P. Malakar, M. Rao", venue: "Manuscript in preparation" },
    { year: "2026", type: "preprint", status: "In Preparation", title: "Upper Ocean Response to Bay of Bengal Cyclones is Dominated by Pre-Cyclone Ocean State Rather than Cyclone Intensity", authors: "P. Malakar, T. Zhang, <strong>V. Thandlam</strong>, T. V. S. Uday Bhaskar, H. Rahaman", venue: "Manuscript in preparation" },
    { year: "2026", type: "preprint", status: "In Preparation", title: "Evaluation of Seasonal Summer Monsoon Predictions of Long-term CCSM4 Ensembles over India using IMD Observations", authors: "<strong>V. Thandlam</strong>, V. Kaagita", venue: "Manuscript in preparation" },
    { year: "2026", type: "preprint", status: "In Preparation", title: "Assessing the Regional Forecasting Skill of Data-Driven Models over India: A Comparative Study using IFS, GFS, Pangu-Weather and GraphCast", authors: "<strong>V. Thandlam</strong>, Vedavathi", venue: "Manuscript in preparation" },
    // --- 2025 ---
    { year: "2025", type: "journal", status: "Accepted", title: "Probing the spuriousness of observed downwelling radiative fluxes over the global Tropical Oceans", authors: "<strong>V. Thandlam</strong>, T. Davis, V. Kaagita, A. Rutgersson, H. Rahaman", venue: "Atmospheric Measurement Techniques" },
    { year: "2025", type: "journal", title: "Structural uncertainty in mapping Euro-Atlantic atmospheric rivers obscures understanding of associated meteorological extremes", authors: "<strong>V. Thandlam</strong>, A. Rutgersson, E. Sahlée", venue: "Scientific Reports, 15, 33325", doi: "https://doi.org/10.1038/s41598-025-19685-1" },
    { year: "2025", type: "journal", title: "Future changes in extreme precipitation and warm days over megacities of India and the semi-arid Tirupati district", authors: "K. Venkatramana, <strong>V. Thandlam</strong>, V. R. Sakirevupalli, B. Pookkandy, S. Bathireddy Gari", venue: "Mausam (Formerly Quarterly Journal of Meteorology, Hydrology & Geophysics), 76(4), 1131–1156" },
    { year: "2025", type: "thesis", title: "Quantifying and Reducing Uncertainties in Studying Atmospheric Rivers and Moisture Transport: From Data and Heuristics to Scaling and Impacts", authors: "<strong>V. R. Thallam</strong>", venue: "Doctoral Dissertation, Department of Earth Sciences, Uppsala University (DiVA)", doi: "https://uu.diva-portal.org/smash/resultList.jsf?query=Venugopal+Thandlam" },
    { year: "2025", type: "conference", title: "Machine Learning for Ocean Modelling Workshop, Reading, 24–25 June 2025 — Posters and Presentation Slides", authors: "B. Antonio, B. Lawrence, S. Ouala, …, <strong>V. Thandlam</strong>, …, R. Fablet", venue: "University of Reading / Zenodo", doi: "https://doi.org/10.5281/zenodo.15827422" },
    { year: "2025", type: "conference", title: "Assessment of future climate projections for Tirupati district using the latest IPCC AR6 models", authors: "V. Kaagita, <strong>V. Thandlam</strong>, V. R. Sakirevupalli, B. Pookkandy", venue: "National Symposium on Seventy-Five Years of Accomplishment of Mausam" },
    // --- 2024 ---
    { year: "2024", type: "journal", title: "Diagnosing the role of atmospheric variability on the extreme summer monsoon precipitation events over India", authors: "V. Kaagita, <strong>V. Thandlam</strong>, V. R. Sakirevupalli, S. K. Muriki, M. Mathew", venue: "Discover Atmosphere, 2, 19", doi: "https://doi.org/10.1007/s44292-024-00021-7" },
    { year: "2024", type: "journal", title: "Long-term meteorological characteristics and extreme climate indices over Tirupati: a rapidly developing tropical city", authors: "<strong>V. Thandlam</strong>, V. Kaagita, V. R. Sakirevupalli", venue: "Discover Cities, 1, 14 (Top 100 Most-Cited 2025)", doi: "https://doi.org/10.1007/s44327-024-00013-7" },
    // --- 2023 ---
    { year: "2023", type: "journal", title: "Quantifying the role of antecedent Southwestern Indian Ocean capacitance on the summer monsoon rainfall variability over homogeneous regions of India", authors: "<strong>V. Thandlam</strong>, H. Rahaman, A. Rutgersson, et al.", venue: "Scientific Reports, 13, 5553", doi: "https://doi.org/10.1038/s41598-023-32840-w" },
    // --- 2022 ---
    { year: "2022", type: "journal", title: "Quantifying uncertainties in CERES/MODIS downwelling radiation fluxes in the global tropical oceans", authors: "<strong>V. Thandlam</strong>, A. Rutgersson, H. Rahaman, M. Yabaku, V. Kaagita, V. R. Sakirevupalli", venue: "Ocean-Land-Atmosphere Research (SPJ)", doi: "https://doi.org/10.34133/olar.0003" },
    { year: "2022", type: "conference", title: "Rivers in the sky: Atmospheric rivers and hydro-meteorological extremes — An introduction and review of recent studies", authors: "<strong>V. Thandlam</strong>, A. Rutgersson, E. Sahlée", venue: "Uppsala University / ResearchGate Review", doi: "https://doi.org/10.13140/RG.2.2.23875.58404" },
    // --- 2021 ---
    { year: "2021", type: "journal", title: "Spatio-temporal variability of atmospheric rivers and associated atmospheric parameters in the Euro-Atlantic region", authors: "<strong>V. Thandlam</strong>, A. Rutgersson, E. Sahlée", venue: "Theoretical and Applied Climatology", doi: "https://doi.org/10.1007/s00704-021-03776-w" },
    { year: "2021", type: "journal", title: "Understanding the dynamics of tropical cyclones in the Bay of Bengal using lightning data", authors: "T. Banik, <strong>V. Thandlam</strong>, B. K. De, et al.", venue: "Meteorology and Atmospheric Physics, 133, 1505–1522", doi: "https://doi.org/10.1007/s00703-021-00824-y" },
    // --- 2020 ---
    { year: "2020", type: "journal", title: "A sea-level monopole in the equatorial Indian Ocean", authors: "<strong>V. Thandlam</strong>, T. V. S. Uday Bhaskar, H. Rahaman, et al.", venue: "npj Climate and Atmospheric Science, 3, 25", doi: "https://doi.org/10.1038/s41612-020-0127-z" },
    // --- 2019 ---
    { year: "2019", type: "journal", title: "Evaluation of surface shortwave and longwave downwelling radiations over the global tropical oceans", authors: "<strong>V. Thandlam</strong>, H. Rahaman", venue: "SN Applied Sciences, 1, 1171", doi: "https://doi.org/10.1007/s42452-019-1172-2" },
    { year: "2019", type: "journal", title: "Are we in the right path in using early warning systems?", authors: "<strong>V. Thandlam</strong>, A. Rutgersson, H. Rahaman", venue: "Journal of Extreme Events, 6(02)", doi: "https://doi.org/10.1142/S2345737619500039" },
    { year: "2019", type: "journal", title: "Graviton–photon mixing", authors: "D. Ejlli, <strong>V. R. Thandlam</strong>", venue: "Physical Review D, 99, 044022", doi: "https://link.aps.org/doi/10.1103/PhysRevD.99.044022" },
    // --- 2018 ---
    { year: "2018", type: "journal", title: "Improved ocean analysis for the Indian Ocean", authors: "H. Rahaman, <strong>T. Venugopal</strong>, S. G. Penny, D. W. Behringer, M. Ravichandran, et al.", venue: "Journal of Operational Oceanography, 12(1), 16–33", doi: "https://doi.org/10.1080/1755876X.2018.1547261" },
    { year: "2018", type: "journal", title: "Statistical evidence for the role of Southwestern Indian Ocean heat content in the Indian summer monsoon rainfall", authors: "<strong>T. Venugopal</strong>, M. M. Ali, M. A. Bourassa, et al.", venue: "Scientific Reports, 8, 12092", doi: "https://doi.org/10.1038/s41598-018-30552-0" },
    { year: "2018", type: "journal", title: "Enhancing vertical resolution of satellite atmospheric profile data: A machine learning approach", authors: "<strong>V. Thandlam</strong>, K. Venkatramana", venue: "International Journal of Advanced Research, 6, 542–550", doi: "https://doi.org/10.21474/IJAR01/7836" },
    { year: "2018", type: "journal", title: "An alternate and a better approach to estimate geostrophic velocities in the Bay of Bengal in the absence of salinity profiles", authors: "<strong>V. Thandlam</strong>, T. V. S. Uday Bhaskar", venue: "International Journal of Oceans and Oceanography, 12(1), 29–41", doi: "https://www.researchgate.net/publication/326697302_An_Alternate_and_a_Better_Approach_to_Estimate_Geostrophic_Velocities_in_the_Bay_of_Bengal_in_the_Absence_of_Salinity_Profiles" },
    { year: "2018", type: "journal", title: "Phytoplankton response to the contrasting physical regimes in the eastern Arabian Sea during the northeast monsoon", authors: "A. V. Chandrasekhara Rao, S. Kurian, P. J. Vidya, M. Gauns, D. M. Shenoy, A. Mulla, H. Naik, <strong>T. Venugopal Reddy</strong>, S. W. A. Naqvi", venue: "Journal of Marine Systems, 182, 56–66", doi: "https://doi.org/10.1016/j.jmarsys.2018.02.002" },
    // --- 2017 ---
    { year: "2017", type: "journal", title: "A soft-computing ensemble approach (SEA) to forecast Indian summer monsoon rainfall", authors: "N. Kurian, <strong>T. Venugopal</strong>, J. Singh, M. M. Ali", venue: "Meteorological Applications, 24(2), 308–314 (Top 100 Most-Cited 2024)", doi: "https://doi.org/10.1002/met.1650" },
    // --- 2016 ---
    { year: "2016", type: "conference", title: "Evaluation of MODIS/CERES downwelling shortwave and longwave radiation data over global tropical oceans", authors: "<strong>T. Venugopal</strong>, H. Rahaman, M. Ravichandran, S. S. V. S. Ramakrishna", venue: "Proc. SPIE 9876, Remote Sensing of the Atmosphere, Clouds, and Precipitation VI, 98761F", doi: "https://doi.org/10.1117/12.2228041" },
    // --- 2015 ---
    { year: "2015", type: "journal", title: "Relationship between ocean mean temperatures and Indian summer monsoon rainfall", authors: "M. M. Ali, P. V. Nagamani, N. Sharma, <strong>R. T. Venugopal</strong>, M. Rajeevan, G. J. Goni, M. A. Bourassa", venue: "Atmospheric Science Letters, 16(3), 408–413", doi: "https://doi.org/10.1002/asl2.576" },
    // --- 2012 ---
    { year: "2012", type: "conference", title: "An Atlas of the Tropical Cyclone Heat Potential of the North Indian Ocean", authors: "P. V. Nagamani, <strong>T. Venugopal</strong>, M. M. Ali, G. J. Goni, V. G. Krishna, T. U. Bhaskar, V. Bhanu", venue: "ISRO / INCOIS Technical Atlas", doi: "https://doi.org/10.13140/RG.2.1.1333.2249" },
    { year: "2012", type: "thesis", title: "A Neural Network Approach to Improve the Vertical Resolution of Atmospheric Relative Humidity Profiles from Geostationary Satellites", authors: "<strong>T. Venugopal</strong>, N. Sharma, M. M. Ali, S. Vijaya Bhaskar Rao", venue: "M.Tech Thesis / NRSC-ISRO Research Report", doi: "https://doi.org/10.13140/RG.2.1.4741.0966" }
  ],

  grants: [
    { year: "2026", text: "Full funding for 15th UNESCO/IOC-RTRC-ODC Training Course on Ocean Dynamics and Ocean Models, Qingdao, China (1–11 Sep 2026)." },
    { year: "2025–2026", text: "JSPS Postdoctoral Fellowship, nominated by the Royal Swedish Academy of Sciences (KVA) and STINT, Sweden." },
    { year: "2020", text: "Uppsala University Student Union Travel Scholarship." },
    { year: "2020", text: "Funding from UNESCO/IOC Regional Training and Research Centre on Ocean Dynamics and Climate (FIO), Qingdao, China." },
    { year: "2019", text: "Jänes' Annual Scholarship for Research in Earth Sciences, Faculty of Science and Technology, Uppsala University." },
    { year: "2019", text: "Full funding from U.S. Army Corps of Engineers (USACE) and Center for Western Weather and Water Extremes (CW3E)." },
    { year: "2018–2025", text: "PhD Research Funding from the Swedish Research Council (VR) and Uppsala University, Sweden." },
    { year: "2016–2018", text: "Research Grant from Novosibirsk State University and the Russian Academy of Sciences." },
    { year: "2016–2018", text: "International Research Fellowship, Ministry of Education and Science of the Russian Federation." },
    { year: "2014–2016", text: "DST-INSPIRE Scholarship for Research in Basic Sciences, Government of India." },
    { year: "2011–2012", text: "Academic Excellence Scholarship, Indian Space Research Organisation (ISRO)." }
  ],

  awards: [
    { year: "2026", text: "<strong>Capstone Award</strong>, STINT (Swedish Foundation for International Cooperation in Research and Higher Education), Sweden." },
    { year: "2025", text: "Named among the <strong>Top 100 Most-Cited Researchers</strong> in <em>Discover Cities</em> (Springer Nature)." },
    { year: "2024", text: "Named among the <strong>Top 100 Most-Cited Researchers</strong> in <em>Meteorological Applications</em> (Royal Meteorological Society)." },
    { year: "2023", text: "Nominated for <strong>Schmidt Science Fellows</strong> by Uppsala University." },
    { year: "2019", text: "Group Leader and Best Trainee Award, 9th UNESCO/IOC-ODC Training Course on Climate Dynamics &amp; Air–Sea Interactions, FIO, Qingdao." },
    { year: "2015", text: "Best Presentation Award, International Training Course on <em>Indian Ocean Dynamics</em>, ESSO-INCOIS, Hyderabad." },
    { year: "2015", text: "2nd Prize for Best Presentation, DST-SERB School on <em>Fundamentals of Oceanic Processes and Modelling</em>, IIT-Delhi." },
    { year: "2012", text: "University Topper (1st Rank), M.Tech in Space Technology and Applications, Sri Venkateswara University, Tirupati." }
  ],

  repos: [
    { name: "AI4ARS", desc: "AI & machine learning approaches for atmospheric river detection, tracking, and extremes." },
    { name: "ML4Monsoons", desc: "Machine learning and ensemble frameworks for Indian summer monsoon rainfall prediction." },
    { name: "GTMBA-ML", desc: "Machine learning gap-filling of tropical buoy downwelling radiative fluxes using CERES." },
    { name: "GTMBA-Evaluation", desc: "Validation and uncertainty diagnostics for Global Tropical Moored Buoy Array radiation data." },
    { name: "CCAR", desc: "Climate change and Euro-Atlantic atmospheric river diagnostics and analysis." },
    { name: "GCAR", desc: "Global climatology and hourly atmospheric river tracking scripts." },
    { name: "GOAR", desc: "Ocean–atmosphere interaction diagnostics linked to atmospheric rivers." },
    { name: "CMMIP", desc: "Coupled model intercomparison and regional climate variability diagnostics." },
    { name: "M2MIP", desc: "Multi-model monsoon intercomparison and seasonal skill evaluation." },
    { name: "practical-statistics-workshop", desc: "Teaching materials and statistical/data analysis notebooks for Earth science courses." }
  ],

  networks: [
    "European Geosciences Union (EGU)",
    "Bolin Centre for Climate Research",
    "Centre of Natural Hazards and Disaster Science (CNDS)",
    "eSSENCE (e-Science Collaboration)",
    "AI Sweden",
    "Climate AI Nordics",
    "Nordic-RSE Association",
    "EC-Earth4 Consortium",
    "Swedish Meteorological Society",
    "IUGG",
    "PAGES (Past Global Changes)",
    "Future Earth",
    "YESS Community",
    "APECS",
    "ML4OM (Univ. of Reading)",
    "ML4Cryo",
    "NAWDIC (KIT)",
    "COMPUTE (Lund University)",
    "Space Generation Advisory Council (SGAC)",
    "CEMUS / CEFO"
  ],

  collaborators: [
    "Uppsala University (Sweden)",
    "Lund University & Umeå University (Sweden)",
    "Aarhus University (Denmark)",
    "EU-GreenFeedback Consortium (Europe)",
    "University of Reading (UK)",
    "Karlsruhe Institute of Technology — KIT (Germany)",
    "ESSO-INCOIS, Hyderabad (India)",
    "CSIR-National Institute of Oceanography (India)",
    "NRSC / ISRO (India)",
    "Sri Venkateswara University, Tirupati (India)",
    "Andhra University, Visakhapatnam (India)",
    "CHRIST (Deemed to be University), Pune (India)",
    "Florida State University / COAPS (USA)",
    "CW3E, Scripps Institution of Oceanography (USA)",
    "First Institute of Oceanography — FIO (China)",
    "Novosibirsk State University & RAS (Russia)",
    "King Fahd University of Petroleum & Minerals — KFUPM (Saudi Arabia)"
  ]
};
