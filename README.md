# EPASIO – Site web

Site vitrine d'EPASIO (logistique, mines et BTP – Ouagadougou), en HTML, CSS et JavaScript sans framework.

## Lancer le site

Ouvrir `index.html` dans un navigateur. Aucune installation n'est nécessaire.

## Structure

| Fichier | Rôle |
|---|---|
| `index.html` | Page de base |
| `assets/js/data.js` | **Tous les contenus** : textes, services, réalisations, partenaires, coordonnées |
| `assets/js/app.js` | Pages (Accueil, Qui sommes-nous, Nos services, Réalisations, Contacts), navigation, formulaire |
| `assets/js/animations.js` | Animations (apparition au défilement, compteurs, slider, particules…) |
| `assets/css/style.css` | Design, thème clair / sombre, responsive |
| `assets/img/` | Logo, photos, logos partenaires |

## À faire avant la mise en ligne

- **Réalisations** : les projets de `data.js` sont des exemples fictifs. Les remplacer par de vrais chantiers, puis passer `realisationsDemo` à `false`.
- **Formulaire de contact** : il ouvre la messagerie du visiteur. Pour un envoi direct, brancher un service (Formspree, script PHP…).
- **LinkedIn** : remplacer le lien par l'adresse de la page entreprise.

## Crédits

Photo de l'accueil (dumper) : Roy Luck, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Caterpillar_haul_truck,_Luminant_Energy_Kosse_lignite_mine_(5556779421).jpg), licence [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
