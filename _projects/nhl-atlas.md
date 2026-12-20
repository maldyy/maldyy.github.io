---
title: NHL Atlas — Android Application & Event Monitoring
order: 3
card_icon: /assets/images/icons/nhl-atlas.svg
card_photo: /assets/images/projects/atlas-live-regional.png
card_photo_position: "center 43%"
organization: Independent
year: '2026'
category: Software development
context: Personal
summary: Map-centric Android app with live NHL visualizations, statistics, playoff tracking and a self-hosted notification backend.
tools:
- Android Studio
- Kotlin
- Jetpack Compose
- Google Maps SDK
- NHL API
- Node.js
- Firebase Cloud Messaging
- Raspberry Pi
- Debian Linux
- systemd
- ChatGPT
skills:
- Requirements and system design
- UI/UX design
- REST API integration
- Event monitoring
- Linux service deployment
- Functional and integration testing
contribution: Application concept, requirements, UX direction, feature prioritization, iterative integration and troubleshooting, acceptance testing and Raspberry Pi deployment; AI-assisted source development.
thumbnail: /assets/images/projects/atlas-live-regional.png
thumbnail_note: Actual live-game screenshot — development build; NHL trademarks and Google Maps attribution retained.
gallery:
- src: /assets/images/projects/atlas-live-regional.png
  alt: NHL Atlas live map showing Atlantic team logos, division rankings and glowing live-game markers
  caption: Regional live map with team logos, division rankings, yellow-to-division pulse effects and matchup arrows.
- src: /assets/images/projects/atlas-live-scoreboard.png
  alt: NHL Atlas Live NHL Games panel showing game scores and Show matchup on map navigation
  caption: Live Games panel with in-progress scores and direct navigation from each game to its matchup on the map.
- src: /assets/images/projects/atlas-live-league.png
  alt: NHL Atlas league-scale map showing simultaneous games, pulse rings and directional matchup arrows
  caption: League-wide view showing multiple games in progress, animated markers and links between opposing teams.
- src: /assets/images/projects/atlas-0.webp
  alt: League map with division rankings
  caption: League map with division rankings
- src: /assets/images/projects/atlas-1.webp
  alt: Regional map with team logos
  caption: Regional map with team logos
- src: /assets/images/projects/atlas-2.webp
  alt: Provisional playoff race
  caption: Provisional playoff race
- src: /assets/images/projects/atlas-3.webp
  alt: Statistics center
  caption: Statistics center
- src: /assets/images/projects/atlas-4.webp
  alt: Team overview and upcoming matchup
  caption: Team overview and upcoming matchup
- src: /assets/images/projects/atlas-5.webp
  alt: Team roster and player statistics
  caption: Team roster and player statistics
- src: /assets/images/projects/atlas-6.webp
  alt: Directional matchup visualization
  caption: Directional matchup visualization
lang: en
alternate_url: /fr/projects/nhl-atlas/
---

## Overview

NHL Atlas began as a personal experiment: an interactive Android map showing the locations of all 32 NHL teams. It evolved into a map-first hockey companion combining live game information, team and player statistics, provisional playoff standings, and customizable notifications. The project also includes a Node.js monitoring backend hosted on a Raspberry Pi at home.

## Application features

- **Interactive NHL map:** Custom dark styling, conference and division filters, arena locations and directions, zoom-dependent team logos, and division-ranking badges.
- **Live game visualization:** Scoreboard tab that activates during games, automatic arrows connecting live opponents and indicating the home team, and concentric marker pulses that transition from yellow to each team's division color.
- **League information:** Team profiles, schedules, rosters, player details, Game Center, matchup navigation and team comparisons.
- **Statistics and playoff race:** Team and player leaderboards, provisional playoff positions, wildcard spots and teams chasing the cutoff.
- **Personalization:** Saved favorite teams, independent alert preferences, and Firebase topic subscriptions that update when preferences change.

## Interface highlights

The gallery opens with three screenshots captured during a live NHL game night. The **regional map** highlights readable team-logo markers, division rankings, yellow-to-division pulse rings and connections between live opponents. The **Live Games** panel provides scores and a direct **Show matchup on map** action. The **league-wide view** illustrates why the connecting arrows matter when several games are happening simultaneously. These are actual development-build screenshots, not rendered UI concepts; game scores represent the time of capture.

## System architecture

The Android application uses **Kotlin and Jetpack Compose**, **Google Maps SDK** and NHL data endpoints. A separate **Node.js** service on a **Raspberry Pi** polls live games and standings, detects new goals or playoff-position changes, and maintains local event history to prevent repeat alerts. **Firebase Cloud Messaging** delivers notifications to Android installations subscribed to the relevant team and alert category.

The Pi also runs Pi-hole. NHL Atlas operates under its own Linux account as separate **systemd services**, with automatic startup after reboot. The services make outbound requests only; no inbound router ports are required. This avoided deploying a continuously scheduled paid cloud backend while providing practical experience with Linux service administration and application monitoring.

## Development approach and engineering challenges

I defined the product concept, feature requirements, visual direction and release priorities, working iteratively with AI-assisted Kotlin and Node.js development. Each update was built and evaluated on an Android emulator or physical phone; backend changes were exercised using automated tests, simulated event streams, and live NHL data.

Several decisions required more than UI work: anchoring map animations concentrically across zoom levels, keeping live matchup arrows readable, preserving state across service restarts, suppressing pre-existing goals when monitoring begins, delaying alerts to account for data corrections, and maintaining separate test and live-notification modes. The Raspberry Pi deployment also required dependency management, restricted service credentials, background process supervision and verification that Pi-hole continued operating normally.

## Release milestones

| Version | Feature milestone |
|---|---|
| v0.1–0.2 | Interactive map, team profiles and live standings |
| v0.3–0.4 | Arena details, schedules, rosters, Game Center and comparisons |
| v0.5–0.6 | Player profiles, directional matchups and division-ranking markers |
| v0.7 | Playoff Race and wildcard standings |
| v0.8.0 | Favorites, notification preferences and Statistics Center |
| v0.8.1 (in progress) | Firebase integration, live game tab, animated matchup indicators, Node.js monitors and Raspberry Pi hosting |

## Current status

**Personal development project, not an app-store release.** Live-game scores, map pulses and directional matchup arrows have been verified during actual NHL games, and the Raspberry Pi successfully delivered Firebase notifications to an Android phone. The Montreal live-goal alert pilot has also been exercised during a game. Duplicate-alert prevention after service restart and automated playoff-change push delivery remain under validation. This independent project is not affiliated with or endorsed by the NHL. The new gallery images document a December 2026 development build; live data and standings change over time.
