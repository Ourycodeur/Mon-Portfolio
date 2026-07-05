
````markdown
# Mission Codex — Créer le portfolio Data Scientist ML de Mamadou Oury Baldé

Tu travailles dans un projet local WSL Ubuntu déjà créé par l’utilisateur.

Objectif : créer un portfolio professionnel **one-page / multi-sections** pour :

**Mamadou Oury Baldé**  
**Data Scientist Machine Learning**  
Objectif professionnel : évoluer vers un poste de **Data Scientist / Machine Learning Engineer / Tech Lead**  
Email public : **kobeoury96@gmail.com**  
GitHub : https://github.com/Ourycodeur  
Hugging Face : https://huggingface.co/MOB2408  

Ne pas afficher LinkedIn, car il n’est pas fourni.

Le portfolio doit être prêt à :
1. être développé localement dans WSL ;
2. être poussé sur GitHub ;
3. être déployé sur Vercel.

---

## 1. Stack à utiliser

Utiliser une stack simple, moderne et statique :

- Vite
- HTML
- Tailwind CSS
- JavaScript vanilla
- GSAP pour les animations fluides
- Pas de React
- Pas de Next.js
- Pas de backend

Le portfolio doit être responsive, moderne, sobre, élégant, fluide et professionnel.

Style visuel :
- design sombre ou semi-sombre élégant ;
- accents bleu / violet / cyan ;
- cartes modernes ;
- animations douces ;
- micro-interactions ;
- typographie propre ;
- rendu professionnel pour une soutenance OpenClassrooms.

---

## 2. Setup technique attendu

Si le projet n’est pas encore initialisé, initialiser Vite en vanilla JS.

Commandes possibles à utiliser ou adapter :

