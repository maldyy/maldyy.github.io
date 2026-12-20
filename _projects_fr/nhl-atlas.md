---
title: NHL Atlas — Application Android et surveillance événementielle
order: 3
card_icon: /assets/images/icons/nhl-atlas.svg
card_photo: /assets/images/projects/atlas-live-regional.png
card_photo_position: "center 43%"
organization: Indépendant
year: '2026'
category: Développement logiciel
context: Personnel
summary: Application Android cartographique avec matchs en direct, statistiques, suivi des séries éliminatoires et serveur de notifications hébergé sur Raspberry Pi.
tools:
- Android Studio
- Kotlin
- Jetpack Compose
- Google Maps SDK
- API de la LNH
- Node.js
- Firebase Cloud Messaging
- Raspberry Pi
- Debian Linux
- systemd
- ChatGPT
skills:
- Définition des exigences et conception de système
- Conception UI/UX
- Intégration d’API REST
- Surveillance d’événements
- Déploiement de services Linux
- Essais fonctionnels et d’intégration
contribution: Concept de l’application, exigences, orientation de l’interface, priorisation, intégration itérative, dépannage, essais d’acceptation et déploiement sur Raspberry Pi; développement du code assisté par IA.
thumbnail: /assets/images/projects/atlas-live-regional.png
thumbnail_note: Capture réelle pendant un match — version de développement; marques de tiers et attribution Google Maps conservées.
gallery:
- src: /assets/images/projects/atlas-live-regional.png
  alt: Carte de NHL Atlas présentant les logos, les classements et les marqueurs animés des matchs en direct
  caption: Vue régionale des matchs en direct avec logos, classements, halos passant du jaune à la couleur de la division et flèches des rencontres.
- src: /assets/images/projects/atlas-live-scoreboard.png
  alt: Panneau Matchs en direct de NHL Atlas avec les pointages et la navigation vers la carte
  caption: Panneau des matchs en direct avec pointages actualisés et accès direct à chaque rencontre sur la carte.
- src: /assets/images/projects/atlas-live-league.png
  alt: Vue générale de NHL Atlas illustrant plusieurs rencontres simultanées et leurs flèches de liaison
  caption: Vue d’ensemble montrant plusieurs matchs en cours, les marqueurs animés et les liens entre équipes adverses.
- src: /assets/images/projects/atlas-0.webp
  alt: Carte de la ligue et classements par division
  caption: Carte de la ligue et classements par division
- src: /assets/images/projects/atlas-1.webp
  alt: Carte régionale avec logos des équipes
  caption: Carte régionale avec logos des équipes
- src: /assets/images/projects/atlas-2.webp
  alt: Portrait provisoire des séries éliminatoires
  caption: Portrait provisoire des séries éliminatoires
- src: /assets/images/projects/atlas-3.webp
  alt: Centre de statistiques
  caption: Centre de statistiques
- src: /assets/images/projects/atlas-4.webp
  alt: Profil d’équipe et prochaine rencontre
  caption: Profil d’équipe et prochaine rencontre
- src: /assets/images/projects/atlas-5.webp
  alt: Effectif et statistiques des joueurs
  caption: Effectif et statistiques des joueurs
- src: /assets/images/projects/atlas-6.webp
  alt: Visualisation directionnelle d’une rencontre
  caption: Visualisation directionnelle d’une rencontre
lang: fr
alternate_url: /projects/nhl-atlas/
---

## Présentation

NHL Atlas a commencé comme un projet personnel : une carte Android interactive montrant l’emplacement des 32 équipes de la LNH. L’application a évolué vers un outil cartographique réunissant les matchs en direct, les statistiques des équipes et des joueurs, le portrait provisoire des séries éliminatoires et des notifications personnalisables. Le projet comprend également un service de surveillance Node.js hébergé sur un Raspberry Pi à domicile.

## Fonctionnalités de l’application

