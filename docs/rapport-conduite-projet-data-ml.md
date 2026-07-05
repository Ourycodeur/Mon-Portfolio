# Rapport de conduite de projet Data & ML

Projet support : Scoring credit bancaire - Credit_Home  
GitHub : https://github.com/Ourycodeur/Credit_Home  
Demo Hugging Face : https://huggingface.co/spaces/MOB2408/Credit_model

> Note : certaines metriques ou captures peuvent etre completees apres verification finale du notebook ou de la demo.

## 1. Contexte et analyse des besoins

### 1.1 Presentation du contexte

Le projet Credit_Home porte sur un cas de scoring de credit bancaire. L'objectif est d'estimer le risque associe a une demande de credit afin de fournir une aide a la decision. Le depot contient un modele LightGBM serialize, une API FastAPI, une interface Streamlit, une couche base de donnees avec SQLAlchemy, des tests Pytest, Docker et des scripts lies au monitoring ou a l'optimisation.

Dans un contexte bancaire, ce type de solution doit aider les equipes metier a analyser une demande de credit en s'appuyant sur des variables client, des montants de credit, des donnees temporelles et des historiques de paiement.

### 1.2 Collecte et analyse du besoin metier

Le besoin metier peut etre formule ainsi : produire une recommandation exploitable sur le risque de defaut d'un demandeur de credit. L'API retourne une prediction binaire et une probabilite. L'interface Streamlit rend la demonstration utilisable par un public non technique via des champs de saisie et un affichage clair du resultat.

Les attentes principales sont :

- disposer d'une prediction comprehensible ;
- exposer le modele via une API ;
- proposer une interface de demonstration ;
- tracer les predictions ;
- preparer une base pour tester, deployer et ameliorer la solution.

## 2. Audit de la solution data existante ou proposee

### 2.1 Solution actuelle ou proposee

La solution inspectee comprend :

- un modele LightGBM charge depuis `Modele/lgbm_credit_model.pkl` ;
- une API FastAPI avec les endpoints `/`, `/predict/` et `/health` ;
- une interface Streamlit pour saisir les variables et visualiser le score ;
- une logique SQLAlchemy pour enregistrer les entrees et predictions ;
- des tests pour l'API, la logique CRUD, le modele, l'optimisation et la performance ;
- un Dockerfile et un `docker-compose.yml` ;
- des scripts de benchmark, profiling et des dependances comme Evidently.

Le code applique un seuil de classification de 0,52 sur la probabilite de defaut. Cette valeur est presente dans l'API et dans l'interface Streamlit.

### 2.2 Evaluation de l'adequation aux besoins

La solution repond aux besoins de base d'un POC Data/ML : elle propose un modele exploitable, une API, une interface et des tests. Elle montre une progression vers une approche industrialisable grace a Docker, au logging et a la structuration du projet.

Les points a renforcer avant un usage reel seraient :

- documenter la source des donnees et les transformations de preparation ;
- ajouter des metriques d'evaluation verifiees et reproductibles ;
- expliquer le choix du seuil de 0,52 ;
- integrer une analyse d'interpretabilite plus lisible pour les metiers ;
- suivre les biais, la derive de donnees et la performance post-deploiement.

## 3. Identification d'une solution technique cible

### 3.1 Comparatif d'approches techniques

Plusieurs approches peuvent etre envisagees :

- modele lineaire : plus interpretable, mais parfois moins performant sur des interactions complexes ;
- Random Forest ou Gradient Boosting : robuste pour les donnees tabulaires, avec une bonne capacite de modelisation ;
- LightGBM : adapte aux donnees tabulaires, performant, rapide et deja utilise dans le depot ;
- API FastAPI : appropriee pour exposer une prediction en temps reel ;
- Streamlit : efficace pour une demonstration rapide aupres d'un public metier.

La solution actuelle LightGBM + FastAPI + Streamlit est coherente pour un POC oriente aide a la decision.

### 3.2 Architecture cible

Architecture cible recommandee :

1. Donnees d'entree client et credit.
2. Pipeline de preparation des variables.
3. Modele de scoring supervise.
4. API de prediction FastAPI.
5. Enregistrement des requetes, scores et decisions.
6. Interface de demonstration Streamlit.
7. Tests automatises et controle qualite.
8. Monitoring des predictions, de la performance et de la derive.