```bash
npm create vite@latest . -- --template vanilla
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
npm install gsap
````

Configurer Tailwind correctement.

Créer ou mettre à jour :

```text
package.json
index.html
src/main.js
src/style.css
tailwind.config.js
postcss.config.js
public/
assets/
```

Le projet doit fonctionner avec :

```bash
npm run dev
npm run build
npm run preview
```

À la fin, exécuter :

```bash
npm run build
```

et corriger toute erreur.

---

## 3. Assets locaux à utiliser

L’utilisateur a placé normalement ces fichiers dans le projet :

```text
assets/profile.webp
public/cv/Mamadou_Oury_Balde_Stage_IA.pdf
```

Utiliser :

* `assets/profile.webp` pour la photo de profil ;
* `/cv/Mamadou_Oury_Balde_Stage_IA.pdf` pour le bouton “Télécharger mon CV”.

Si les fichiers ne sont pas trouvés :

* ne pas bloquer le projet ;
* créer un placeholder propre ;
* ajouter une note dans `README.md` indiquant où placer les fichiers.

---

## 4. Informations CV à intégrer

Utiliser les informations suivantes dans le portfolio, mais en les reformulant proprement.

Profil :
Mamadou Oury Baldé est étudiant en Licence 3 Maths Informatique à l’Université Gamal Abdel Nasser de Conakry, passionné par la Data Science, le Machine Learning et l’Intelligence Artificielle.

Expérience :

* Stage IA chez Orange Guinée, Conakry
* Période : août 2025 - septembre 2025
* Acquis :

  * compréhension des infrastructures réseau et systèmes informatiques ;
  * diagnostic et résolution de pannes matérielles/logicielles ;
  * gestion de parc informatique ;
  * support IT et relation utilisateur ;
  * travail en équipe avec les services techniques ;
  * communication claire avec les utilisateurs et collaborateurs ;
  * adaptabilité et initiative.

Formations :

* Licence 3 Maths Informatique — Université Gamal Abdel Nasser de Conakry
* Parcours Data Scientist Machine Learning — OpenClassrooms
* Probabilités et Statistiques pour la Data Science et le Business — Udemy
* Data Science et Machine Learning — Udemy
* Data Analyse — Shafe Haven Solving
* Conception de bases de données et SQL — Udemy
* Développeur Python — Udemy

Compétences à valoriser :

* Python
* Pandas
* NumPy
* Scikit-learn
* Machine Learning
* Data Analysis
* Data Visualization
* FastAPI
* Streamlit
* Hugging Face Spaces
* RAG
* LangChain
* FAISS
* Docker
* Git / GitHub
* SQL
* Conception de bases de données
* Django backend
* Linux
* MLOps débutant/intermédiaire

Langues :

* Français : courant
* Anglais : intermédiaire
* Poular : langue maternelle
* Soussou : intermédiaire

Ne pas afficher :

* âge ;
* adresse exacte ;
* numéro de téléphone ;
* informations trop personnelles.

Afficher simplement :

* Conakry, Guinée
* Email
* GitHub
* Hugging Face

---

## 5. Projets publics à parcourir

Tu dois parcourir les projets publics suivants, récupérer les informations utiles et les intégrer dans le portfolio.

Ne pas modifier ces projets.
Ne pas faire de restructuration dans ces dépôts.
Ne pas pousser dans ces dépôts.

Tu peux les inspecter via GitHub/Hugging Face, `git clone` temporaire, `curl`, ou lecture des README publics.

Projets GitHub :

```text
https://github.com/Ourycodeur/Credit_Home
https://github.com/Ourycodeur/ML_Deploiement
https://github.com/Ourycodeur/RAG
https://github.com/Ourycodeur/Smart-Agri
```

Projets Hugging Face :

```text
https://huggingface.co/spaces/MOB2408/Deploy
https://huggingface.co/spaces/MOB2408/Credit_model
```

Pour chaque projet, extraire si possible :

* titre ;
* contexte métier ;
* objectif ;
* stack technique ;
* fonctionnalités ;
* méthodologie ;
* modèle ou approche utilisée ;
* résultats ou métriques si disponibles ;
* limites ;
* lien GitHub ;
* lien démo Hugging Face ;
* compétences démontrées.

Si une information est absente, ne pas inventer de métriques précises.
Utiliser une formulation prudente.

Exemple :

> “Le projet met en œuvre un pipeline de scoring crédit avec une logique de déploiement et d’aide à la décision.”

Ne pas écrire :

> “Le modèle atteint 97 % de précision”
> si ce n’est pas explicitement vérifié dans le repo.

---

## 6. Projet principal à mettre en avant

Projet principal du portfolio et du rapport :

```text
Credit_Home + Credit_model Hugging Face
```

Liens :

```text
https://github.com/Ourycodeur/Credit_Home
https://huggingface.co/spaces/MOB2408/Credit_model
```

Ce projet doit être présenté comme le projet principal de conduite de projet Data/ML.

Angle métier :
Scoring de crédit bancaire / aide à la décision pour estimer le risque lié à une demande de crédit.

À valoriser :

* problématique métier claire ;
* classification supervisée ;
* préparation des données ;
* entraînement de modèle ;
* évaluation ;
* déploiement ;
* interface de démonstration ;
* lien vers Hugging Face ;
* enjeux d’interprétabilité, fiabilité, biais et risque métier.

---

## 7. Sections du portfolio

Créer une page unique avec les sections suivantes.

### 7.1 Header / Navbar

Navbar fixe ou semi-fixe avec ancres :

* Accueil
* À propos
* Compétences
* Parcours
* Projets
* Rapport
* Soft skills
* Contact

Ajouter un bouton “Télécharger CV”.

Navbar responsive avec menu mobile propre.

---

### 7.2 Hero

Contenu :

Titre :
**Mamadou Oury Baldé**

Sous-titre :
**Data Scientist Machine Learning**

Phrase d’accroche :

> Je conçois des solutions Data & Machine Learning orientées métier, de l’analyse des besoins jusqu’au déploiement de modèles exploitables.

Objectif :

> Évoluer vers un poste de Data Scientist / Machine Learning Engineer / Tech Lead.

Boutons :

* Voir mes projets
* Télécharger mon CV
* GitHub
* Hugging Face

Afficher la photo de profil dans un cadre moderne.

Ajouter une animation GSAP sobre au chargement :

* apparition du titre ;
* apparition des boutons ;
* apparition de la photo.

---

### 7.3 À propos

Présenter Mamadou de façon professionnelle :

Texte recommandé à adapter :

> Étudiant en Licence 3 Maths Informatique à l’Université Gamal Abdel Nasser de Conakry et apprenant OpenClassrooms en Data Scientist Machine Learning, je développe des projets orientés Machine Learning, déploiement, RAG et aide à la décision. Mon objectif est de construire des solutions data utiles, compréhensibles et exploitables par les métiers.

Ajouter 3 cartes :

* Formation scientifique
* Projets ML déployés
* Vision orientée métier

---

### 7.4 Compétences

Créer des catégories :

1. Data Science & ML

   * Python
   * Pandas
   * NumPy
   * Scikit-learn
   * Modélisation supervisée
   * Évaluation de modèles

2. Déploiement & MLOps

   * FastAPI
   * Streamlit
   * Hugging Face Spaces
   * Docker
   * GitHub
   * Tests / CI si détectés dans les repos

3. IA générative & RAG

   * LangChain
   * FAISS
   * RAG
   * LLM
   * Évaluation RAG si détectée

4. Data Engineering & Backend

   * SQL
   * Conception de bases de données
   * Django
   * Linux

Afficher les niveaux sous forme de badges ou barres sobres.
Ne pas surévaluer.
Utiliser par exemple :

* Intermédiaire
* Débutant +
* En progression
* Avancé pour “recherche / apprentissage continu”

---

### 7.5 Parcours

Créer une timeline verticale ou horizontale :

* Licence Maths Informatique — UGANC
* Parcours Data Scientist Machine Learning — OpenClassrooms
* Stage IA — Orange Guinée
* Formations Udemy / Data Science / SQL / Python

Pour le stage Orange Guinée, mettre :

* support IT ;
* infrastructures ;
* diagnostic ;
* travail en équipe ;
* communication ;
* passage de la théorie à la pratique.

---

### 7.6 Projets

Créer des cartes projet élégantes.

Projets à présenter :

#### Projet 1 — Scoring crédit bancaire

Liens :

* GitHub : [https://github.com/Ourycodeur/Credit_Home](https://github.com/Ourycodeur/Credit_Home)
* Démo : [https://huggingface.co/spaces/MOB2408/Credit_model](https://huggingface.co/spaces/MOB2408/Credit_model)

Type :
Projet principal

Description :
Solution de scoring crédit bancaire permettant d’évaluer le risque associé à une demande de crédit et de fournir une aide à la décision.

Compétences :

* Machine Learning supervisé
* Préparation de données
* Scoring
* Déploiement
* Interprétabilité
* Aide à la décision

CTA :

* Voir le code
* Voir la démo
* Voir le rapport

#### Projet 2 — Déploiement ML / Attrition RH

Liens :

* GitHub : [https://github.com/Ourycodeur/ML_Deploiement](https://github.com/Ourycodeur/ML_Deploiement)
* Démo : [https://huggingface.co/spaces/MOB2408/Deploy](https://huggingface.co/spaces/MOB2408/Deploy)

Description :
Projet de déploiement d’un modèle Machine Learning autour d’un cas d’attrition RH ou de prédiction métier, avec interface de démonstration.

Compétences :

* Déploiement ML
* API ou interface utilisateur
* Hugging Face Spaces
* Tests / structuration projet si détecté

#### Projet 3 — RAG / IA générative

Lien :

* GitHub : [https://github.com/Ourycodeur/RAG](https://github.com/Ourycodeur/RAG)

Description :
Projet de Retrieval-Augmented Generation permettant de combiner recherche documentaire et génération de réponse par LLM.

Compétences :

* RAG
* LLM
* Recherche vectorielle
* FAISS
* LangChain
* FastAPI / Streamlit si détecté
* Évaluation RAG si détectée

#### Projet 4 — Smart-Agri

Lien :

* GitHub : [https://github.com/Ourycodeur/Smart-Agri](https://github.com/Ourycodeur/Smart-Agri)

Description :
Projet Data/ML appliqué à l’agriculture intelligente, orienté prédiction ou recommandation pour aider à la décision agricole.

Compétences :

* Data Science appliquée
* Analyse de données
* Modélisation
* Recommandation / prédiction selon le contenu réel du repo

Important :
Adapter les descriptions au contenu réellement trouvé dans les README/repos.
Ne pas inventer.

---

## 8. Images et visuels des projets

Créer des visuels propres pour chaque projet.

Priorité :

1. Si possible, récupérer ou générer des captures depuis les pages Hugging Face.
2. Sinon, générer des illustrations SVG/HTML propres dans le style du portfolio.

Créer dans le projet :

```text
public/images/projects/
```

Exemples de fichiers :

```text
credit-scoring.svg
ml-deploy.svg
rag.svg
smart-agri.svg
```

Style :

* minimal ;
* moderne ;
* cohérent ;
* pas d’image lourde inutile ;
* compatible avec Vercel.

Ne pas dépendre obligatoirement d’images externes.

---

## 9. Section Rapport Data & ML

Créer une section “Rapport de conduite de projet Data & ML”.

Cette section doit expliquer que le rapport porte sur le projet principal :

```text
Scoring crédit bancaire — Credit_Home
```

Ajouter :

* résumé du rapport ;
* bouton “Lire le rapport” ;
* bouton “Voir le projet GitHub” ;
* bouton “Voir la démo Hugging Face”.

Créer aussi un fichier :

```text
public/reports/rapport-conduite-projet-data-ml.md
```

ou

```text
docs/rapport-conduite-projet-data-ml.md
```

Le rapport doit suivre cette structure :

```markdown
# Rapport de conduite de projet Data & ML
## 1. Contexte et analyse des besoins
### 1.1 Présentation du contexte
### 1.2 Collecte et analyse du besoin métier

