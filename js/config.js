/* ==========================================================================
   CONFIGURATION DU SITE — LE FICHIER À PERSONNALISER EN PRIORITÉ
   ==========================================================================
   Comment utiliser ce fichier :
   1. Modifiez les valeurs ci-dessous (textes entre guillemets, couleurs).
   2. Enregistrez le fichier.
   3. Ouvrez index.html dans votre navigateur : le site se met à jour.

   Pour les TEXTES et les COULEURS, ne touchez pas aux autres fichiers.
   Pour les DONNÉES (publications...), voir js/data.js.
   ========================================================================== */

const SITE_CONFIG = {

  /* ---------- Informations générales ---------- */

  // Titre du site : il apparaît dans l'onglet du navigateur.
  siteTitle: "Damien Rinnert - Research Activities",

  // Description du site : elle apparaît dans l'onglet du navigateur.
  siteDescription: "Research Activities of Dr. Damien Rinnert",

  // Votre nom : il est affiché dans le pied de page.
  author: "Damien Rinnert",


  /* ---------- Couleurs ----------
     Style sobre : noir et blanc.
     Codes hexadécimaux : "#000000" = noir, "#ffffff" = blanc. */

  colors: {
    primary: "#000000",      // Noir : accents et onglet actif
    primaryDark: "#333333",  // Noir légèrement adouci
    text: "#000000",         // Couleur du texte principal
    background: "#ffffff",   // Couleur de fond de la page
  },


  /* ---------- Bandeau de présentation ---------- */

  intro: {
    name: "Damien RINNERT",                 // Votre nom, affiché en gras
    position: "Ph. D. in Physics",         // Votre fonction, texte normal
    institution: "École Centrale Lyon",  // Votre institution, sous la fonction
    email: "damien.rinnert@gmail.com",    // E-mail de contact (ligne cliquable)
    // Texte du bouton de téléchargement du CV
    cvButtonText: "Télécharger mon CV",
    // Photo de profil (à droite) : remplacez le fichier
    // assets/images/profile.svg par votre photo (JPG, PNG...)
    // et mettez son chemin ici.
    photo: "assets/images/profile.svg",
  },


  /* ---------- Citation ----------
     Texte de la citation, affiché en italique justifié entre deux
     guillemets. (Les guillemets sont ajoutés automatiquement.) */

  about: {
    content: "My research focuses on the control of upconversion in lanthanide-doped materials with photonic structures. I explore this thematic combining numerical modelling, nanofabrications and optical characterizations.",
  },


  /* ---------- Box à onglets ----------
     Trois formes d'entrée possible :

       { label: "Titre", content: "Texte du panneau" }
         -> onglet avec un contenu texte simple.

       { label: "Titre", type: "publications" }
         -> liste des publications (SITE_DATA.publications de js/data.js).

       { label: "Titre", type: "conferences", note: "Texte" }
         -> liste des communications en conférence
            (SITE_DATA.conferences de js/data.js).
         "note" est OPTIONNEL : une mention en italique affichée
         au-dessus de la liste.

     Ajoutez, supprimez ou réordonnez des entrées pour modifier les
     onglets. Le premier onglet de la liste est actif au chargement. */

  tabs: [
    { label: "International Publications", type: "publications" },
    {
      label: "Conference Communications",
      type: "conferences",
      // Mention en italique au-dessus de la liste (optionnel)
      note: "The person who presented the research is underlined.",
    },
  ],


  footer: {
    text: "Research Activities", // Phrase affichée dans le pied de page
    // Mention affichée en petite police et en italique,
    // juste au-dessus de la ligne d'auteur
    credit: "This website was created using Vibe by Mistral AI",
  },
};
