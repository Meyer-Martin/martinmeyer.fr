<a href="https://martinmeyer.fr"><img src="images/partage.png" width="100%" alt="Un chat roux dort sur une armoire de serveurs, à côté du titre : je conçois et j'exploite des infrastructures, du bare metal au cloud."></a>

# martinmeyer.fr

Mon portfolio : mes projets d'infrastructure, mon parcours et des pannes expliquées pas à pas. **[Ouvrir le site](https://martinmeyer.fr)**

## 👀 À voir en premier

- **L'armoire de l'accueil** : chaque étage s'ouvre, du réseau au Grand Jury.
- **[Le Grand Jury](https://martinmeyer.fr/projets/le-grand-jury/)** : une application temps réel, de la spécification à la soirée en direct.
- **[La segmentation réseau](https://martinmeyer.fr/projets/segmentation-dmz/)** : comment isoler un service public et prouver que l'isolation tient.
- **Le terminal caché** : à toi de le trouver.

## 📦 Ce que contient ce dépôt

Seulement le site construit, tel que GitHub Pages le publie. Les fichiers sont générés, donc peu lisibles. Les sources sont dans un dépôt privé, où chaque changement passe par une pull request et des contrôles automatiques.

```mermaid
flowchart LR
  A[Contenu en YAML] --> B[Construction avec Astro]
  B --> C[Contrôle des liens,<br>de la CSP et des secrets]
  C --> D[Ce dépôt]
  D --> E[GitHub Pages]
```

## 🔒 Un site qui en fait le moins possible

- Des pages statiques : ni base de données, ni compte, ni formulaire à envoyer.
- Aucune ressource chargée depuis un autre site, polices comprises.
- Une CSP stricte, qui part de `default-src 'none'` et n'autorise que les fichiers du site.
- Une adresse pour signaler une faille, dans [security.txt](https://martinmeyer.fr/.well-known/security.txt).

## 👋 Contact

[contact@martinmeyer.fr](mailto:contact@martinmeyer.fr) ou [mon profil GitHub](https://github.com/Meyer-Martin)
