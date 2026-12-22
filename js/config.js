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
  siteTitle: "Mon premier site",

  // Description du site : elle apparaît dans l'onglet du navigateur.
  siteDescription: "La description de mon premier site",

  // Votre nom : il est affiché dans le pied de page.
  author: "Votre nom",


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
    name: "Mon nom",                 // Votre nom, affiché en gras
    position: "My position",         // Votre fonction, texte normal
    institution: "Mon institution",  // Votre institution, sous la fonction
    email: "contact@exemple.com",    // E-mail de contact (ligne cliquable)
    // Photo de profil (à droite) : remplacez le fichier
    // assets/images/profile.svg par votre photo (JPG, PNG...)
    // et mettez son chemin ici.
    photo: "assets/images/profile.svg",
  },


  /* ---------- Citation ----------
     Texte de la citation, affiché en italique justifié entre deux
     guillemets. (Les guillemets sont ajoutés automatiquement.) */

  about: {
    content: "Votre citation ici : une phrase courte qui vous ressemble.",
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
    text: "Première version de mon site", // Phrase affichée dans le pied de page
  },
};