### 3.3 Facteurs cles de succes et points de vigilance

Facteurs cles de succes :

- variables stables et bien documentees ;
- evaluation claire du modele ;
- seuil de decision justifie ;
- interface simple pour les utilisateurs ;
- tests automatises ;
- suivi des predictions et des erreurs.

Points de vigilance :

- risque de biais dans les donnees ;
- interpretation metier du score ;
- derive des donnees dans le temps ;
- securite des donnees personnelles ;
- gouvernance des decisions automatisees ;
- validation humaine sur les cas sensibles.

## 4. Appui strategique et methodologique

### 4.1 Demarche projet

La demarche projet peut etre structuree en cinq etapes :

1. cadrer le besoin metier et le type de decision a appuyer ;
2. analyser les donnees disponibles et leurs limites ;
3. construire et evaluer le modele ;
4. deployer un POC via API et interface ;
5. suivre les performances et preparer les ameliorations.

### 4.2 Aide a la prise de decision

Le modele ne doit pas remplacer le jugement humain. Il doit fournir un indicateur de risque, une probabilite et une explication suffisamment claire pour guider l'analyse. Dans une logique bancaire, la decision finale doit rester encadree par des regles metier, une revue humaine et des controles de conformite.

### 4.3 Risques, opportunites et KPI

Risques :

- faux positifs : refuser un credit a un client solvable ;
- faux negatifs : accorder un credit a un client a haut risque ;
- manque d'interpretabilite ;
- derive de donnees ;
- documentation insuffisante.

Opportunites :

- accelerer l'analyse des demandes ;
- standardiser une partie de la decision ;
- mieux prioriser les dossiers ;
- tracer les decisions ;
- ameliorer progressivement le modele.

KPI a suivre :

- taux de defaut observe ;
- precision, rappel et F1-score ;
- AUC-ROC ou PR-AUC si disponibles ;
- temps de reponse API ;
- taux d'erreur API ;
- volume de predictions ;
- evolution de la distribution des variables ;
- taux de decisions revues manuellement.

## 5. Controle et suivi du projet

### 5.1 Tableau de bord de pilotage

Un tableau de bord de pilotage devrait suivre :

- avancement des livrables ;
- qualite des donnees ;
- performance du modele ;
- stabilite de l'API ;
- resultats des tests ;
- logs de prediction ;
- incidents et corrections.

### 5.2 Outils et processus de suivi

Le depot montre deja des bases utiles : tests Pytest, Docker, API FastAPI, logs JSONL et scripts de performance. Pour aller plus loin, il serait pertinent d'ajouter :

- une documentation d'installation et d'exploitation plus complete ;
- une CI systematique ;
- un suivi de couverture de tests ;
- un monitoring avec alertes ;
- un registre des versions de modele ;
- une procedure de validation avant deploiement.

## 6. Conclusion et recommandations

Credit_Home constitue un POC pertinent pour demontrer une demarche Data Scientist Machine Learning : cadrage metier, classification supervisee, deploiement API, interface de demonstration, tests et reflexion sur l'industrialisation.

Les prochaines priorites recommandees sont :

- documenter les donnees et le pipeline de preparation ;
- ajouter les metriques d'evaluation finales dans le README ;
- expliquer le seuil de decision ;
- renforcer l'interpretabilite ;
- mettre en place un suivi de derive et de performance ;
- clarifier les limites d'usage pour eviter une decision automatisee non encadree.

## 7. Annexes

Liens utiles :

- Depot Credit_Home : https://github.com/Ourycodeur/Credit_Home
- Demo Hugging Face Credit_model : https://huggingface.co/spaces/MOB2408/Credit_model
- Profil GitHub : https://github.com/Ourycodeur
- Profil Hugging Face : https://huggingface.co/MOB2408

Elements verifies dans le depot :

- modele `lgbm_credit_model.pkl` ;
- API FastAPI ;
- interface Streamlit ;
- tests Pytest ;
- Dockerfile et docker-compose ;
- SQLAlchemy ;
- seuil de classification 0,52 ;
- dependances LightGBM, Streamlit, FastAPI, Pytest, Evidently.
