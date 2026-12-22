# Mon premier site web

Site personnel simple et facile à configurer.

## Voir le site

Ouvrez simplement le fichier **`index.html`** dans votre navigateur
(double-clic). Aucune installation n'est requise.

## Personnaliser le site

Tout se passe dans **`js/config.js`** :

1. Ouvrez `js/config.js` avec un éditeur de texte.
2. Modifiez les valeurs (textes, couleurs...).
3. Enregistrez, puis rechargez la page dans votre navigateur.

Chaque variable est expliquée par un commentaire en français.

## Structure des dossiers

```
├── index.html          # Contenu et structure de la page
├── css/
│   └── style.css       # Mise en page et design
├── js/
│   ├── config.js       # ⭐ Configuration : textes et couleurs
│   └── main.js         # Application automatique de la configuration
└── assets/
    ├── images/         # Vos images (logo, photos...)
    └── videos/         # Vos vidéos...
```

## Comment ça fonctionne ?

`index.html` contient des emplacements marqués avec des attributs
`data-config="..."`. Au chargement, `js/main.js` remplit ces emplacements
avec les valeurs de `js/config.js`. Modifier une variable met donc à jour
toute la page.