## 2. Audit de la solution data existante ou proposée
### 2.1 Solution actuelle ou proposée
### 2.2 Évaluation de l’adéquation aux besoins

## 3. Identification d’une solution technique cible
### 3.1 Comparatif d’approches techniques
### 3.2 Architecture cible
### 3.3 Facteurs clés de succès et points de vigilance

## 4. Appui stratégique et méthodologique
### 4.1 Démarche projet
### 4.2 Aide à la prise de décision
### 4.3 Risques, opportunités et KPI

## 5. Contrôle et suivi du projet
### 5.1 Tableau de bord de pilotage
### 5.2 Outils et processus de suivi

## 6. Conclusion et recommandations

## 7. Annexes
```

Contenu du rapport :

* se baser sur Credit_Home ;
* utiliser les informations réellement trouvées dans le repo ;
* compléter avec une analyse professionnelle mais prudente ;
* ne pas inventer de métriques non disponibles ;
* intégrer les liens GitHub et Hugging Face.

Ajouter un avertissement si certaines informations doivent être validées manuellement :

```markdown
> Note : certaines métriques ou captures peuvent être complétées après vérification finale du notebook ou de la démo.
```

---

## 10. Section Démarche projet

Créer une section qui montre la capacité de conduite de projet Data.

Afficher les 5 axes :

1. Analyse du contexte et du besoin métier
2. Audit de la solution data
3. Identification de la solution technique
4. Appui stratégique et aide à la décision
5. Suivi du projet : délais, coûts, livrables, performance

Utiliser un design en étapes ou cartes.

Cette section doit être importante pour OpenClassrooms.

---

## 11. Section Soft skills et recul

Créer une section “Soft skills & posture professionnelle”.

Soft skills à afficher :

* Esprit d’analyse
* Curiosité et apprentissage continu
* Communication et vulgarisation
* Travail en équipe
* Autonomie
* Adaptabilité
* Sens de l’initiative
* Rigueur

Ajouter une sous-section “Ce que ces projets m’ont apporté” :

Texte à adapter :

> Ces projets m’ont permis de mieux comprendre le rôle d’un Data Scientist Machine Learning : il ne s’agit pas seulement d’entraîner des modèles, mais aussi de comprendre un besoin métier, structurer une solution, évaluer ses limites, la rendre exploitable et communiquer clairement les résultats.

Ajouter “Axes d’amélioration” :

* approfondir le MLOps ;
* améliorer l’interprétabilité des modèles ;
* renforcer l’évaluation des modèles en conditions réelles ;
* améliorer la qualité des documentations techniques ;
* progresser sur l’anglais technique ;
* continuer à pratiquer les architectures RAG et le déploiement cloud.

---

## 12. Section Contact

Afficher :

* Email : [kobeoury96@gmail.com](mailto:kobeoury96@gmail.com)
* GitHub : [https://github.com/Ourycodeur](https://github.com/Ourycodeur)
* Hugging Face : [https://huggingface.co/MOB2408](https://huggingface.co/MOB2408)
* Localisation : Conakry, Guinée

Ajouter un CTA :

> Ouvert aux opportunités de stage, alternance ou mission junior en Data Science / Machine Learning.

Ne pas afficher le numéro de téléphone.

---

## 13. Animations GSAP

Ajouter des animations sobres :

* apparition progressive du hero ;
* reveal des sections au scroll ;
* animation légère des cartes projet ;
* effet hover sur boutons/cartes ;
* pas d’animations excessives ;
* respecter `prefers-reduced-motion`.

Si l’utilisateur a activé la réduction des animations dans son navigateur, désactiver ou réduire les animations.

---

## 14. Accessibilité et qualité

Respecter :

* HTML sémantique ;
* contraste suffisant ;
* textes alternatifs sur images ;
* navigation clavier ;
* liens explicites ;
* responsive mobile/tablette/desktop ;
* performances correctes ;
* pas de dépendances inutiles ;
* pas de console errors.

Ajouter un bouton “Retour en haut” si pertinent.

---

## 15. README du portfolio

Créer un `README.md` propre avec :

````markdown
# Portfolio — Mamadou Oury Baldé

Portfolio personnel Data Scientist Machine Learning.

## Stack
- Vite
- Tailwind CSS
- JavaScript
- GSAP

## Installation

```bash
npm install
npm run dev
````