- **Carte interactive de la LNH :** Style sombre personnalisé, filtres par association et division, emplacements des arénas et itinéraires, logos adaptés au zoom et indicateurs de classement par division.
- **Visualisation des matchs en direct :** Onglet de pointage actif pendant les rencontres, flèches reliant automatiquement les adversaires et indiquant l’équipe à domicile, ainsi qu’animations concentriques passant du jaune à la couleur de chaque division.
- **Données de la ligue :** Profils d’équipes, calendriers, effectifs, fiches de joueurs, centre des matchs, navigation entre adversaires et comparaison d’équipes.
- **Statistiques et course aux séries :** Classements statistiques des équipes et des joueurs, positions provisoires en séries, places de quatrième as (*wild card*) et équipes à la poursuite d’une qualification.
- **Personnalisation :** Équipes favorites enregistrées, préférences de notification distinctes et abonnements aux sujets Firebase mis à jour lorsque les préférences changent.

## L’interface en images

La galerie s’ouvre sur trois captures prises pendant une soirée de matchs de la LNH. La **carte régionale** montre les logos des équipes, leurs rangs de division, les halos passant du jaune à la couleur de chaque division et les flèches reliant les adversaires. Le panneau **Matchs en direct** présente les pointages et un accès direct à la rencontre sur la carte. La **vue d’ensemble** montre l’intérêt de ces liaisons lorsque plusieurs rencontres se déroulent simultanément. Il s’agit de captures réelles d’une version de développement, et non de maquettes; les pointages correspondent au moment de la capture.

## Architecture du système

L’application Android utilise **Kotlin et Jetpack Compose**, le **SDK Google Maps** et des points d’accès aux données de la LNH. Un service **Node.js** distinct, exécuté sur un **Raspberry Pi**, interroge les matchs et les classements, détecte les nouveaux buts ou les changements de position en séries, puis conserve un historique local pour éviter les alertes répétées. **Firebase Cloud Messaging** transmet les notifications aux appareils Android abonnés aux équipes et aux catégories d’alertes concernées.

Le Raspberry Pi héberge également Pi-hole. NHL Atlas fonctionne sous un compte Linux distinct, avec des services **systemd** qui démarrent automatiquement après un redémarrage. Les communications sont uniquement sortantes : aucune ouverture de port sur le routeur n’est nécessaire. Cette solution évite le déploiement d’un service infonuagique payant à exécution périodique, tout en offrant une expérience concrète de l’administration Linux et de la surveillance applicative.

## Démarche de développement et défis techniques

J’ai défini le concept, les exigences fonctionnelles, l’orientation visuelle et les priorités de chaque version, dans le cadre d’un développement itératif assisté par IA en Kotlin et Node.js. Chaque mise à jour a fait l’objet d’essais sur émulateur ou sur téléphone Android; les composants serveur ont été vérifiés au moyen de tests automatisés, de simulations et de données réelles de la LNH.

Plusieurs défis dépassaient l’interface graphique : centrer les animations sur les marqueurs à différents niveaux de zoom, préserver la lisibilité des flèches des rencontres, conserver l’état du système après redémarrage, ignorer les buts déjà inscrits au lancement de la surveillance, différer les alertes pour tenir compte des corrections de données, et séparer les modes d’essai et d’envoi réel. Le déploiement sur Raspberry Pi a également nécessité la gestion des dépendances, la protection des identifiants de service, la supervision des processus et la vérification du bon fonctionnement continu de Pi-hole.

## Jalons de développement

| Version | Fonctionnalités |
|---|---|
| v0.1–0.2 | Carte interactive, profils d’équipes et classements en direct |
| v0.3–0.4 | Arénas, calendriers, effectifs, centre des matchs et comparaisons |
| v0.5–0.6 | Profils de joueurs, directions des rencontres et indicateurs de classement |
| v0.7 | Course aux séries éliminatoires et places de quatrième as |
| v0.8.0 | Favoris, préférences de notification et centre de statistiques |
| v0.8.1 (en cours) | Intégration Firebase, onglet des matchs en direct, animations des rencontres, surveillance Node.js et hébergement sur Raspberry Pi |

## État du projet

**Projet personnel en développement, non publié dans une boutique d’applications.** Les pointages, les halos et les flèches de liaison ont été vérifiés pendant de véritables matchs de la LNH, et le Raspberry Pi a transmis avec succès des notifications Firebase à un téléphone Android. Le système d’alertes de buts de Montréal a également été mis à l’essai pendant une rencontre. La prévention des doublons après redémarrage du service et les notifications automatiques liées aux changements de position en séries restent à valider. Ce projet indépendant n’est ni affilié à la LNH ni approuvé par celle-ci. Les nouvelles captures documentent une version de développement de décembre 2026; les données et les classements évoluent au fil de la saison.
