/* ==========================================================================
   DONNÉES DU SITE — BASE DE DONNÉES
   ==========================================================================
   Ce fichier contient les DONNÉES du site (contrairement à config.js
   qui contient l'apparence et les textes de mise en page).
   Il contient deux collections :

   - publications : onglet "International Publications"
   - conferences  : onglet "Conference Communications"

   Les entrées de chaque collection sont automatiquement classées
   par année (plus récentes en premier).
   ========================================================================== */

const SITE_DATA = {

  /* ---------- Publications ----------
     Pour chaque publication, renseignez :
       year         : année de publication (nombre, ex. 2024)
       title        : titre de la publication (affiché en gras)
       authors      : auteurs (noms séparés par des virgules)
       journal      : revue (affichée en italique)
       journal_link : lien vers la publication sur le site de la revue
                      (texte du lien : "Journal Publication")
       pre_print    : lien vers la prépublication. Laissez ""
                      pour masquer le lien "Pre-print".
       abstract     : texte complémentaire, affiché sur fond grisé en
                      cliquant sur le bouton "Abstract" */

  publications: [
    {
      year: 2026,
      title: "Multiwavelength UV Upconversion in Lanthanides Assisted by Photonic Crystals",
      authors: "Damien Rinnert, Emmanuel Drouard, Antonio Pereira, Céline Chevalier, Aziz Benamrouche, Benjamin Fornacciari, Hai Son Nguyen, Gilles Ledoux and Christian Seassal",
      journal: "ACS Photonics",
      journal_link: "https://dx.doi.org/10.1021/acsphotonics.6c00212",
      pre_print: "https://hal.science/hal-05674388",
      abstract: "Upconversion luminescence consists of the absorption of low-energy photons followed by the emission of a higher-energy photon. It has mainly been studied in lanthanides to upconvert monochromatic near-infrared excitation. However, upconverting broad excitations in near-infrared and visible to ultraviolet is crucial for applications such as solar-to-fuel conversion or environmental remediation. Moreover, upconversion luminescence is limited by the low absorption cross-sections of lanthanides. In this work, we engineered the Bloch modes of a photonic crystal to assist a multiwavelength upconversion mechanism and demonstrated a 28-fold enhancement of ultraviolet upconversion luminescence in ytterbium and thulium doped thin films. The selected materials are free from absorption losses, and the proposed structure exhibits resonances that control an excited-state transition of thulium and the ultraviolet light extraction. Each of these two contributions was quantified, and the measured photonic band structures were well reproduced by electromagnetic simulations.",
    },
    {
      year: 2026,
      title: "Design meets simplicity: employing anhydrous precursors in microwave synthesis of NaGdF4:Yb3+,Tm3+ upconverting nanoparticles and their deposition inside mesoporous titania or silica thin films through spin-coating",
      authors: "Moemen Sayour, Zainab Amjad, Damien Rinnert, Janyce Beaurain, Gilles Ledoux, Mimoun Aouine, Thibaut Cornier, Christian Seassal, Celine Chevalier, and Shashank Mishra",
      journal: "New Journal of Chemistry",
      journal_link: "https://dx.doi.org/10.1039/d6nj01706a",
      pre_print: "https://hal.science/hal-05793494v1",
      abstract: "We describe here microwave-assisted synthesis of doped NaGdF4:Yb3+,Tm3+ upconverting nanoparticles (UCNPs) using home-made anhydrous single source precursors [NaLn(TFA)4(diglyme)] (where Ln = Gd, Tm, and Yb; TFA = trifluoroacetate; and diglyme = MeO(CH2CH2O)2Me). While anhydrous conditions enhance the upconversion intensity significantly by minimizing the –OH functionality on the surface of the NPs, MW conditions enable finer control on the synthetic reproducibility as well as an upscaled synthesis. Following optimization and characterization, the obtained UCNPs were studied for their upconversion properties, and showed enhanced UC efficiency compared with that of NPs obtained by the hot-injection method using the same anhydrous precursors (B. Purohit et al., Mater. Today Chem., 2020, 17, 100326), thus underlining the importance of the microwave technique in obtaining high quality UCNPs. To investigate their compatibility with functional coatings, the obtained NaGdF4:Yb3+,Tm3+ NPs were incorporated into silica and titania sols and deposited onto glass and silicon dioxide on Si wafer (SiO2/Si) substrates via spin coating. The resulting upconverting thin films were characterized structurally and morphologically, demonstrating that precursor-derived advantages in nanoparticle quality translate into the thin film's optical performance. This comparative study highlights how the choice of synthesis method governs both nanoparticle attributes and thin-film quality, providing valuable guidelines for the controlled synthesis and integration of NaGdF4:Ln3+-based nanostructures for photonic and optoelectronic applications.",
    },
    {
      year: 2026,
      title: "Exploring perturbations of square lattice photonic crystals for enhanced tailored dual band absorption",
      authors: "Oumayma Habli, Damien Rinnert, Armand Caillon, Pierrig Le Cun, Christian Seassal, Olivier Deparis and Emmanuel Drouard",
      journal: "Optics Express",
      journal_link: "https://doi.org/10.1364/OE.608465",
      pre_print: "https://hal.science/hal-05829055v1",
      abstract: "Photonic crystal have widely demonstrated their ability to enhance absorption in thin-film materials, typically over a single spectral range. However, efficient photon upconversion requires strong absorption in multiple spectral bands. Here, we investigate tailored perturbations of square-lattice photonic crystals for dual-band absorption enhancement in a rare-earth-doped upconverter thin film. Starting from a square lattice optimized for blue spectral range absorption enhancement, controlled perturbations are introduced through additional patterns within enlarged super-cells, enabling resonant absorption in the near-infrared spectral range as well. Electromagnetic simulations reveal enhancement factors exceeding 50 in the 446–456 nm band, while absorption is simultaneously increased by more than 50% over the broad 830–1050 nm band.",
    },
    // Ajoutez vos publications ici...
  ],


  /* ---------- Communications en conférence ----------
     Pour chaque communication, renseignez :
       year              : année (nombre)
       title             : titre de la communication (affiché en gras)
       authors           : auteurs (noms séparés par des virgules)
       highlightedAuthor : OPTIONNEL. Nom exact d'un auteur à surligner
                           (souligné). Ommettez la ligne pour n'en
                           surligner aucun.
       conference        : intitulé de la conférence (affiché en italique)
       type              : type de la communication, affiché en gras
                           pour chaque entrée (ex. "Poster", "Oral",
                           "Invited Oral") */

  conferences: [
    {
      year: 2024,
      title: "Upconversion metasurface for photocatalysis applications",
      authors: "Damien Rinnert, Emmanuel Drouard, Antonio Pereira, Hai Son Nguyen, Pierre Cremillieu, Benjamin Fornacciari, Aziz Benamrouche, Céline Chevalier, Jean-Louis Leclercq, Gilles Ledoux and Christian Seassal",
      highlightedAuthor: "Damien Rinnert",
      conference: "SFO - Thermics & Nanophotonics thematic school",
      type: "Poster",
    },
    {
      year: 2025,
      title: "Excited-state absorption assisted by photonic crystals for upconversion and photon-avalanching in lanthanides-doped thin films",
      authors: "Damien Rinnert, Emmanuel Drouard, Antonio Pereira, Céline Chevalier, Hai Son Nguyen, Gilles Ledoux, and Christian Seassal",
      highlightedAuthor: "Damien Rinnert",
      conference: "GDR HOWDI - Light-Matter Interactions and Collective Effects",
      type: "Poster",
    },
    {
      year: 2025,
      title: "UV upconversion in Yb3+, Tm3+ assisted by photonic crystals for photocatalysis applications",
      authors: "Damien Rinnert, Emmanuel Drouard, Antonio Pereira, Céline Chevalier, Aziz Benamrouche, Benjamin Fornacciari, Hai Son Nguyen, Gilles Ledoux and Christian Seassal",
      highlightedAuthor: "Damien Rinnert",
      conference: "SFP - Rencontres des Jeunes Physicien·nes",
      type: "Oral",
    },
    {
      year: 2025,
      title: "Etching-free rare-earth-doped Al2O3 and Y2O3 micro-devices made by Pulsed Laser Deposition and Lift-off",
      authors: "Antoine Bernard, Antonio Pereira, Régis Orobtchouk, Hai Son Nguyen, Damien Rinnert, Christian Seassal, Yannick Guyot and Alban Gassenq",
      highlightedAuthor: "Antoine Bernard",
      conference: "CLEO/Europe and EQ-EC",
      type: "Oral",
    },
    {
      year: 2025,
      title: "UV upconversion in lanthanides-doped thin films assisted by photonic crystals",
      authors: "Damien Rinnert, Emmanuel Drouard, Antonio Pereira, Céline Chevalier, Aziz Benamrouche, Benjamin Fornacciari, Hai Son Nguyen, Gilles Ledoux and Christian Seassal",
      highlightedAuthor: "Damien Rinnert",
      conference: "META",
      type: "Invited Oral",
    },
    {
      year: 2025,
      title: "UV Upconversion in Lanthanides assisted by Photonic Crystals for Solar Applications",
      authors: "Damien Rinnert, Emmanuel Drouard, Antonio Pereira, Céline Chevalier, Aziz Benamrouche, Benjamin Fornacciari, Hai Son Nguyen, Gilles Ledoux and Christian Seassal",
      highlightedAuthor: "Damien Rinnert",
      conference: "International Forum on Energy & Informatics",
      type: "Oral",
    },
    {
      year: 2026,
      title: "Heterogeneous photonics and nanophotonics, energy conversion and environmental sensing",
      authors: "Yannis Billiet, Damien Rinnert, Huiru Ren, Emmanuel Drouard, Hai Son Nguyen, Xavier Letartre, Céline Chevalier, Jean-Louis Leclercq, Christian Grillet, Eric Tournié, Rémi Armand, Badhise Ben Bakir, Eric Puzenat, Shashank Mishra, Antonio Pereira, Laurent Cerutti, Gilles Ledoux and Christian Seassal",
      highlightedAuthor: "Christian Seassal",
      conference: "The ASEAN Plus Photonics Symposium",
      type: "Invited Oral",
    },
    {
      year: 2026,
      title: "Multi-wavelength UV upconversion in lanthanides enhanced by photonic engineering",
      authors: "Damien Rinnert, Emmanuel Drouard, Antonio Pereira, Céline Chevalier, Aziz Benamrouche, Benjamin Fornacciari, Hai Son Nguyen, Gilles Ledoux and Christian Seassal",
      highlightedAuthor: "Damien Rinnert",
      conference: "UPCON",
      type: "Oral",
    },
    {
      year: 2026,
      title: "Photonic Crystal-based Nanophotonics in Light-Emitting Materials for Energy Conversion and Low Energy Photonics",
      authors: "Tam Trong Nguyen, Damien Rinnert, Vui Nguyen Thi Anh, Emmanuel Drouard, Céline Chevalier, Quang-Huy Do, Johann Bouclé, Bernard Ratier, Rémi Antony, Gaëlle Allard, Shashank Mishra, Antonio Pereira, Gilles Le-doux, Emmanuelle Deleporte, Hai Son Nguyen and Christian Seassal",
      highlightedAuthor: "Christian Seassal",
      conference: "EMP26",
      type: "Invited Oral",
    },
    {
      year: 2026,
      title: "Cristaux photoniques pour améliorer l'upconversion dans les terres rares",
      authors: "Damien Rinnert, Emmanuel Drouard, Antonio Pereira, Céline Chevalier, Aziz Benamrouche, Benjamin Fornacciari, Hai Son Nguyen, Gilles Ledoux and Christian Seassal",
      highlightedAuthor: "Damien Rinnert",
      conference: "SFO - Optique BFC",
      type: "Oral",
    },
    {
      year: 2026,
      title: "UV upconversion assisted by photonic crystals",
      authors: "Damien Rinnert, Emmanuel Drouard, Antonio Pereira, Céline Chevalier, Aziz Benamrouche, Benjamin Fornacciari, Hai Son Nguyen, Christian Seassal and Gilles Ledoux",
      highlightedAuthor: "Gilles Ledoux",
      conference: "IS-OM10",
      type: "Poster",
    },
    // Ajoutez vos communications ici...
  ],
};