## Build

```bash
npm run build
```

## Déploiement Vercel

1. Pousser le projet sur GitHub
2. Importer le repo dans Vercel
3. Build command : npm run build
4. Output directory : dist

## Liens

* GitHub
* Hugging Face
* CV

````

---

## 16. Fichiers attendus

À la fin, le projet doit contenir au minimum :

```text
index.html
package.json
tailwind.config.js
postcss.config.js
README.md
src/
  main.js
  style.css
assets/
  profile.webp
public/
  cv/
    Mamadou_Oury_Balde_Stage_IA.pdf
  images/
    projects/
      credit-scoring.svg
      ml-deploy.svg
      rag.svg
      smart-agri.svg
docs/
  rapport-conduite-projet-data-ml.md
````

Adapter si la structure Vite exige autre chose, mais garder une organisation claire.

---

## 17. Contraintes importantes

* Ne pas modifier les repos GitHub existants.
* Ne pas pousser de code automatiquement.
* Ne pas afficher les informations personnelles sensibles du CV.
* Ne pas inventer de résultats ML non vérifiés.
* Ne pas utiliser LinkedIn.
* Ne pas utiliser React/Next.
* Ne pas créer un design trop chargé.
* Ne pas casser le build Vite.
* Ne pas utiliser d’images externes instables si une alternative locale est possible.

---

## 18. Vérifications finales

Avant de terminer :

1. Vérifier que `npm install` fonctionne.
2. Vérifier que `npm run dev` peut démarrer.
3. Vérifier que `npm run build` passe sans erreur.
4. Vérifier le responsive.
5. Vérifier les liens :

   * GitHub Ourycodeur
   * Hugging Face MOB2408
   * Credit_Home
   * Credit_model
   * ML_Deploiement
   * Deploy
   * RAG
   * Smart-Agri
   * CV local
6. Vérifier qu’aucune donnée sensible n’est affichée.
7. Vérifier que le rapport Markdown existe.
8. Vérifier que le README explique le déploiement Vercel.

À la fin, donne un résumé clair :

* fichiers créés ;
* commandes à lancer ;
* points à vérifier manuellement ;
* prochaine étape pour push GitHub et déploiement Vercel.

````

Avant de lancer Codex, vérifie juste que tes fichiers sont bien comme ça dans ton dossier :

```bash
ls assets
ls public/cv
````

Tu dois voir :

```text
profile.webp
Mamadou_Oury_Balde_Stage_IA.pdf
```
