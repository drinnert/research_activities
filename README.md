# Mon premier site web

Site personnel simple et facile à configurer.
Style sobre : noir et blanc, police Helvetica.

## Voir le site

Ouvrez simplement le fichier **`index.html`** dans votre navigateur
(double-clic). Aucune installation n'est requise.

## Personnaliser le site

Tout se passe dans **`js/config.js`** :

1. Ouvrez `js/config.js` avec un éditeur de texte.
2. Modifiez les valeurs (textes, couleurs...).
3. Enregistrez, puis rechargez la page dans votre navigateur.

Chaque variable est expliquée par un commentaire en français.

## Les sections de la page

Dans l'ordre d'affichage :

1. **Bandeau de présentation** (fond blanc, séparé du reste par une
   ligne noire à la largeur du contenu) : nom en gras, fonction et
   photo de profil circulaire (section `intro` de la config).
   Remplacez `assets/images/profile.svg` par votre photo.
2. **Citation** : texte en italique justifié, entre deux guillemets
   noirs arrondis (cercles), chacun sur sa propre ligne :
   ouvrant en haut à gauche, fermant en bas à droite
   (section `about`, variable `content`).
3. **Box à onglets** : section `tabs` de la config. Chaque entrée ajoute
   un onglet avec son titre (`label`) et son contenu (`content`).

## Structure des dossiers

```
├── index.html          # Contenu et structure de la page
├── css/
│   └── style.css       # Mise en page et design
├── js/
│   ├── config.js       # ⭐ Configuration : textes, couleurs, onglets
│   └── main.js         # Application automatique de la configuration
└── assets/
    ├── images/         # Vos images (logo, photo de profil...)
    └── videos/         # Vos vidéos...
```

## Comment ça fonctionne ?

`index.html` contient des emplacements marqués avec des attributs
`data-config="..."` (texte) ou `data-config-src="..."` (images). Au
chargement, `js/main.js` remplit ces emplacements avec les valeurs de
`js/config.js` et construit la box à onglets. Modifier une variable met
donc à jour toute la page.
