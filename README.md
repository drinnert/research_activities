# Mon premier site web

Site personnel simple et facile à configurer.
Style sobre : noir et blanc, police Helvetica.

## Voir le site

Ouvrez simplement le fichier **`index.html`** dans votre navigateur
(double-clic). Aucune installation n'est requise.

## Personnaliser le site

Deux fichiers à connaître :

- **`js/config.js`** : l'apparence et les textes (titre, couleurs,
  bandeau de présentation, citation, onglets).
- **`js/data.js`** : les DONNÉES, notamment la liste des publications.

Pour chacun : ouvrez le fichier, modifiez les valeurs, enregistrez,
puis rechargez la page. Chaque variable est expliquée par un
commentaire en français.

## Les sections de la page

Dans l'ordre d'affichage :

1. **Bandeau de présentation** (fond blanc, séparé du reste par une
   ligne noire à la largeur du contenu) : nom en gras, fonction,
   institution, e-mail de contact et photo de profil circulaire
   (section `intro` de `js/config.js`). Remplacez
   `assets/images/profile.svg` par votre photo.
2. **Citation** : texte en italique justifié, entre deux guillemets
   noirs, chacun sur sa propre ligne (section `about`).
3. **Box à onglets** : section `tabs` de `js/config.js`, construite
   depuis les collections de `js/data.js`. Le texte des onglets et
   des résumés « Abstract » est justifié. Les entrées sont classées
   par année, chaque année étant soulignée d'une ligne noire :
   - **International Publications** (`publications`) : titre en gras,
     auteurs, revue en italique, liens « Journal Publication »
     (`journal_link`) et « Pre-print » (masqué si `pre_print` est
     vide), bouton « Abstract » affichant le résumé sur fond grisé.
   - **Conference Communications** (`conferences`) : note en italique
     en haut de la liste (champ `note` de l'onglet), titre en gras,
     auteurs (un auteur surlignable, souligné, via `highlightedAuthor`),
     conférence en italique, type affiché en gras (`type`, ex.
     « Poster », « Oral », « Invited Oral »).

## Structure des dossiers

```
├── index.html          # Contenu et structure de la page
├── css/
│   └── style.css       # Mise en page et design
├── js/
│   ├── config.js       # ⭐ Configuration : textes, couleurs, onglets
│   ├── data.js         # ⭐ Données : publications, communications...
│   └── main.js         # Application automatique config + données
└── assets/
    ├── images/         # Vos images (logo, photo de profil...)
    └── videos/         # Vos vidéos...
```

## Comment ça fonctionne ?

`index.html` contient des emplacements marqués avec des attributs
`data-config="..."` (texte), `data-config-src="..."` (images) ou
`data-config-mailto="..."` (e-mails). Au chargement, `js/main.js`
remplit ces emplacements avec `js/config.js`, construit la box à
onglets et la liste des publications depuis `js/data.js`.
Modifier une variable met donc à jour toute la page.
